import Link from "next/link"
import { notFound } from "next/navigation"
import { and, asc, eq, isNotNull } from "drizzle-orm"
import { db } from "@/db/drizzle"
import { characters, entities, eras, factionRelationships, factions, items, locationConnections, timelineEvents, locationEntities, locations, loreEntries, realMaps } from "@/db/schema"
import { getNovelForPlot } from "@/server/novel"
import { REAL_REGIONS, sanitizeRealMap, type RegionKey } from "@/lib/real-map"
import { presign, r2Enabled } from "@/lib/r2"
import { ProjectBreadcrumb } from "@/components/project/project-breadcrumb"
import { RealMapView } from "@/components/project/real-map/real-map-view"

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ focus?: string }> }

const TILE_URL_SECONDS = 12 * 3600 // ponytail: เปิดหน้าค้างเกิน 12 ชม. แผนที่ฐานจะโหลดชิ้นใหม่ไม่ได้ — รีเฟรชหน้า

// แผนที่โลกจริง (MapLibre + PMTiles บน R2) — แยกจากแผนที่โลกแต่ง (/map, FMG) ทั้งหน้าและตาราง
export default async function RealMapPage({ params, searchParams }: Props) {
    const { id } = await params
    const { focus } = await searchParams
    const novelResult = await getNovelForPlot(id) // ตรวจสิทธิ์เจ้าของโปรเจกต์ในตัว
    if (!novelResult.success || !novelResult.novel) notFound()
    const [[row], locs, facs, rels, chars, eraRows, lore, links, creatures, things, events] = await Promise.all([
        db.select({ data: realMaps.data }).from(realMaps).where(eq(realMaps.novelId, id)).limit(1),
        db.select({ id: locations.id, name: locations.name, type: locations.type, description: locations.description, settlementSize: locations.settlementSize, parentId: locations.parentLocationId, fromEraId: locations.fromEraId }).from(locations).where(eq(locations.novelId, id)).orderBy(asc(locations.name)),
        db.select({ id: factions.id, name: factions.name, color: factions.color, capitalLocationId: factions.capitalLocationId }).from(factions).where(eq(factions.novelId, id)).orderBy(asc(factions.orderIndex), asc(factions.name)),
        db.select({ source: factionRelationships.sourceFactionId, target: factionRelationships.targetFactionId, type: factionRelationships.type, end: factionRelationships.endChapterId })
            .from(factionRelationships).where(eq(factionRelationships.novelId, id)).orderBy(asc(factionRelationships.createdAt)),
        db.select({ id: characters.id, name: characters.name }).from(characters).where(eq(characters.novelId, id)).orderBy(asc(characters.name)),
        db.select({ id: eras.id, name: eras.name }).from(eras).where(eq(eras.novelId, id)).orderBy(asc(eras.orderIndex)),
        db.select({ id: loreEntries.id, title: loreEntries.title, locationId: loreEntries.locationId, eraId: loreEntries.eraId }).from(loreEntries)
            .where(and(eq(loreEntries.novelId, id), isNotNull(loreEntries.locationId))),
        db.select({ id: locationConnections.id, source: locationConnections.sourceLocationId, target: locationConnections.targetLocationId, label: locationConnections.customLabel, travelTime: locationConnections.travelTime, travelTimeUnit: locationConnections.travelTimeUnit, travelMethod: locationConnections.travelMethod })
            .from(locationConnections).where(eq(locationConnections.novelId, id)),
        // สิ่งมีชีวิตที่ผูกกับสถานที่ (location_entities) — ที่ไม่ผูกไม่ขึ้นบนแผนที่
        db.select({ id: entities.id, name: entities.name, type: entities.type, locationId: locationEntities.locationId, population: locationEntities.population })
            .from(locationEntities).innerJoin(entities, eq(entities.id, locationEntities.entityId)).where(eq(entities.novelId, id)).orderBy(asc(entities.name)),
        // สิ่งของที่ระบุสถานที่ — ถ้ามีเจ้าของด้วยจะขึ้นว่าอยู่กับใคร
        db.select({ id: items.id, name: items.name, type: items.type, locationId: items.locationId, owner: characters.name })
            .from(items).leftJoin(characters, eq(characters.id, items.currentOwnerId)).where(and(eq(items.novelId, id), isNotNull(items.locationId))).orderBy(asc(items.name)),
        db.select({ id: timelineEvents.id, title: timelineEvents.title, eraId: timelineEvents.eraId, locationIds: timelineEvents.relatedLocationIds })
            .from(timelineEvents).where(eq(timelineEvents.novelId, id)).orderBy(asc(timelineEvents.orderIndex)),
    ])
    // ไฟล์แผนที่ฐานใช้ร่วมทุกโปรเจกต์ — เซ็น URL ชั่วคราวให้เบราว์เซอร์อ่านตรงจาก R2 (เซ็นในเครื่อง ไม่เรียกเครือข่าย)
    const tileUrls = r2Enabled
        ? Object.fromEntries(await Promise.all((Object.keys(REAL_REGIONS) as RegionKey[])
            .map(async k => [k, await presign(REAL_REGIONS[k].file, "GET", TILE_URL_SECONDS)]))) as Record<RegionKey, string>
        : null

    return (
        <div className="flex h-[calc(100vh-4rem)] flex-col">
            <div className="border-b px-6 pt-4 pb-3">
                <ProjectBreadcrumb novelId={id} novelTitle={novelResult.novel.title} items={[{ label: "แผนที่โลกจริง" }]} />
                <div className="flex items-center gap-3">
                    <h1 className="font-display text-lg font-semibold">แผนที่โลกจริง</h1>
                    <Link href={`/dashboard/project/${id}/map?fantasy=1`} className="text-sm text-muted-foreground underline-offset-2 hover:text-foreground hover:underline">แผนที่โลกแต่ง →</Link>
                </div>
            </div>
            <RealMapView novelId={id} initial={sanitizeRealMap(row?.data)} tileUrls={tileUrls}
                locations={locs} factions={facs} focus={focus ?? null}
                relations={rels.map(r => ({ source: r.source, target: r.target, type: r.type, ended: !!r.end }))}
                story={{ factions: facs, characters: chars, eras: eraRows, lore: lore.map(l => ({ ...l, locationId: l.locationId! })), links,
                    creatures,
                    things: things.map(t => ({ ...t, locationId: t.locationId! })),
                    // relatedLocationIds เป็น jsonb — ตรวจรูปร่างก่อนใช้ แล้วแตก 1 ฉาก/สถานที่
                    scenes: events.flatMap(e => (Array.isArray(e.locationIds) ? e.locationIds : []).flatMap(l => typeof l === "string" ? [{ id: `${e.id}:${l}`, title: e.title, eraId: e.eraId, locationId: l }] : [])),
                    capitals: facs.flatMap(f => f.capitalLocationId ? [{ locationId: f.capitalLocationId, factionId: f.id, factionName: f.name }] : []) }} />
        </div>
    )
}
