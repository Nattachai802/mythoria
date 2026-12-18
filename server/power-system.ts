'use server';

// ระบบพลัง (ชั้นบนของ powers) — ดู docs/power-system-design.md
// ทุกฟังก์ชันผูก novelId ใน WHERE ด้วย: requireNovelAccess เช็คแค่สิทธิ์ในเรื่องที่ส่งมา ไม่ได้เช็คว่า id อยู่ในเรื่องนั้นจริง

import { db } from "@/db/drizzle";
import {
    powerSystems, powerSchools, powers, powerRules, powerLevels, characterPowers, characters, powerKnowledge, chapters,
    sceneElementDetails, timelineEvents,
    type PowerSystem, type PowerSchool,
} from "@/db/schema";
import { and, asc, eq, inArray, isNull } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { requireNovelAccess, authErrorMessage } from "@/lib/authz";

const wb = (novelId: string) => `/dashboard/project/${novelId}/worldbuilding`;
const ACCESS = ["universal", "learnable", "restricted", "unique"];
const COMPAT = ["good", "clash"];

/** ทุกอย่างที่แผงระบบพลังในหน้าสร้างโลกใช้ ยิงครั้งเดียว */
export async function getPowerTree(novelId: string) {
    try {
        await requireNovelAccess(novelId);
        const [systems, schools, allPowers, rules, levels, holders, knowledge, chapterRows, sceneUses] = await Promise.all([
            db.select().from(powerSystems).where(eq(powerSystems.novelId, novelId)).orderBy(asc(powerSystems.orderIndex), asc(powerSystems.createdAt)),
            db.select().from(powerSchools).where(eq(powerSchools.novelId, novelId)).orderBy(asc(powerSchools.orderIndex), asc(powerSchools.createdAt)),
            db.select().from(powers).where(eq(powers.novelId, novelId)).orderBy(asc(powers.createdAt)),
            db.select().from(powerRules).where(eq(powerRules.novelId, novelId)).orderBy(asc(powerRules.orderIndex), asc(powerRules.createdAt)),
            db.select({ l: powerLevels }).from(powerLevels).innerJoin(powers, eq(powers.id, powerLevels.powerId))
                .where(eq(powers.novelId, novelId)).orderBy(asc(powerLevels.level)),
            db.select({ cp: characterPowers, name: characters.name }).from(characterPowers)
                .innerJoin(characters, eq(characters.id, characterPowers.characterId))
                .where(eq(characters.novelId, novelId)),
            db.select().from(powerKnowledge).where(eq(powerKnowledge.novelId, novelId)),
            db.select({ id: chapters.id, title: chapters.title, orderIndex: chapters.orderIndex }).from(chapters)
                .where(and(eq(chapters.novelId, novelId), isNull(chapters.deletedAt))).orderBy(asc(chapters.orderIndex)),
            // ฉากที่ใช้พลัง (ผู้เข้าร่วมฉากชนิด power) — ไว้เทียบกับบทที่ผู้อ่านรู้กฎ (Sanderson's First Law)
            db.select({
                powerId: sceneElementDetails.elementId, sceneId: timelineEvents.id, title: timelineEvents.title,
                chapterId: timelineEvents.relatedChapterId, how: sceneElementDetails.how,
            }).from(sceneElementDetails)
                .innerJoin(timelineEvents, eq(timelineEvents.id, sceneElementDetails.sceneId))
                .where(and(eq(sceneElementDetails.novelId, novelId), eq(sceneElementDetails.elementType, "power"))),
        ]);
        return {
            success: true as const,
            data: {
                systems, schools, powers: allPowers, rules,
                levels: levels.map((r) => r.l),
                holders: holders.map((h) => ({ ...h.cp, characterName: h.name })),
                knowledge,
                chapters: chapterRows,
                sceneUses,
            },
        };
    } catch (error) {
        console.error("getPowerTree error:", error);
        return { success: false as const, error: authErrorMessage(error, "โหลดระบบพลังไม่สำเร็จ") };
    }
}

// ─── ระบบ ───

type SystemInput = Partial<Pick<PowerSystem,
    "name" | "description" | "color" | "icon" | "orderIndex" | "hardness" | "mechanisms" | "sources" | "access" |
    "accessNote" | "baseline" | "secrecy" | "worldImpact" | "compatibility" | "cosmologyIds" | "revealedChapterId">>;

function cleanSystem(d: SystemInput): SystemInput {
    const out: SystemInput = { ...d };
    if (d.name !== undefined) out.name = d.name.trim() || "ระบบไม่มีชื่อ";
    if (d.hardness !== undefined) out.hardness = Math.max(0, Math.min(100, Math.round(Number(d.hardness) || 0)));
    if (d.access !== undefined) out.access = d.access && ACCESS.includes(d.access) ? d.access : null;
    if (d.mechanisms !== undefined) out.mechanisms = (d.mechanisms ?? []).map((s) => s.trim()).filter(Boolean);
    if (d.sources !== undefined) out.sources = (d.sources ?? []).map((s) => s.trim()).filter(Boolean);
    if (d.worldImpact !== undefined) out.worldImpact = (d.worldImpact ?? []).filter((w) => w.topic?.trim() || w.text?.trim());
    if (d.compatibility !== undefined) {
        out.compatibility = Object.fromEntries(Object.entries(d.compatibility ?? {}).filter(([, v]) => COMPAT.includes(v)));
    }
    return out;
}

export async function createPowerSystem(novelId: string, name: string) {
    try {
        await requireNovelAccess(novelId);
        const [row] = await db.insert(powerSystems).values({ novelId, name: name.trim() || "ระบบพลังใหม่" }).returning();
        revalidatePath(wb(novelId));
        return { success: true as const, data: row };
    } catch (error) {
        console.error("createPowerSystem error:", error);
        return { success: false as const, error: authErrorMessage(error, "สร้างระบบไม่สำเร็จ") };
    }
}

export async function updatePowerSystem(id: string, novelId: string, data: SystemInput) {
    try {
        await requireNovelAccess(novelId);
        const [row] = await db.update(powerSystems).set(cleanSystem(data))
            .where(and(eq(powerSystems.id, id), eq(powerSystems.novelId, novelId))).returning();
        if (!row) return { success: false as const, error: "ไม่พบระบบนี้ในเรื่อง" };
        revalidatePath(wb(novelId));
        return { success: true as const, data: row };
    } catch (error) {
        console.error("updatePowerSystem error:", error);
        return { success: false as const, error: authErrorMessage(error, "บันทึกระบบไม่สำเร็จ") };
    }
}

/**
 * ก่อนลบระบบ/สาย: กฎของมันถ้าปล่อยให้ FK set null จะกลายเป็น "กฎทั้งเรื่อง" เงียบ ๆ
 * → ผูกกฎเหล่านั้นกับพลังที่อยู่ในระบบ/สายนั้นแทน ความหมายเดิมไม่เปลี่ยน
 * ถ้าไม่มีพลังเลยแต่มีกฎ → ไม่ให้ลบ (ไม่งั้นกฎลอยไปใช้กับทั้งเรื่อง) ให้ผู้ใช้ลบหรือย้ายกฎก่อน
 */
async function detachRules(novelId: string, scope: { systemId?: string; schoolId?: string }) {
    const ruleWhere = scope.schoolId
        ? and(eq(powerRules.novelId, novelId), eq(powerRules.schoolId, scope.schoolId))
        : and(eq(powerRules.novelId, novelId), eq(powerRules.systemId, scope.systemId!), isNull(powerRules.schoolId));
    const rules = (await db.select({ id: powerRules.id, powerIds: powerRules.powerIds }).from(powerRules).where(ruleWhere))
        .filter((r) => !((r.powerIds as string[] | null) ?? []).length);
    if (!rules.length) return { ok: true as const };
    const members = await db.select({ id: powers.id }).from(powers).where(and(
        eq(powers.novelId, novelId),
        scope.schoolId ? eq(powers.schoolId, scope.schoolId) : eq(powers.systemId, scope.systemId!),
    ));
    if (!members.length) return { ok: false as const, count: rules.length };
    await db.update(powerRules).set({ powerIds: members.map((m) => m.id), systemId: null, schoolId: null })
        .where(inArray(powerRules.id, rules.map((r) => r.id)));
    return { ok: true as const };
}

/** ลบระบบ: สายลบตาม (cascade) · พลังไม่หาย กลับไป "ยังไม่จัดระบบ" · กฎของระบบ/สายย้ายไปผูกกับพลังที่เคยอยู่ในนั้น */
export async function deletePowerSystem(id: string, novelId: string) {
    try {
        await requireNovelAccess(novelId);
        const [sys] = await db.select({ id: powerSystems.id }).from(powerSystems)
            .where(and(eq(powerSystems.id, id), eq(powerSystems.novelId, novelId))).limit(1);
        if (!sys) return { success: false as const, error: "ไม่พบระบบนี้ในเรื่อง" };
        const schoolIds = (await db.select({ id: powerSchools.id }).from(powerSchools).where(eq(powerSchools.systemId, id))).map((s) => s.id);
        for (const sid of schoolIds) {
            const r = await detachRules(novelId, { schoolId: sid });
            if (!r.ok) return { success: false as const, error: `มีกฎของสายที่ยังไม่มีพลังอยู่ ${r.count} ข้อ ลบหรือย้ายกฎนั้นก่อน` };
        }
        const r = await detachRules(novelId, { systemId: id });
        if (!r.ok) return { success: false as const, error: `ระบบนี้ยังไม่มีพลัง แต่มีกฎ ${r.count} ข้อ ลบกฎก่อน ไม่งั้นกฎจะกลายเป็นกฎของทั้งเรื่อง` };
        const deleted = await db.delete(powerSystems)
            .where(and(eq(powerSystems.id, id), eq(powerSystems.novelId, novelId))).returning({ id: powerSystems.id });
        if (!deleted.length) return { success: false as const, error: "ไม่พบระบบนี้ในเรื่อง" };
        revalidatePath(wb(novelId));
        return { success: true as const };
    } catch (error) {
        console.error("deletePowerSystem error:", error);
        return { success: false as const, error: authErrorMessage(error, "ลบระบบไม่สำเร็จ") };
    }
}

/** ย้ายพลังที่เลือกเข้าระบบ (หรือ systemId = null = ออกจากระบบ) · ล้าง schoolId เพราะสายเป็นของระบบเดิม */
export async function assignPowersToSystem(novelId: string, powerIds: string[], systemId: string | null) {
    try {
        await requireNovelAccess(novelId);
        if (!powerIds.length) return { success: true as const, moved: 0 };
        if (systemId) {
            const [sys] = await db.select({ id: powerSystems.id }).from(powerSystems)
                .where(and(eq(powerSystems.id, systemId), eq(powerSystems.novelId, novelId))).limit(1);
            if (!sys) return { success: false as const, error: "ไม่พบระบบนี้ในเรื่อง" };
        }
        const moved = await db.update(powers).set({ systemId, schoolId: null, updatedAt: new Date() })
            .where(and(eq(powers.novelId, novelId), inArray(powers.id, powerIds))).returning({ id: powers.id });
        revalidatePath(wb(novelId));
        return { success: true as const, moved: moved.length };
    } catch (error) {
        console.error("assignPowersToSystem error:", error);
        return { success: false as const, error: authErrorMessage(error, "ย้ายพลังไม่สำเร็จ") };
    }
}

// ─── สาย ───

type SchoolInput = Partial<Pick<PowerSchool, "name" | "description" | "color" | "orderIndex" | "detection" | "isSpecial">>;

export async function createPowerSchool(novelId: string, systemId: string, name: string) {
    try {
        await requireNovelAccess(novelId);
        const [sys] = await db.select({ id: powerSystems.id }).from(powerSystems)
            .where(and(eq(powerSystems.id, systemId), eq(powerSystems.novelId, novelId))).limit(1);
        if (!sys) return { success: false as const, error: "ไม่พบระบบนี้ในเรื่อง" };
        const count = await db.$count(powerSchools, eq(powerSchools.systemId, systemId));
        const [row] = await db.insert(powerSchools)
            .values({ novelId, systemId, name: name.trim() || "สายใหม่", orderIndex: count }).returning();
        revalidatePath(wb(novelId));
        return { success: true as const, data: row };
    } catch (error) {
        console.error("createPowerSchool error:", error);
        return { success: false as const, error: authErrorMessage(error, "สร้างสายไม่สำเร็จ") };
    }
}

export async function updatePowerSchool(id: string, novelId: string, data: SchoolInput) {
    try {
        await requireNovelAccess(novelId);
        const patch = { ...data, ...(data.name !== undefined ? { name: data.name.trim() || "สายไม่มีชื่อ" } : {}) };
        const [row] = await db.update(powerSchools).set(patch)
            .where(and(eq(powerSchools.id, id), eq(powerSchools.novelId, novelId))).returning();
        if (!row) return { success: false as const, error: "ไม่พบสายนี้ในเรื่อง" };
        revalidatePath(wb(novelId));
        return { success: true as const, data: row };
    } catch (error) {
        console.error("updatePowerSchool error:", error);
        return { success: false as const, error: authErrorMessage(error, "บันทึกสายไม่สำเร็จ") };
    }
}

/** ลบสาย: พลังในสายไม่หาย แค่ schoolId ว่าง · กฎของสายย้ายไปผูกกับพลังในสาย · คู่ใน compatibility ที่อ้างสายนี้กรองทิ้งตอนอ่าน */
export async function deletePowerSchool(id: string, novelId: string) {
    try {
        await requireNovelAccess(novelId);
        const r = await detachRules(novelId, { schoolId: id });
        if (!r.ok) return { success: false as const, error: `สายนี้ยังไม่มีพลัง แต่มีกฎ ${r.count} ข้อ ลบกฎก่อน ไม่งั้นกฎจะกลายเป็นกฎของทั้งเรื่อง` };
        const deleted = await db.delete(powerSchools)
            .where(and(eq(powerSchools.id, id), eq(powerSchools.novelId, novelId))).returning({ id: powerSchools.id });
        if (!deleted.length) return { success: false as const, error: "ไม่พบสายนี้ในเรื่อง" };
        revalidatePath(wb(novelId));
        return { success: true as const };
    } catch (error) {
        console.error("deletePowerSchool error:", error);
        return { success: false as const, error: authErrorMessage(error, "ลบสายไม่สำเร็จ") };
    }
}

// ─── ใครรู้พลังของใคร ───

export async function upsertPowerKnowledge(novelId: string, data: {
    characterPowerId: string; knowerId: string; depth?: string; learnedChapterId?: string | null; how?: string | null;
}) {
    try {
        await requireNovelAccess(novelId);
        // ทั้งเจ้าของพลังและคนที่รู้ต้องอยู่ในเรื่องนี้
        const [cp] = await db.select({ id: characterPowers.id }).from(characterPowers)
            .innerJoin(characters, eq(characters.id, characterPowers.characterId))
            .where(and(eq(characterPowers.id, data.characterPowerId), eq(characters.novelId, novelId))).limit(1);
        const [knower] = await db.select({ id: characters.id }).from(characters)
            .where(and(eq(characters.id, data.knowerId), eq(characters.novelId, novelId))).limit(1);
        if (!cp || !knower) return { success: false as const, error: "ไม่พบตัวละครนี้ในเรื่อง" };

        const values = {
            depth: data.depth === "full" ? "full" : "exists",
            learnedChapterId: data.learnedChapterId ?? null,
            how: data.how?.trim() || null,
        };
        const [row] = await db.insert(powerKnowledge)
            .values({ novelId, characterPowerId: data.characterPowerId, knowerId: data.knowerId, ...values })
            .onConflictDoUpdate({ target: [powerKnowledge.characterPowerId, powerKnowledge.knowerId], set: values })
            .returning();
        revalidatePath(wb(novelId));
        return { success: true as const, data: row };
    } catch (error) {
        console.error("upsertPowerKnowledge error:", error);
        return { success: false as const, error: authErrorMessage(error, "บันทึกไม่สำเร็จ") };
    }
}

export async function deletePowerKnowledge(id: string, novelId: string) {
    try {
        await requireNovelAccess(novelId);
        const deleted = await db.delete(powerKnowledge)
            .where(and(eq(powerKnowledge.id, id), eq(powerKnowledge.novelId, novelId))).returning({ id: powerKnowledge.id });
        if (!deleted.length) return { success: false as const, error: "ไม่พบรายการนี้" };
        revalidatePath(wb(novelId));
        return { success: true as const };
    } catch (error) {
        console.error("deletePowerKnowledge error:", error);
        return { success: false as const, error: authErrorMessage(error, "ลบไม่สำเร็จ") };
    }
}

/** สรุปเบา ๆ สำหรับดัชนีโลก (ชื่อ ความชัดของกฎ จำนวนสาย/พลัง) — หน้าสร้างโลกโหลดทุกครั้ง จึงไม่ดึงกฎ/ฉาก */
export async function getPowerSummary(novelId: string) {
    try {
        await requireNovelAccess(novelId);
        const [systems, schools, ps] = await Promise.all([
            db.select({ id: powerSystems.id, name: powerSystems.name, hardness: powerSystems.hardness }).from(powerSystems)
                .where(eq(powerSystems.novelId, novelId)).orderBy(asc(powerSystems.orderIndex), asc(powerSystems.createdAt)),
            db.select({ systemId: powerSchools.systemId }).from(powerSchools).where(eq(powerSchools.novelId, novelId)),
            db.select({ systemId: powers.systemId }).from(powers).where(eq(powers.novelId, novelId)),
        ]);
        return {
            systems: systems.map((s) => ({
                ...s,
                schools: schools.filter((x) => x.systemId === s.id).length,
                powers: ps.filter((x) => x.systemId === s.id).length,
            })),
            powerCount: ps.length,
        };
    } catch (error) {
        console.error("getPowerSummary error:", error);
        return { systems: [], powerCount: 0 };
    }
}
