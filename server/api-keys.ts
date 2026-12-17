"use server";

/**
 * จัดการ "การเชื่อมต่อ AI ภายนอก" (MCP) จากหน้า settings — key, สวิตช์ novel, ขอบเขต "ดูถึงตอนไหน", ประวัติ
 * ทุก action เช็คสิทธิ์เองด้วย requireUser / requireNovelAccess (ไฟล์ "use server" = ทุก export ถูกเรียกได้จาก client)
 * ไม่ส่ง keyHash ออกเด็ดขาด · key จริงคืนครั้งเดียวตอนสร้าง · ไม่มีการลบแถว (ถอน = ตั้ง revokedAt)
 */
import { and, desc, eq, inArray, isNull, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/db/drizzle";
import { apiKeys, chapters, mcpUsageLog, novels } from "@/db/schema";
import { generateApiKey, hashSecret } from "@/lib/api-key";
import { authErrorMessage, requireNovelAccess, requireUser } from "@/lib/authz";

export type ExternalMode = "all" | "written" | "chapter";
const MODES: ExternalMode[] = ["all", "written", "chapter"];
const MAX_ACTIVE_KEYS = 10;
const KEY_DAYS = [0, 30, 90]; // 0 = ไม่หมดอายุ

export interface ExternalNovel {
    id: string;
    title: string;
    enabled: boolean;
    mode: ExternalMode;
    chapterId: string | null;
}
export interface ExternalKey {
    id: string;
    name: string;
    novelIds: string[];
    status: "active" | "revoked" | "expired";
    expiresAt: string | null;
    lastUsedAt: string | null;
    createdAt: string;
}
export interface ExternalLogRow {
    id: string;
    at: string;
    keyName: string | null;
    tool: string;
    novelTitle: string | null;
    ok: boolean;
    blockReason: string | null;
}
type Fail = { success: false; error: string };

const iso = (d: Date | null) => (d ? d.toISOString() : null);
const asMode = (m: string): ExternalMode => (MODES.includes(m as ExternalMode) ? (m as ExternalMode) : "all");

export async function getExternalAiOverview(): Promise<{ success: true; novels: ExternalNovel[]; keys: ExternalKey[]; log: ExternalLogRow[] } | Fail> {
    try {
        const userId = await requireUser();
        const [novelRows, keyRows, logRows] = await Promise.all([
            db.select({ id: novels.id, title: novels.title, enabled: novels.externalReadEnabled, mode: novels.externalReadMode, chapterId: novels.externalReadChapterId })
                .from(novels).where(and(eq(novels.userId, userId), isNull(novels.deletedAt))).orderBy(desc(novels.updatedAt)),
            db.select({ id: apiKeys.id, name: apiKeys.name, novelIds: apiKeys.novelIds, expiresAt: apiKeys.expiresAt, revokedAt: apiKeys.revokedAt, lastUsedAt: apiKeys.lastUsedAt, createdAt: apiKeys.createdAt })
                .from(apiKeys).where(eq(apiKeys.userId, userId)).orderBy(desc(apiKeys.createdAt)).limit(50),
            db.select({ id: mcpUsageLog.id, at: mcpUsageLog.createdAt, keyName: apiKeys.name, tool: mcpUsageLog.tool, novelTitle: novels.title, ok: mcpUsageLog.ok, blockReason: mcpUsageLog.blockReason })
                .from(mcpUsageLog)
                .leftJoin(apiKeys, eq(mcpUsageLog.keyId, apiKeys.id))
                .leftJoin(novels, eq(mcpUsageLog.novelId, novels.id))
                .where(eq(mcpUsageLog.userId, userId)).orderBy(desc(mcpUsageLog.createdAt)).limit(20),
        ]);
        const now = Date.now();
        return {
            success: true,
            novels: novelRows.map((n) => ({ ...n, mode: asMode(n.mode) })),
            keys: keyRows.map((k) => ({
                id: k.id, name: k.name, novelIds: k.novelIds,
                status: k.revokedAt ? "revoked" : k.expiresAt && k.expiresAt.getTime() <= now ? "expired" : "active",
                expiresAt: iso(k.expiresAt), lastUsedAt: iso(k.lastUsedAt), createdAt: k.createdAt.toISOString(),
            })),
            log: logRows.map((l) => ({ id: l.id, at: l.at.toISOString(), keyName: l.keyName, tool: l.tool, novelTitle: l.novelTitle, ok: l.ok, blockReason: l.blockReason })),
        };
    } catch (e) {
        return { success: false, error: authErrorMessage(e, "โหลดข้อมูลไม่สำเร็จ") };
    }
}

/** สร้าง key — คืนตัวจริงครั้งเดียว (DB เก็บแค่ hash) */
export async function createMcpKey(input: { name: string; novelIds: string[]; days: number }): Promise<{ success: true; id: string; key: string } | Fail> {
    try {
        const userId = await requireUser();
        const name = (input.name ?? "").trim();
        if (!name || name.length > 60) return { success: false, error: "ชื่อ key ต้องยาว 1–60 ตัวอักษร" };
        const ids = [...new Set(input.novelIds ?? [])];
        if (!ids.length || ids.length > 20) return { success: false, error: "เลือก novel 1–20 เรื่อง" };
        if (!KEY_DAYS.includes(input.days)) return { success: false, error: "อายุ key ไม่ถูกต้อง" };

        const pepper = process.env.API_KEY_PEPPER;
        if (!pepper || pepper.length < 32) return { success: false, error: "ระบบยังไม่ได้ตั้งค่า API_KEY_PEPPER" };

        const owned = await db.select({ id: novels.id }).from(novels).where(and(inArray(novels.id, ids), eq(novels.userId, userId), isNull(novels.deletedAt)));
        if (owned.length !== ids.length) return { success: false, error: "เลือก novel ที่ไม่ใช่ของคุณหรือถูกลบแล้ว" };

        const [{ n }] = await db.select({ n: sql<number>`count(*)::int` }).from(apiKeys)
            .where(and(eq(apiKeys.userId, userId), isNull(apiKeys.revokedAt), sql`(${apiKeys.expiresAt} is null or ${apiKeys.expiresAt} > now())`));
        if (n >= MAX_ACTIVE_KEYS) return { success: false, error: `มี key ที่ใช้งานอยู่ครบ ${MAX_ACTIVE_KEYS} ตัวแล้ว — ถอนตัวที่ไม่ใช้ก่อน` };

        const k = generateApiKey();
        await db.insert(apiKeys).values({
            id: k.id, userId, name, keyHash: hashSecret(k.secret, pepper),
            novelIds: ids, scopes: ["plot:read"],
            expiresAt: input.days === 0 ? null : new Date(Date.now() + input.days * 86_400_000),
        });
        revalidatePath("/dashboard/settings");
        return { success: true, id: k.id, key: k.display };
    } catch (e) {
        return { success: false, error: authErrorMessage(e, "สร้าง key ไม่สำเร็จ") };
    }
}

/** ถอน key — ใช้ไม่ได้ทันที (ไม่ลบแถว เพื่อให้ประวัติยังอ้างถึงได้) */
export async function revokeMcpKey(keyId: string): Promise<{ success: true } | Fail> {
    try {
        const userId = await requireUser();
        const rows = await db.update(apiKeys).set({ revokedAt: new Date() })
            .where(and(eq(apiKeys.id, keyId), eq(apiKeys.userId, userId), isNull(apiKeys.revokedAt))).returning({ id: apiKeys.id });
        if (!rows.length) return { success: false, error: "ไม่พบ key นี้ หรือถูกถอนไปแล้ว" };
        revalidatePath("/dashboard/settings");
        return { success: true };
    } catch (e) {
        return { success: false, error: authErrorMessage(e, "ถอน key ไม่สำเร็จ") };
    }
}

/** สถานะสวิตช์ + ขอบเขตของ novel พร้อมรายการบท (ชื่อล้วน ไม่มีเนื้อ) ให้หน้าตั้งค่าเลือกเพดาน */
export async function getNovelExternalAccess(novelId: string): Promise<
    { success: true; enabled: boolean; mode: ExternalMode; chapterId: string | null; chapters: { id: string; title: string; order: number }[] } | Fail
> {
    try {
        await requireNovelAccess(novelId);
        const [n] = await db.select({ enabled: novels.externalReadEnabled, mode: novels.externalReadMode, chapterId: novels.externalReadChapterId })
            .from(novels).where(eq(novels.id, novelId)).limit(1);
        if (!n) return { success: false, error: "Novel not found" };
        const chs = await db.select({ id: chapters.id, title: chapters.title, order: chapters.orderIndex })
            .from(chapters).where(and(eq(chapters.novelId, novelId), isNull(chapters.deletedAt))).orderBy(chapters.orderIndex).limit(1000);
        return { success: true, enabled: n.enabled, mode: asMode(n.mode), chapterId: n.chapterId, chapters: chs };
    } catch (e) {
        return { success: false, error: authErrorMessage(e, "โหลดการตั้งค่าไม่สำเร็จ") };
    }
}

/** เปิด/ปิดสวิตช์ และ/หรือเปลี่ยนขอบเขต — ส่งเฉพาะที่จะเปลี่ยน · ปิดสวิตช์ไม่ล้างขอบเขตเดิม · มีผลคำขอ MCP ถัดไปทันที */
export async function setNovelExternalAccess(input: {
    novelId: string; enabled?: boolean; mode?: ExternalMode; chapterId?: string | null;
}): Promise<{ success: true } | Fail> {
    try {
        await requireNovelAccess(input.novelId);
        const [cur] = await db.select({ enabled: novels.externalReadEnabled, mode: novels.externalReadMode, chapterId: novels.externalReadChapterId })
            .from(novels).where(eq(novels.id, input.novelId)).limit(1);
        if (!cur) return { success: false, error: "Novel not found" };

        const mode = input.mode ?? asMode(cur.mode);
        if (!MODES.includes(mode)) return { success: false, error: "โหมดไม่ถูกต้อง" };
        let chapterId: string | null = null;
        if (mode === "chapter") {
            chapterId = input.chapterId !== undefined ? input.chapterId : cur.chapterId;
            if (!chapterId) return { success: false, error: "เลือกบทที่ต้องการให้ AI เห็นถึง" };
            const [ch] = await db.select({ id: chapters.id }).from(chapters)
                .where(and(eq(chapters.id, chapterId), eq(chapters.novelId, input.novelId), isNull(chapters.deletedAt))).limit(1);
            if (!ch) return { success: false, error: "ไม่พบบทนี้ในนิยายเรื่องนี้" };
        }

        await db.update(novels).set({
            externalReadEnabled: input.enabled ?? cur.enabled,
            externalReadMode: mode,
            externalReadChapterId: chapterId,
        }).where(eq(novels.id, input.novelId));
        revalidatePath(`/dashboard/project/${input.novelId}/settings`);
        revalidatePath("/dashboard/settings");
        return { success: true };
    } catch (e) {
        return { success: false, error: authErrorMessage(e, "บันทึกไม่สำเร็จ") };
    }
}
