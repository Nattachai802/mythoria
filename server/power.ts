'use server';

import { db } from "@/db/drizzle";
import { powers, powerLevels, powerCombinations, powerSystems, powerSchools, Power, PowerLevel, PowerCombination } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { addReference, removeReferenceEdge } from "./references"; // Context Fabric dual-write (P4)
import { requireNovelAccess } from "@/lib/authz";

// ============================================
// POWER CRUD
// ============================================

export async function createPower(data: {
    name: string;
    description?: string;
    type?: string;
    rarity?: string;
    maxLevel?: number;
    icon?: string;
    color?: string;
    limitations?: string[];
    access?: string;
    accessNote?: string;
    baseline?: string;
    novelId: string;
}) {
    try {
        await requireNovelAccess(data.novelId);
        const [newPower] = await db
            .insert(powers)
            .values({
                name: data.name,
                description: data.description,
                type: data.type || "special",
                rarity: data.rarity || "common",
                maxLevel: data.maxLevel || 10,
                icon: data.icon,
                color: data.color,
                limitations: data.limitations,
                access: data.access || "unique",
                accessNote: data.accessNote,
                baseline: data.baseline,
                novelId: data.novelId,
            })
            .returning();

        revalidatePath(`/dashboard/project/${data.novelId}/powers`);

        return { success: true, data: newPower };
    } catch (error) {
        console.error("Error creating power:", error);
        return { success: false, error: "Failed to create power" };
    }
}

export async function getPowersByNovelId(novelId: string) {
    try {
        await requireNovelAccess(novelId);
        const allPowers = await db.query.powers.findMany({
            where: eq(powers.novelId, novelId),
            with: {
                levels: true,
            },
            orderBy: powers.createdAt,
        });

        return { success: true, data: allPowers };
    } catch (error) {
        console.error("Error fetching powers:", error);
        return { success: false, error: "Failed to fetch powers" };
    }
}

export async function getPowerById(powerId: string) {
    try {
        const power = await db.query.powers.findFirst({
            where: eq(powers.id, powerId),
            with: {
                levels: {
                    orderBy: (levels, { asc }) => [asc(levels.level)],
                },
            },
        });

        if (!power) {
            return { success: false, error: "Power not found" };
        }
        await requireNovelAccess(power.novelId);

        return { success: true, data: power };
    } catch (error) {
        console.error("Error fetching power:", error);
        return { success: false, error: "Failed to fetch power" };
    }
}

export async function updatePower(
    powerId: string,
    data: Partial<{
        name: string;
        description: string;
        type: string;
        rarity: string;
        maxLevel: number;
        icon: string;
        color: string;
        limitations: string[];
        access: string;
        accessNote: string;
        baseline: string;
        systemId: string | null;
        schoolId: string | null;
        risk: string | null;
        afterDeath: string | null;
        revealedChapterId: string | null;
    }>
) {
    try {
        const [owner] = await db.select({ novelId: powers.novelId }).from(powers).where(eq(powers.id, powerId)).limit(1);
        if (!owner) {
            return { success: false, error: "Power not found" };
        }
        await requireNovelAccess(owner.novelId);

        // ระบบ/สายต้องอยู่ในเรื่องเดียวกัน และสายต้องเป็นของระบบที่พลังอยู่ (ไม่งั้นต้นไม้แสดงผิดที่)
        if (data.systemId) {
            const [sys] = await db.select({ id: powerSystems.id }).from(powerSystems)
                .where(and(eq(powerSystems.id, data.systemId), eq(powerSystems.novelId, owner.novelId))).limit(1);
            if (!sys) return { success: false, error: "ไม่พบระบบนี้ในเรื่อง" };
        }
        if (data.schoolId) {
            const [cur] = await db.select({ systemId: powers.systemId }).from(powers).where(eq(powers.id, powerId)).limit(1);
            const systemId = data.systemId !== undefined ? data.systemId : cur?.systemId;
            const [sc] = await db.select({ systemId: powerSchools.systemId }).from(powerSchools)
                .where(and(eq(powerSchools.id, data.schoolId), eq(powerSchools.novelId, owner.novelId))).limit(1);
            if (!sc || sc.systemId !== systemId) return { success: false, error: "สายนี้ไม่ได้อยู่ในระบบของพลัง" };
        }

        const [updatedPower] = await db
            .update(powers)
            .set({ ...data, updatedAt: new Date() })
            .where(eq(powers.id, powerId))
            .returning();

        if (!updatedPower) {
            return { success: false, error: "Power not found" };
        }

        revalidatePath(`/dashboard/project/${updatedPower.novelId}/powers`);
        revalidatePath(`/dashboard/project/${updatedPower.novelId}/worldbuilding`);

        return { success: true, data: updatedPower };
    } catch (error) {
        console.error("Error updating power:", error);
        return { success: false, error: "Failed to update power" };
    }
}

export async function deletePower(powerId: string) {
    try {
        const [owner] = await db.select({ novelId: powers.novelId }).from(powers).where(eq(powers.id, powerId)).limit(1);
        if (!owner) {
            return { success: false, error: "Power not found" };
        }
        await requireNovelAccess(owner.novelId);

        const [deletedPower] = await db
            .delete(powers)
            .where(eq(powers.id, powerId))
            .returning();

        if (!deletedPower) {
            return { success: false, error: "Power not found" };
        }

        revalidatePath(`/dashboard/project/${deletedPower.novelId}/powers`);

        return { success: true, data: deletedPower };
    } catch (error) {
        console.error("Error deleting power:", error);
        return { success: false, error: "Failed to delete power" };
    }
}

// ============================================
// POWER LEVEL CRUD
// ============================================

export async function addPowerLevel(data: {
    powerId: string;
    level: number;
    name?: string;
    description?: string;
    pros?: string[];
    cons?: string[];
    changes?: string[];
    powerBoost?: number;
    cooldown?: number;
    manaCost?: number;
}) {
    try {
        const [p] = await db.select({ novelId: powers.novelId }).from(powers).where(eq(powers.id, data.powerId)).limit(1);
        if (!p) {
            return { success: false, error: "Power not found" };
        }
        await requireNovelAccess(p.novelId);

        const [newLevel] = await db
            .insert(powerLevels)
            .values({
                powerId: data.powerId,
                level: data.level,
                name: data.name,
                description: data.description,
                pros: data.pros,
                cons: data.cons,
                changes: data.changes,
                powerBoost: data.powerBoost,
                cooldown: data.cooldown,
                manaCost: data.manaCost,
            })
            .returning();

        return { success: true, data: newLevel };
    } catch (error) {
        console.error("Error adding power level:", error);
        return { success: false, error: "Failed to add power level" };
    }
}

export async function updatePowerLevel(
    levelId: string,
    data: Partial<{
        name: string;
        description: string;
        pros: string[];
        cons: string[];
        changes: string[];
        powerBoost: number;
        cooldown: number;
        manaCost: number;
    }>
) {
    try {
        const [owner] = await db
            .select({ novelId: powers.novelId })
            .from(powerLevels)
            .innerJoin(powers, eq(powers.id, powerLevels.powerId))
            .where(eq(powerLevels.id, levelId))
            .limit(1);
        if (!owner) {
            return { success: false, error: "Power level not found" };
        }
        await requireNovelAccess(owner.novelId);

        const [updatedLevel] = await db
            .update(powerLevels)
            .set(data)
            .where(eq(powerLevels.id, levelId))
            .returning();

        if (!updatedLevel) {
            return { success: false, error: "Power level not found" };
        }

        return { success: true, data: updatedLevel };
    } catch (error) {
        console.error("Error updating power level:", error);
        return { success: false, error: "Failed to update power level" };
    }
}

export async function deletePowerLevel(levelId: string) {
    try {
        const [owner] = await db
            .select({ novelId: powers.novelId })
            .from(powerLevels)
            .innerJoin(powers, eq(powers.id, powerLevels.powerId))
            .where(eq(powerLevels.id, levelId))
            .limit(1);
        if (!owner) {
            return { success: false, error: "Power level not found" };
        }
        await requireNovelAccess(owner.novelId);

        const [deletedLevel] = await db
            .delete(powerLevels)
            .where(eq(powerLevels.id, levelId))
            .returning();

        if (!deletedLevel) {
            return { success: false, error: "Power level not found" };
        }

        return { success: true, data: deletedLevel };
    } catch (error) {
        console.error("Error deleting power level:", error);
        return { success: false, error: "Failed to delete power level" };
    }
}

// ============================================
// POWER COMBINATIONS
// ============================================

export async function createPowerCombination(data: {
    novelId: string;
    sourcePowerIds: string[];
    resultPowerId: string;
    requiredLevels?: Record<string, number>;
    description?: string;
}) {
    try {
        await requireNovelAccess(data.novelId);
        const [combination] = await db
            .insert(powerCombinations)
            .values({
                novelId: data.novelId,
                sourcePowerIds: data.sourcePowerIds,
                resultPowerId: data.resultPowerId,
                requiredLevels: data.requiredLevels,
                description: data.description,
            })
            .returning();

        // dual-write: แต่ละพลังต้นทาง --combines_into--> พลังผลลัพธ์
        for (const sourceId of data.sourcePowerIds) {
            await addReference({
                novelId: data.novelId,
                from: { type: "power", id: sourceId },
                to: { type: "power", id: data.resultPowerId },
                relation: "combines_into",
                meta: { requiredLevels: data.requiredLevels },
            });
        }

        revalidatePath(`/dashboard/project/${data.novelId}/powers`);

        return { success: true, data: combination };
    } catch (error) {
        console.error("Error creating power combination:", error);
        return { success: false, error: "Failed to create power combination" };
    }
}

export async function getPowerCombinationsByNovelId(novelId: string) {
    try {
        await requireNovelAccess(novelId);
        const combinations = await db.query.powerCombinations.findMany({
            where: eq(powerCombinations.novelId, novelId),
            with: {
                resultPower: true,
            },
        });

        return { success: true, data: combinations };
    } catch (error) {
        console.error("Error fetching power combinations:", error);
        return { success: false, error: "Failed to fetch power combinations" };
    }
}

export async function deletePowerCombination(combinationId: string) {
    try {
        const [owner] = await db.select({ novelId: powerCombinations.novelId }).from(powerCombinations).where(eq(powerCombinations.id, combinationId)).limit(1);
        if (!owner) {
            return { success: false, error: "Power combination not found" };
        }
        await requireNovelAccess(owner.novelId);

        const [deleted] = await db
            .delete(powerCombinations)
            .where(eq(powerCombinations.id, combinationId))
            .returning();

        if (!deleted) {
            return { success: false, error: "Power combination not found" };
        }

        for (const sourceId of (deleted.sourcePowerIds as string[] | null) ?? []) {
            await removeReferenceEdge({
                from: { type: "power", id: sourceId },
                to: { type: "power", id: deleted.resultPowerId },
                relation: "combines_into",
            });
        }

        revalidatePath(`/dashboard/project/${deleted.novelId}/powers`);

        return { success: true, data: deleted };
    } catch (error) {
        console.error("Error deleting power combination:", error);
        return { success: false, error: "Failed to delete power combination" };
    }
}
