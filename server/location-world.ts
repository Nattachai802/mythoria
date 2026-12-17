'use server';

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/db/drizzle";
import { cultures, entities, items, locationCultures, locationEntities, locations } from "@/db/schema";
import { requireNovelAccess } from "@/lib/authz";
import { createLoreEntry } from "./lore";

// งานสร้าง/ผูกของในสถานที่ จากแผงของแผนที่ — ทุกฟังก์ชันอ่าน novelId จากสถานที่เองแล้วตรวจสิทธิ์ (ไม่เชื่อ novelId จากหน้าจอ)
// ไม่มีฟังก์ชันลบข้อมูลจริง: "เอาออก" = ตัดการผูก ตัวสิ่งมีชีวิต/ของ/วัฒนธรรมยังอยู่ในโลก

const KINDS = ["language", "culture", "religion"] as const
const MAX_NAME = 120
const clean = (v: string | undefined | null, max: number) => (v ?? "").trim().slice(0, max)

async function locationOf(locationId: string) {
    const [loc] = await db.select({ id: locations.id, novelId: locations.novelId }).from(locations).where(eq(locations.id, locationId)).limit(1)
    if (!loc) throw new Error("ไม่พบสถานที่")
    await requireNovelAccess(loc.novelId)
    return loc
}
const done = (novelId: string) => { revalidatePath(`/dashboard/project/${novelId}/worldbuilding`) }
const fail = (e: unknown) => ({ success: false as const, error: e instanceof Error ? e.message : "ไม่สำเร็จ" })

/** ผูกสิ่งมีชีวิตกับสถานที่ — ส่ง entityId (ผูกตัวที่มี) หรือ name (สร้างใหม่แล้วผูก) */
export async function addCreatureToLocation(data: { locationId: string; entityId?: string; name?: string; type?: string; population?: string }) {
    try {
        const loc = await locationOf(data.locationId)
        let entityId = data.entityId
        if (!entityId) {
            const name = clean(data.name, MAX_NAME)
            if (!name) return { success: false as const, error: "ใส่ชื่อสิ่งมีชีวิต" }
            const [e] = await db.insert(entities).values({ novelId: loc.novelId, name, type: clean(data.type, 40) || "beast" }).returning()
            entityId = e.id
        }
        const [ent] = await db.select({ id: entities.id, name: entities.name, type: entities.type }).from(entities).where(and(eq(entities.id, entityId), eq(entities.novelId, loc.novelId))).limit(1)
        if (!ent) return { success: false as const, error: "ไม่พบสิ่งมีชีวิต" }
        const population = clean(data.population, 20) || "few"
        const [dup] = await db.select({ id: locationEntities.id }).from(locationEntities).where(and(eq(locationEntities.locationId, loc.id), eq(locationEntities.entityId, ent.id))).limit(1)
        const link = dup ?? (await db.insert(locationEntities).values({ locationId: loc.id, entityId: ent.id, population }).returning())[0]
        done(loc.novelId)
        return { success: true as const, data: { linkId: link.id, id: ent.id, name: ent.name, type: ent.type, locationId: loc.id, population } }
    } catch (e) { return fail(e) }
}

export async function removeCreatureFromLocation(linkId: string) {
    try {
        const [row] = await db.select({ id: locationEntities.id, locationId: locationEntities.locationId }).from(locationEntities).where(eq(locationEntities.id, linkId)).limit(1)
        if (!row) return { success: true as const }
        const loc = await locationOf(row.locationId)
        await db.delete(locationEntities).where(eq(locationEntities.id, linkId)) // ลบแค่การผูก
        done(loc.novelId)
        return { success: true as const }
    } catch (e) { return fail(e) }
}

/** วางของไว้ที่สถานที่ — itemId (ย้ายของที่มี) หรือ name (สร้างใหม่) */
export async function addItemToLocation(data: { locationId: string; itemId?: string; name?: string; type?: string }) {
    try {
        const loc = await locationOf(data.locationId)
        let row
        if (data.itemId) {
            [row] = await db.update(items).set({ locationId: loc.id }).where(and(eq(items.id, data.itemId), eq(items.novelId, loc.novelId))).returning()
        } else {
            const name = clean(data.name, MAX_NAME)
            if (!name) return { success: false as const, error: "ใส่ชื่อของ" }
            ;[row] = await db.insert(items).values({ novelId: loc.novelId, name, type: clean(data.type, 40) || "misc", locationId: loc.id }).returning()
        }
        if (!row) return { success: false as const, error: "ไม่พบของชิ้นนี้" }
        done(loc.novelId)
        return { success: true as const, data: { id: row.id, name: row.name, type: row.type, locationId: loc.id, owner: null as string | null } }
    } catch (e) { return fail(e) }
}

/** เอาของออกจากสถานที่ = ล้าง locationId (ของยังอยู่ในโลก) */
export async function removeItemFromLocation(itemId: string) {
    try {
        const [it] = await db.select({ novelId: items.novelId }).from(items).where(eq(items.id, itemId)).limit(1)
        if (!it) return { success: true as const }
        await requireNovelAccess(it.novelId)
        await db.update(items).set({ locationId: null }).where(eq(items.id, itemId))
        done(it.novelId)
        return { success: true as const }
    } catch (e) { return fail(e) }
}

/** lore ของสถานที่ (scope=location) หรือของโลก (scope=world) — ใช้ createLoreEntry เดิม (ตรวจสิทธิ์ + หาศักราชอัตโนมัติ) */
export async function addLoreFromMap(data: { locationId: string; scope: "world" | "location"; title: string; content?: string; eraId?: string | null }) {
    try {
        const loc = await locationOf(data.locationId)
        const title = clean(data.title, 200)
        if (!title) return { success: false as const, error: "ใส่ชื่อ lore" }
        const r = await createLoreEntry({
            novelId: loc.novelId, title, content: data.content?.trim() || undefined,
            scope: data.scope, locationId: data.scope === "location" ? loc.id : null, eraId: data.eraId || undefined,
        })
        if (!r.success || !r.data) return { success: false as const, error: r.error ?? "สร้าง lore ไม่สำเร็จ" }
        return { success: true as const, data: { id: r.data.id, title: r.data.title, eraId: r.data.eraId ?? null, locationId: data.scope === "location" ? loc.id : null } }
    } catch (e) { return fail(e) }
}

/** ภาษา/วัฒนธรรม/ศาสนา: ผูกตัวที่มี (cultureId) หรือสร้างใหม่ (name+kind) แล้วผูกกับสถานที่ */
export async function addCultureToLocation(data: { locationId: string; cultureId?: string; kind?: string; name?: string; description?: string; color?: string }) {
    try {
        const loc = await locationOf(data.locationId)
        let cid = data.cultureId
        if (!cid) {
            const name = clean(data.name, MAX_NAME)
            if (!name) return { success: false as const, error: "ใส่ชื่อ" }
            const kind = (KINDS as readonly string[]).includes(data.kind ?? "") ? data.kind! : "culture"
            const color = /^#[0-9a-f]{6}$/i.test(data.color ?? "") ? data.color! : "#64748b"
            const [c] = await db.insert(cultures).values({ novelId: loc.novelId, kind, name, description: clean(data.description, 2000) || null, color }).returning()
            cid = c.id
        }
        const [c] = await db.select().from(cultures).where(and(eq(cultures.id, cid), eq(cultures.novelId, loc.novelId))).limit(1)
        if (!c) return { success: false as const, error: "ไม่พบรายการนี้" }
        await db.insert(locationCultures).values({ locationId: loc.id, cultureId: c.id }).onConflictDoNothing()
        done(loc.novelId)
        return { success: true as const, data: { culture: { id: c.id, kind: c.kind, name: c.name, description: c.description, color: c.color ?? "#64748b" }, locationId: loc.id } }
    } catch (e) { return fail(e) }
}

export async function removeCultureFromLocation(locationId: string, cultureId: string) {
    try {
        const loc = await locationOf(locationId)
        await db.delete(locationCultures).where(and(eq(locationCultures.locationId, loc.id), eq(locationCultures.cultureId, cultureId))) // แค่การผูก
        done(loc.novelId)
        return { success: true as const }
    } catch (e) { return fail(e) }
}

export async function updateCultureText(cultureId: string, data: { name?: string; description?: string }) {
    try {
        const [c] = await db.select({ novelId: cultures.novelId }).from(cultures).where(eq(cultures.id, cultureId)).limit(1)
        if (!c) return { success: false as const, error: "ไม่พบรายการนี้" }
        await requireNovelAccess(c.novelId)
        const set: { name?: string; description?: string | null } = {}
        if (data.name !== undefined) { const n = clean(data.name, MAX_NAME); if (n) set.name = n }
        if (data.description !== undefined) set.description = clean(data.description, 2000) || null
        if (Object.keys(set).length) await db.update(cultures).set(set).where(eq(cultures.id, cultureId))
        done(c.novelId)
        return { success: true as const }
    } catch (e) { return fail(e) }
}
