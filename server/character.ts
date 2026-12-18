'use server';

import { db } from "@/db/drizzle";
import { characters, characterRelationships, relationshipHistory, chapters } from "@/db/schema";
import { eq, and, desc, asc, sql } from "drizzle-orm";
import { CHARACTER_SECTIONS, type CharacterSection } from "@/lib/character-profile";
import { revalidatePath, revalidateTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache-config";
import { v2 as cloudinary } from "cloudinary";
import { addReference, removeReferenceEdge } from "./references"; // Context Fabric dual-write (P4)
import { requireNovelAccess } from "@/lib/authz";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * แยก public_id ออกจาก Cloudinary URL
 * เช่น https://res.cloudinary.com/xxx/image/upload/v123/mythoria/characters/abc.png
 * → mythoria/characters/abc
 */
function extractCloudinaryPublicId(url: string): string | null {
    try {
        const match = url.match(/\/upload\/(?:v\d+\/)?(.+?)(?:\.[a-z]+)?$/i);
        return match ? match[1] : null;
    } catch {
        return null;
    }
}

async function deleteCloudinaryImage(url: string): Promise<void> {
    const publicId = extractCloudinaryPublicId(url);
    if (!publicId) return;
    try {
        await cloudinary.uploader.destroy(publicId);
        console.log(`[Cloudinary] Deleted: ${publicId}`);
    } catch (err) {
        // ไม่ throw — การลบรูปเก่าล้มเหลวไม่ควรหยุดการ save
        console.error(`[Cloudinary] Failed to delete ${publicId}:`, err);
    }
}

export async function createCharacter(data: {
    name: string;
    role: string;
    novelId: string;
    description?: string;
    appearance?: string;
    personality?: string;
    backstory?: string;
    image?: string;
    age?: string;
    gender?: string;
    species?: string;
    goals?: string;
    motivation?: string;
    conflict?: string;
    strengths?: string;
    weaknesses?: string;
    aliases?: string[];
}) {
    try {
        await requireNovelAccess(data.novelId);
        const [newCharacter] = await db
            .insert(characters)
            .values(data)
            .returning();

        revalidatePath(`/dashboard/project/${data.novelId}/characters`);
        revalidateTag(CACHE_TAGS.novel(data.novelId), { expire: 0 }); // จำนวนตัวละครในหน้าภาพรวม

        return { success: true, data: newCharacter };
    } catch (error) {
        console.error("Error creating character:", error);
        return { success: false, error: "Failed to create character" };
    }
}


export async function getCharactersByNovelId(novelId: string) {
    try {
        await requireNovelAccess(novelId);
        const allCharacters = await db
            .select()
            .from(characters)
            .where(eq(characters.novelId, novelId))
            .orderBy(characters.createdAt);

        return { success: true, data: allCharacters };
    } catch (error) {
        console.error("Error fetching characters:", error);
        return { success: false, error: "Failed to fetch characters" };
    }
}


export async function getCharacterById(characterId: string) {
    try {
        const [character] = await db
            .select()
            .from(characters)
            .where(eq(characters.id, characterId))
            .limit(1);

        if (!character) {
            return { success: false, error: "Character not found" };
        }
        await requireNovelAccess(character.novelId);

        return { success: true, data: character };
    } catch (error) {
        console.error("Error fetching character:", error);
        return { success: false, error: "Failed to fetch character" };
    }
}


export async function updateCharacter(
    characterId: string,
    data: Partial<{
        name: string;
        role: string;
        description: string;
        appearance: string;
        personality: string;
        backstory: string;
        image: string;
        age: string;
        gender: string;
        species: string;
        goals: string;
        motivation: string;
        conflict: string;
        strengths: string;
        weaknesses: string;
        aliases: string[];
    }>
) {
    try {
        const [owner] = await db
            .select({ novelId: characters.novelId, image: characters.image })
            .from(characters)
            .where(eq(characters.id, characterId))
            .limit(1);
        if (!owner) {
            return { success: false, error: "Character not found" };
        }
        await requireNovelAccess(owner.novelId);

        // ถ้ามีการเปลี่ยนรูป เก็บรูปเก่าไว้ลบหลัง update สำเร็จ (เฉพาะเมื่อรูปใหม่ต่างจากเดิม)
        let oldImageUrl: string | null = null;
        if (data.image !== undefined && owner.image && owner.image !== data.image) {
            oldImageUrl = owner.image;
        }

        const [updatedCharacter] = await db
            .update(characters)
            .set({ ...data, updatedAt: new Date() })
            .where(eq(characters.id, characterId))
            .returning();

        if (!updatedCharacter) {
            return { success: false, error: "Character not found" };
        }

        // ลบรูปเก่าจาก Cloudinary หลัง DB update สำเร็จแล้ว
        if (oldImageUrl) {
            await deleteCloudinaryImage(oldImageUrl);
        }

        revalidatePath(`/dashboard/project/${updatedCharacter.novelId}/characters`);

        return { success: true, data: updatedCharacter };
    } catch (error) {
        console.error("Error updating character:", error);
        return { success: false, error: "Failed to update character" };
    }
}


/**
 * Character Design v2: แก้ทีละส่วน (profile/psych/motive/arc/narration/customValues)
 * merge ระดับบนสุดของ jsonb (`col || patch`) — แก้ส่วนหนึ่งไม่ทับ key อื่นในก้อนเดียวกัน
 * ponytail: merge ตื้นชั้นเดียว — ส่ง sub-object (เช่น profile.identity) ต้องส่งทั้งก้อนของมัน
 */
// drizzle ขยาย JS array ใน sql`` เป็นรายการพารามิเตอร์ — ส่งเป็น array literal ตัวเดียวแทน
const pgTextArray = (keys: string[]) => `{${keys.map((k) => JSON.stringify(k)).join(",")}}`;

export async function updateCharacterSection(
    characterId: string,
    section: CharacterSection,
    patch: unknown
) {
    try {
        const schema = CHARACTER_SECTIONS[section];
        if (!schema) return { success: false, error: "Unknown section" };
        // key ที่ส่งมาเป็น null = ล้างค่า (JSON ทิ้ง undefined จึงต้องใช้ null) — ลบออกจาก jsonb หลัง merge
        const raw = (patch && typeof patch === "object" ? patch : {}) as Record<string, unknown>;
        const isRecord = !("partial" in schema); // customValues เก็บ null เป็นค่าได้ ไม่ใช่การลบ
        const clearKeys = isRecord ? [] : Object.keys(raw).filter((k) => raw[k] === null);
        const kept = isRecord ? raw : Object.fromEntries(Object.entries(raw).filter(([, v]) => v !== null));
        const parsed = ("partial" in schema ? schema.partial() : schema).safeParse(kept);
        if (!parsed.success) {
            return { success: false, error: "Invalid data", issues: parsed.error.issues };
        }

        const [owner] = await db
            .select({ novelId: characters.novelId })
            .from(characters)
            .where(eq(characters.id, characterId))
            .limit(1);
        if (!owner) return { success: false, error: "Character not found" };
        await requireNovelAccess(owner.novelId);

        const col = characters[section];
        const [updated] = await db
            .update(characters)
            .set({
                [section]: sql`(coalesce(${col}, '{}'::jsonb) || ${JSON.stringify(parsed.data)}::jsonb) - ${pgTextArray(clearKeys)}::text[]`,
                updatedAt: new Date(),
            })
            .where(eq(characters.id, characterId))
            .returning();

        revalidatePath(`/dashboard/project/${owner.novelId}/characters`);
        revalidatePath(`/dashboard/project/${owner.novelId}/characters/${characterId}`);
        return { success: true, data: updated };
    } catch (error) {
        console.error("Error updating character section:", error);
        return { success: false, error: "Failed to update character section" };
    }
}


export async function deleteCharacter(characterId: string) {
    try {
        const [owner] = await db
            .select({ novelId: characters.novelId })
            .from(characters)
            .where(eq(characters.id, characterId))
            .limit(1);
        if (!owner) {
            return { success: false, error: "Character not found" };
        }
        await requireNovelAccess(owner.novelId);

        const [deletedCharacter] = await db
            .delete(characters)
            .where(eq(characters.id, characterId))
            .returning();

        if (!deletedCharacter) {
            return { success: false, error: "Character not found" };
        }

        revalidatePath(`/dashboard/project/${deletedCharacter.novelId}/characters`);
        revalidateTag(CACHE_TAGS.novel(deletedCharacter.novelId), { expire: 0 });

        return { success: true, data: deletedCharacter };
    } catch (error) {
        console.error("Error deleting character:", error);
        return { success: false, error: "Failed to delete character" };
    }
}


export async function createCharacterRelationship(data: {
    novelId: string;
    sourceCharacterId: string;
    targetCharacterId: string;
    type: string;
    description?: string;
    opinionLevel?: number;
    sentiment?: string;
}) {
    try {
        await requireNovelAccess(data.novelId);
        const [newRelationship] = await db
            .insert(characterRelationships)
            .values({
                ...data,
                opinionLevel: data.opinionLevel ?? 50,
                sentiment: data.sentiment ?? "neutral",
            })
            .returning();

        await addReference({
            novelId: data.novelId,
            from: { type: "character", id: data.sourceCharacterId },
            to: { type: "character", id: data.targetCharacterId },
            relation: "related_to",
            meta: { type: data.type, opinionLevel: data.opinionLevel ?? 50, sentiment: data.sentiment ?? "neutral" },
        });

        revalidatePath(`/dashboard/project/${data.novelId}/characters`);

        return { success: true, data: newRelationship };
    } catch (error) {
        console.error("Error creating relationship:", error);
        return { success: false, error: "Failed to create relationship" };
    }
}

export async function updateCharacterRelationship(
    relationshipId: string,
    data: Partial<{
        type: string;
        description: string;
        opinionLevel: number;
        sentiment: string;
    }>
) {
    try {
        const [owner] = await db
            .select({ novelId: characterRelationships.novelId })
            .from(characterRelationships)
            .where(eq(characterRelationships.id, relationshipId))
            .limit(1);
        if (!owner) {
            return { success: false, error: "Relationship not found" };
        }
        await requireNovelAccess(owner.novelId);

        const [updated] = await db
            .update(characterRelationships)
            .set({ ...data, updatedAt: new Date() })
            .where(eq(characterRelationships.id, relationshipId))
            .returning();

        if (!updated) {
            return { success: false, error: "Relationship not found" };
        }

        revalidatePath(`/dashboard/project/${updated.novelId}/characters`);

        return { success: true, data: updated };
    } catch (error) {
        console.error("Error updating relationship:", error);
        return { success: false, error: "Failed to update relationship" };
    }
}

export async function getCharacterRelationships(characterId: string) {
    try {
        const [owner] = await db.select({ novelId: characters.novelId }).from(characters).where(eq(characters.id, characterId)).limit(1);
        if (!owner) return { success: false, error: "Character not found" };
        await requireNovelAccess(owner.novelId);
        const relationships = await db.query.characterRelationships.findMany({
            where: (relationships, { eq, or }) => or(
                eq(relationships.sourceCharacterId, characterId),
                eq(relationships.targetCharacterId, characterId)
            ),
            with: {
                sourceCharacter: true,
                targetCharacter: true,
            }
        });

        // Transform data for easier frontend consumption
        const formattedRelationships = relationships.map((rel) => {
            const isSource = rel.sourceCharacterId === characterId;
            // The "other" character in the relationship
            const otherCharacter = isSource ? rel.targetCharacter : rel.sourceCharacter;

            return {
                id: rel.id,
                relationshipType: rel.type,
                description: rel.description,
                opinionLevel: rel.opinionLevel ?? 50,
                sentiment: rel.sentiment ?? "neutral",
                // Information about the related character
                character: {
                    id: otherCharacter.id,
                    name: otherCharacter.name,
                    role: otherCharacter.role,
                    image: otherCharacter.image,
                },
                // Metadata
                isSource, // schema: source -> target. If true, this character "views" the other as [type]
            };
        });

        return { success: true, data: formattedRelationships };
    } catch (error) {
        console.error("Error fetching relationships:", error);
        return { success: false, error: "Failed to fetch relationships" };
    }
}

export async function deleteCharacterRelationship(relationshipId: string) {
    try {
        const [owner] = await db
            .select({ novelId: characterRelationships.novelId })
            .from(characterRelationships)
            .where(eq(characterRelationships.id, relationshipId))
            .limit(1);
        if (!owner) {
            return { success: false, error: "Relationship not found" };
        }
        await requireNovelAccess(owner.novelId);

        const [deleted] = await db
            .delete(characterRelationships)
            .where(eq(characterRelationships.id, relationshipId))
            .returning();

        if (!deleted) {
            return { success: false, error: "Relationship not found" };
        }

        await removeReferenceEdge({
            from: { type: "character", id: deleted.sourceCharacterId },
            to: { type: "character", id: deleted.targetCharacterId },
            relation: "related_to",
        });

        revalidatePath(`/dashboard/project/${deleted.novelId}/characters`);

        return { success: true, data: deleted };
    } catch (error) {
        console.error("Error deleting relationship:", error);
        return { success: false, error: "Failed to delete relationship" };
    }
}

export async function getAllCharacterRelationships(novelId: string) {
    try {
        await requireNovelAccess(novelId);
        const relationships = await db.query.characterRelationships.findMany({
            where: (relationships, { eq }) => eq(relationships.novelId, novelId),
            with: {
                sourceCharacter: true,
                targetCharacter: true,
            }
        });

        return { success: true, data: relationships };
    } catch (error) {
        console.error("Error fetching all relationships:", error);
        return { success: false, error: "Failed to fetch relationships" };
    }
}

// ============================================
// RELATIONSHIP HISTORY FUNCTIONS
// ============================================

export async function addRelationshipHistoryEntry(data: {
    relationshipId: string;
    novelId: string;
    chapterId?: string;
    opinionLevel: number;
    sentiment?: string;
    reason?: string;
}) {
    try {
        await requireNovelAccess(data.novelId);
        const [entry] = await db
            .insert(relationshipHistory)
            .values(data)
            .returning();

        return { success: true, data: entry };
    } catch (error) {
        console.error("Error adding relationship history:", error);
        return { success: false, error: "Failed to add history entry" };
    }
}

export async function getRelationshipHistory(relationshipId: string) {
    try {
        const [owner] = await db.select({ novelId: relationshipHistory.novelId }).from(relationshipHistory).where(eq(relationshipHistory.relationshipId, relationshipId)).limit(1);
        if (owner) await requireNovelAccess(owner.novelId);
        const history = await db.query.relationshipHistory.findMany({
            where: eq(relationshipHistory.relationshipId, relationshipId),
            with: {
                chapter: true,
            },
            orderBy: [asc(relationshipHistory.createdAt)],
        });

        return { success: true, data: history };
    } catch (error) {
        console.error("Error fetching relationship history:", error);
        return { success: false, error: "Failed to fetch history" };
    }
}

// Auto-record history when opinion level changes significantly
export async function recordOpinionChange(
    relationshipId: string,
    novelId: string,
    newOpinionLevel: number,
    chapterId?: string,
    reason?: string
) {
    try {
        await requireNovelAccess(novelId);
        // Get the last history entry to compare
        const lastEntry = await db.query.relationshipHistory.findFirst({
            where: eq(relationshipHistory.relationshipId, relationshipId),
            orderBy: [desc(relationshipHistory.createdAt)],
        });

        // Only record if:
        // 1. No previous entry exists, OR
        // 2. Opinion changed by at least 10 points, OR
        // 3. A reason was provided (explicit user action)
        const shouldRecord = !lastEntry ||
            Math.abs((lastEntry.opinionLevel || 50) - newOpinionLevel) >= 10 ||
            (reason && reason.trim().length > 0);

        if (!shouldRecord) {
            return { success: true, data: null, message: "Change too small to record" };
        }

        const sentiment = newOpinionLevel >= 60 ? "positive" :
            newOpinionLevel >= 40 ? "neutral" : "negative";

        const [entry] = await db
            .insert(relationshipHistory)
            .values({
                relationshipId,
                novelId,
                chapterId: chapterId || null,
                opinionLevel: newOpinionLevel,
                sentiment,
                reason: reason || null,
            })
            .returning();

        return { success: true, data: entry };
    } catch (error) {
        console.error("Error recording opinion change:", error);
        return { success: false, error: "Failed to record change" };
    }
}
