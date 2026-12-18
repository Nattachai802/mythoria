"use server";

import { db } from "@/db/drizzle";
import { novels, InsertNovel, chapters, characters, locations, notes } from "@/db/schema";
import { eq, asc, desc, and, or, like, isNull } from "drizzle-orm";
import { unstable_cache, revalidateTag } from "next/cache";
import { CACHE_TAGS, CACHE_DURATION } from "@/lib/cache-config";
import { requireNovelAccess, requireUser, authErrorMessage } from "@/lib/authz";

// ====================================
// CREATE - สร้าง Novel ใหม่
// ====================================
export const createNovel = async (values: InsertNovel) => {
    try {
        // ห้ามสร้างนิยายใต้ userId คนอื่นผ่าน payload — บังคับใช้ userId ของ session เท่านั้น
        const userId = await requireUser();
        const [novel] = await db.insert(novels).values({ ...values, userId }).returning();
        return { success: true, message: "Novel created successfully", novel };
    } catch (error) {
        console.error("Create novel error:", error);
        return { success: false, message: authErrorMessage(error, "Failed to create novel") };
    }
};

// ====================================
// READ - ดึงข้อมูล Novel
// ====================================

// ดึง novels ทั้งหมดของ user
export const getNovelsByUserId = async (userId: string) => {
    try {
        // เพิกเฉยค่า userId ที่ส่งเข้ามา ใช้ userId ของ session ที่ยืนยันแล้วเสมอ กัน caller ผิดพลาดในอนาคต
        const verifiedUserId = await requireUser();
        const novelsList = await db.query.novels.findMany({
            where: and(eq(novels.userId, verifiedUserId), isNull(novels.deletedAt)),
            orderBy: [desc(novels.updatedAt)],
            with: {
                chapters: {
                    where: (chapters, { isNull }) => isNull(chapters.deletedAt),
                    orderBy: (chapters, { asc }) => [asc(chapters.orderIndex)]
                }
            }
        });
        return { success: true, novels: novelsList };
    } catch (error) {
        console.error("Get novels error:", error);
        return { success: false, message: authErrorMessage(error, "Failed to get novels") };
    }
};

// getNovelById ถูกลบออกแล้ว — มันดึง 7 relation พร้อมกัน (รวม notes 1.5 MB) ให้ทุกหน้า
// ทั้งที่ 13 จาก 15 จุดที่เรียกใช้แค่ novel.title
// ใช้ getNovelByIdSimple / getNovelForPlot / getNovelForWorldbuilding แทนตามที่หน้านั้นต้องการจริง

// Internal function - actual database query
const _getNovelByIdLight = async (id: string) => {
    try {
        const novel = await db.query.novels.findFirst({
            where: and(eq(novels.id, id), isNull(novels.deletedAt)),
            with: {
                chapters: {
                    where: (chapters, { isNull }) => isNull(chapters.deletedAt),
                    orderBy: (chapters, { asc }) => [asc(chapters.orderIndex)],
                    columns: {
                        id: true,
                        title: true,
                        orderIndex: true,
                        status: true,
                        novelId: true,
                    }
                },
                // Only get counts, not full data
                characters: {
                    columns: { id: true }
                },
                locations: {
                    columns: { id: true }
                },
                user: {
                    columns: { name: true }
                }
            }
        });

        if (!novel) {
            return { success: false as const, message: "Novel not found" };
        }

        // Add counts
        const enrichedNovel = {
            ...novel,
            _counts: {
                characters: novel.characters.length,
                locations: novel.locations.length,
            }
        };

        return { success: true as const, novel: enrichedNovel };
    } catch (error) {
        console.error("Get novel light error:", error);
        return { success: false as const, message: "Failed to get novel" };
    }
};

// Cached version - ดึง novel แบบ light สำหรับ Overview page (มี cache 60 วินาที)
// เช็คสิทธิ์นอก unstable_cache เสมอ — ถ้าเช็คในนั้น cache hit จะข้ามการเช็คไปเลย (คนละ user เห็นของ cache กันได้)
export const getNovelByIdLight = async (id: string) => {
    try {
        await requireNovelAccess(id);
    } catch (error) {
        return { success: false as const, message: authErrorMessage(error, "Failed to get novel") };
    }
    const cachedFn = unstable_cache(
        () => _getNovelByIdLight(id),
        [`novel-light-${id}`],
        {
            revalidate: 60, // cache 60 seconds
            tags: [CACHE_TAGS.novel(id), CACHE_TAGS.chapters(id), CACHE_TAGS.characters(id), CACHE_TAGS.locations(id)]
        }
    );
    return cachedFn();
};

/**
 * ดึงเฉพาะที่กระดานพล็อตใช้ — novel + รายชื่อบท
 *
 * จำกัด column ของ chapters ไว้ด้วย เพราะ chapters.content คือต้นฉบับนิยายทั้งเรื่อง
 * กระดานพล็อตใช้แค่ id/title/orderIndex/novelId ไม่เคยแตะเนื้อบทเลย
 */
export const getNovelForPlot = async (id: string) => {
    try {
        await requireNovelAccess(id);
        const novel = await db.query.novels.findFirst({
            where: and(eq(novels.id, id), isNull(novels.deletedAt)),
            with: {
                chapters: {
                    where: isNull(chapters.deletedAt),
                    orderBy: [asc(chapters.orderIndex)],
                    columns: { id: true, title: true, orderIndex: true, novelId: true, status: true },
                },
            },
        });

        if (!novel) return { success: false as const, message: "Novel not found" };
        return { success: true as const, novel };
    } catch (error) {
        console.error("Get novel for plot error:", error);
        return { success: false as const, message: authErrorMessage(error, "Failed to get novel") };
    }
};

/**
 * ดึงเฉพาะที่หน้าสร้างโลกใช้ — novel + ตัวละคร + สถานที่
 * (locations ส่งต่อให้ LocationsView ซึ่งใช้ field เต็ม จึงไม่จำกัด column)
 */
export const getNovelForWorldbuilding = async (id: string) => {
    try {
        await requireNovelAccess(id);
        const novel = await db.query.novels.findFirst({
            where: and(eq(novels.id, id), isNull(novels.deletedAt)),
            with: {
                characters: {
                    orderBy: [desc(characters.createdAt)],
                },
                locations: {
                    orderBy: [desc(locations.createdAt)],
                },
            },
        });

        if (!novel) return { success: false as const, message: "Novel not found" };
        return { success: true as const, novel };
    } catch (error) {
        console.error("Get novel for worldbuilding error:", error);
        return { success: false as const, message: authErrorMessage(error, "Failed to get novel") };
    }
};

// ดึง novel แบบง่าย (ไม่มี relations)
export const getNovelByIdSimple = async (id: string) => {
    try {
        await requireNovelAccess(id);
        const novel = await db.query.novels.findFirst({
            where: and(eq(novels.id, id), isNull(novels.deletedAt))
        });

        if (!novel) {
            return { success: false, message: "Novel not found" };
        }

        return { success: true, novel };
    } catch (error) {
        console.error("Get novel error:", error);
        return { success: false, message: authErrorMessage(error, "Failed to get novel") };
    }
};

// ค้นหา novels ตาม title หรือ description
export const searchNovels = async (userId: string, searchTerm: string) => {
    try {
        const verifiedUserId = await requireUser();
        const novelsList = await db.query.novels.findMany({
            where: and(
                eq(novels.userId, verifiedUserId),
                isNull(novels.deletedAt),
                or(
                    like(novels.title, `%${searchTerm}%`),
                    like(novels.description, `%${searchTerm}%`)
                )
            ),
            orderBy: [desc(novels.updatedAt)]
        });
        return { success: true, novels: novelsList };
    } catch (error) {
        console.error("Search novels error:", error);
        return { success: false, message: authErrorMessage(error, "Failed to search novels") };
    }
};

// ดึง novels ตาม status
export const getNovelsByStatus = async (userId: string, status: string) => {
    try {
        const verifiedUserId = await requireUser();
        const novelsList = await db.query.novels.findMany({
            where: and(
                eq(novels.userId, verifiedUserId),
                eq(novels.status, status),
                isNull(novels.deletedAt)
            ),
            orderBy: [desc(novels.updatedAt)]
        });
        return { success: true, novels: novelsList };
    } catch (error) {
        console.error("Get novels by status error:", error);
        return { success: false, message: authErrorMessage(error, "Failed to get novels") };
    }
};

// ดึง novels ตาม genre
export const getNovelsByGenre = async (userId: string, genre: string) => {
    try {
        const verifiedUserId = await requireUser();
        const novelsList = await db.query.novels.findMany({
            where: and(
                eq(novels.userId, verifiedUserId),
                eq(novels.genre, genre),
                isNull(novels.deletedAt)
            ),
            orderBy: [desc(novels.updatedAt)]
        });
        return { success: true, novels: novelsList };
    } catch (error) {
        console.error("Get novels by genre error:", error);
        return { success: false, message: authErrorMessage(error, "Failed to get novels") };
    }
};

// ====================================
// UPDATE - แก้ไข Novel
// ====================================
export const updateNovel = async (id: string, values: Partial<InsertNovel>) => {
    try {
        await requireNovelAccess(id);
        // ห้ามย้ายความเป็นเจ้าของนิยายผ่าน payload
        const { userId: _ignored, ...safeValues } = values as Partial<InsertNovel> & { userId?: string };
        const [updatedNovel] = await db
            .update(novels)
            .set({ ...safeValues, updatedAt: new Date() })
            .where(and(eq(novels.id, id), isNull(novels.deletedAt)))
            .returning();

        if (!updatedNovel) {
            return { success: false, message: "Novel not found" };
        }

        revalidateTag(CACHE_TAGS.novel(id), { expire: 0 });
        return { success: true, message: "Novel updated successfully", novel: updatedNovel };
    } catch (error) {
        console.error("Update novel error:", error);
        return { success: false, message: authErrorMessage(error, "Failed to update novel") };
    }
};

// อัพเดท word count (เรียกเมื่อมีการเปลี่ยนแปลง chapters)
export const updateNovelWordCount = async (novelId: string, totalWordCount: number) => {
    try {
        await requireNovelAccess(novelId);
        await db
            .update(novels)
            .set({ wordCount: totalWordCount, updatedAt: new Date() })
            .where(and(eq(novels.id, novelId), isNull(novels.deletedAt)));

        revalidateTag(CACHE_TAGS.novel(novelId), { expire: 0 });
        return { success: true, message: "Word count updated successfully" };
    } catch (error) {
        console.error("Update word count error:", error);
        return { success: false, message: authErrorMessage(error, "Failed to update word count") };
    }
};

// เปลี่ยน status
export const updateNovelStatus = async (id: string, status: string) => {
    try {
        await requireNovelAccess(id);
        const [updatedNovel] = await db
            .update(novels)
            .set({ status, updatedAt: new Date() })
            .where(and(eq(novels.id, id), isNull(novels.deletedAt)))
            .returning();

        if (!updatedNovel) {
            return { success: false, message: "Novel not found" };
        }

        revalidateTag(CACHE_TAGS.novel(id), { expire: 0 });
        return { success: true, message: "Status updated successfully", novel: updatedNovel };
    } catch (error) {
        console.error("Update status error:", error);
        return { success: false, message: authErrorMessage(error, "Failed to update status") };
    }
};

// เปลี่ยน visibility
export const updateNovelVisibility = async (id: string, visibility: string) => {
    try {
        await requireNovelAccess(id);
        const [updatedNovel] = await db
            .update(novels)
            .set({ visibility, updatedAt: new Date() })
            .where(and(eq(novels.id, id), isNull(novels.deletedAt)))
            .returning();

        if (!updatedNovel) {
            return { success: false, message: "Novel not found" };
        }

        revalidateTag(CACHE_TAGS.novel(id), { expire: 0 });
        return { success: true, message: "Visibility updated successfully", novel: updatedNovel };
    } catch (error) {
        console.error("Update visibility error:", error);
        return { success: false, message: authErrorMessage(error, "Failed to update visibility") };
    }
};

// ====================================
// DELETE - ลบ Novel
// ====================================
export const deleteNovel = async (id: string) => {
    try {
        await requireNovelAccess(id);
        // ถังขยะ: ติดป้ายว่าลบ ไม่ได้ลบจริง — กู้คืนได้ 7 วัน (ดู server/trash.ts)
        const [deletedNovel] = await db
            .update(novels)
            .set({ deletedAt: new Date() })
            .where(and(eq(novels.id, id), isNull(novels.deletedAt)))
            .returning();

        if (!deletedNovel) {
            return { success: false, message: "Novel not found" };
        }

        revalidateTag(CACHE_TAGS.novel(id), { expire: 0 });
        return { success: true, message: "Novel deleted successfully" };
    } catch (error) {
        console.error("Delete novel error:", error);
        return { success: false, message: authErrorMessage(error, "Failed to delete novel") };
    }
};

// ====================================
// STATISTICS - สถิติ
// ====================================

// ดึงสถิติของ novel
export const getNovelStats = async (id: string) => {
    try {
        await requireNovelAccess(id);
        const novel = await db.query.novels.findFirst({
            where: and(eq(novels.id, id), isNull(novels.deletedAt)),
            with: {
                chapters: { where: isNull(chapters.deletedAt) },
                characters: true,
                locations: true,
                notes: { where: isNull(notes.deletedAt) }
            }
        });

        if (!novel) {
            return { success: false, message: "Novel not found" };
        }

        const stats = {
            totalChapters: novel.chapters.length,
            totalCharacters: novel.characters.length,
            totalLocations: novel.locations.length,
            totalNotes: novel.notes.length,
            totalWords: novel.wordCount,
            targetWords: novel.targetWordCount,
            progress: novel.targetWordCount
                ? Math.round((novel.wordCount / novel.targetWordCount) * 100)
                : 0,
            publishedChapters: novel.chapters.filter(ch => ch.status === "published").length,
            draftChapters: novel.chapters.filter(ch => ch.status === "draft").length
        };

        return { success: true, stats };
    } catch (error) {
        console.error("Get novel stats error:", error);
        return { success: false, message: authErrorMessage(error, "Failed to get novel statistics") };
    }
};


