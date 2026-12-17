import { and, asc, eq, isNotNull } from "drizzle-orm"
import { db } from "@/db/drizzle"
import { characters, cultures, entities, eras, factionRelationships, factions, items, locationConnections, locationCultures, locationEntities, locations, loreEntries, realMaps, timelineEvents } from "@/db/schema"
import { REAL_REGIONS, sanitizeRealMap, type RegionKey } from "@/lib/real-map"
import { presign, r2Enabled } from "@/lib/r2"
import type { StoryRefs } from "@/components/project/real-map/real-map-panel"

const TILE_URL_SECONDS = 12 * 3600 // ponytail: เปิดหน้าค้างเกิน 12 ชม. แผนที่ฐานจะโหลดชิ้นใหม่ไม่ได้ — รีเฟรชหน้า

/** ข้อมูลทั้งหมดที่แผนที่โลกจริงต้องใช้ — ผู้เรียกต้องตรวจสิทธิ์โปรเจกต์ก่อน (หน้า worldbuilding ตรวจไว้แล้ว) */
export async function loadRealMapProps(id: string) {
    const [[row], locs, facs, rels, chars, eraRows, lore, links, creatures, things, events, allEntities, allItems, cults, locCults] = await Promise.all([
        db.select({ data: realMaps.data }).from(realMaps).where(eq(realMaps.novelId, id)).limit(1),
        db.select({ id: locations.id, name: locations.name, type: locations.type, description: locations.description, settlementSize: locations.settlementSize, parentId: locations.parentLocationId, fromEraId: locations.fromEraId }).from(locations).where(eq(locations.novelId, id)).orderBy(asc(locations.name)),
        db.select({ id: factions.id, name: factions.name, color: factions.color, capitalLocationId: factions.capitalLocationId }).from(factions).where(eq(factions.novelId, id)).orderBy(asc(factions.orderIndex), asc(factions.name)),
        db.select({ source: factionRelationships.sourceFactionId, target: factionRelationships.targetFactionId, type: factionRelationships.type, end: factionRelationships.endChapterId })
            .from(factionRelationships).where(eq(factionRelationships.novelId, id)).orderBy(asc(factionRelationships.createdAt)),
        db.select({ id: characters.id, name: characters.name }).from(characters).where(eq(characters.novelId, id)).orderBy(asc(characters.name)),
        db.select({ id: eras.id, name: eras.name }).from(eras).where(eq(eras.novelId, id)).orderBy(asc(eras.orderIndex)),
        // lore ทั้งหมด: ของสถานที่ (locationId) และของโลก (scope=world, ไม่มี locationId)
        db.select({ id: loreEntries.id, title: loreEntries.title, locationId: loreEntries.locationId, eraId: loreEntries.eraId }).from(loreEntries).where(eq(loreEntries.novelId, id)),
        db.select({ id: locationConnections.id, source: locationConnections.sourceLocationId, target: locationConnections.targetLocationId, label: locationConnections.customLabel, travelTime: locationConnections.travelTime, travelTimeUnit: locationConnections.travelTimeUnit, travelMethod: locationConnections.travelMethod })
            .from(locationConnections).where(eq(locationConnections.novelId, id)),
        db.select({ linkId: locationEntities.id, id: entities.id, name: entities.name, type: entities.type, locationId: locationEntities.locationId, population: locationEntities.population })
            .from(locationEntities).innerJoin(entities, eq(entities.id, locationEntities.entityId)).where(eq(entities.novelId, id)).orderBy(asc(entities.name)),
        db.select({ id: items.id, name: items.name, type: items.type, locationId: items.locationId, owner: characters.name })
            .from(items).leftJoin(characters, eq(characters.id, items.currentOwnerId)).where(and(eq(items.novelId, id), isNotNull(items.locationId))).orderBy(asc(items.name)),
        db.select({ id: timelineEvents.id, title: timelineEvents.title, eraId: timelineEvents.eraId, locationIds: timelineEvents.relatedLocationIds })
            .from(timelineEvents).where(eq(timelineEvents.novelId, id)).orderBy(asc(timelineEvents.orderIndex)),
        db.select({ id: entities.id, name: entities.name, type: entities.type }).from(entities).where(eq(entities.novelId, id)).orderBy(asc(entities.name)),
        db.select({ id: items.id, name: items.name, locationId: items.locationId }).from(items).where(eq(items.novelId, id)).orderBy(asc(items.name)),
        db.select({ id: cultures.id, kind: cultures.kind, name: cultures.name, description: cultures.description, color: cultures.color }).from(cultures).where(eq(cultures.novelId, id)).orderBy(asc(cultures.name)),
        db.select({ locationId: locationCultures.locationId, cultureId: locationCultures.cultureId }).from(locationCultures).innerJoin(cultures, eq(cultures.id, locationCultures.cultureId)).where(eq(cultures.novelId, id)),
    ])
    // ไฟล์แผนที่ฐานใช้ร่วมทุกโปรเจกต์ — เซ็น URL ชั่วคราวให้เบราว์เซอร์อ่านตรงจาก R2 (เซ็นในเครื่อง ไม่เรียกเครือข่าย)
    const tileUrls = r2Enabled
        ? Object.fromEntries(await Promise.all((Object.keys(REAL_REGIONS) as RegionKey[])
            .map(async k => [k, await presign(REAL_REGIONS[k].file, "GET", TILE_URL_SECONDS)]))) as Record<RegionKey, string>
        : null
    const story: StoryRefs = {
        factions: facs, characters: chars, eras: eraRows,
        lore: lore.flatMap(l => l.locationId ? [{ ...l, locationId: l.locationId }] : []),
        worldLore: lore.filter(l => !l.locationId).map(l => ({ id: l.id, title: l.title, eraId: l.eraId })),
        links, creatures,
        things: things.map(t => ({ ...t, locationId: t.locationId! })),
        // relatedLocationIds เป็น jsonb — ตรวจรูปร่างก่อนใช้ แล้วแตก 1 ฉาก/สถานที่
        scenes: events.flatMap(e => (Array.isArray(e.locationIds) ? e.locationIds : []).flatMap(l => typeof l === "string" ? [{ id: `${e.id}:${l}`, title: e.title, eraId: e.eraId, locationId: l }] : [])),
        capitals: facs.flatMap(f => f.capitalLocationId ? [{ locationId: f.capitalLocationId, factionId: f.id, factionName: f.name }] : []),
        entityOptions: allEntities, itemOptions: allItems,
        cultures: cults.map(c => ({ ...c, color: c.color ?? "#64748b" })), locCultures: locCults,
    }
    return {
        initial: sanitizeRealMap(row?.data), tileUrls, locations: locs, factions: facs,
        relations: rels.map(r => ({ source: r.source, target: r.target, type: r.type, ended: !!r.end })),
        story,
    }
}
