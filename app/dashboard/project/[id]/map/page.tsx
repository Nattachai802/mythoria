import { notFound } from "next/navigation"
import { asc, eq } from "drizzle-orm"
import { db } from "@/db/drizzle"
import { factions, locations, worldMaps } from "@/db/schema"
import { getNovelForPlot } from "@/server/novel"
import { sanitizeLinks } from "@/lib/map-links"
import { ProjectBreadcrumb } from "@/components/project/project-breadcrumb"
import { WorldMapFrame } from "@/components/project/world-map/world-map-frame"

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ focus?: string }> }

// แผนที่โลก — ฝัง Azgaar FMG (public/fmg, build ด้วย scripts/update-fmg.sh)
// ?focus=location:<id> หรือ faction:<id> = ซูมไปที่เมือง/รัฐที่ผูกไว้หลังแผนที่พร้อม
export default async function WorldMapPage({ params, searchParams }: Props) {
    const { id } = await params
    const { focus } = await searchParams
    const novelResult = await getNovelForPlot(id) // ตรวจสิทธิ์เจ้าของโปรเจกต์ในตัว
    if (!novelResult.success || !novelResult.novel) notFound()
    const [[row], locs, facs] = await Promise.all([
        db.select({ id: worldMaps.id, links: worldMaps.links }).from(worldMaps).where(eq(worldMaps.novelId, id)).limit(1),
        db.select({ id: locations.id, name: locations.name, type: locations.type }).from(locations).where(eq(locations.novelId, id)).orderBy(asc(locations.name)),
        db.select({ id: factions.id, name: factions.name, color: factions.color }).from(factions).where(eq(factions.novelId, id)).orderBy(asc(factions.orderIndex), asc(factions.name)),
    ])

    return (
        <div className="flex h-[calc(100vh-4rem)] flex-col">
            <div className="border-b px-6 pt-4 pb-3">
                <ProjectBreadcrumb novelId={id} novelTitle={novelResult.novel.title} items={[{ label: "แผนที่" }]} />
                <h1 className="font-display text-lg font-semibold">แผนที่</h1>
            </div>
            <WorldMapFrame novelId={id} hasMap={!!row} initialLinks={sanitizeLinks(row?.links)}
                locations={locs} factions={facs} focus={focus ?? null} />
        </div>
    )
}
