import Link from "next/link"
import { notFound, redirect } from "next/navigation"
import { asc, eq } from "drizzle-orm"
import { db } from "@/db/drizzle"
import { factions, locations, realMaps, worldMaps } from "@/db/schema"
import { getNovelForPlot } from "@/server/novel"
import { sanitizeLinks } from "@/lib/map-links"
import { sanitizeRealMap } from "@/lib/real-map"
import { ProjectBreadcrumb } from "@/components/project/project-breadcrumb"
import { WorldMapFrame } from "@/components/project/world-map/world-map-frame"

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ focus?: string; fantasy?: string }> }

// แผนที่โลก — ฝัง Azgaar FMG (public/fmg, build ด้วย scripts/update-fmg.sh)
// ?focus=location:<id> หรือ faction:<id> = ซูมไปที่เมือง/รัฐที่ผูกไว้หลังแผนที่พร้อม
// เมนู "แผนที่" ชี้มาที่นี่: โปรเจกต์ที่ใช้แต่แผนที่โลกจริง (/real-map) ถูกส่งไปที่นั่น — ?fantasy=1 = อยู่หน้านี้
export default async function WorldMapPage({ params, searchParams }: Props) {
    const { id } = await params
    const { focus, fantasy } = await searchParams
    const novelResult = await getNovelForPlot(id) // ตรวจสิทธิ์เจ้าของโปรเจกต์ในตัว
    if (!novelResult.success || !novelResult.novel) notFound()
    const [[row], [real], locs, facs] = await Promise.all([
        db.select({ id: worldMaps.id, links: worldMaps.links }).from(worldMaps).where(eq(worldMaps.novelId, id)).limit(1),
        db.select({ data: realMaps.data }).from(realMaps).where(eq(realMaps.novelId, id)).limit(1),
        db.select({ id: locations.id, name: locations.name, type: locations.type }).from(locations).where(eq(locations.novelId, id)).orderBy(asc(locations.name)),
        db.select({ id: factions.id, name: factions.name, color: factions.color }).from(factions).where(eq(factions.novelId, id)).orderBy(asc(factions.orderIndex), asc(factions.name)),
    ])
    const links = sanitizeLinks(row?.links)
    const realMap = sanitizeRealMap(real?.data)
    if (realMap && !fantasy) {
        const locationId = focus?.startsWith("location:") ? focus.slice("location:".length) : null
        if (locationId && realMap.features.some(f => f.locationId === locationId) && !links.locations[locationId]) redirect(`/dashboard/project/${id}/worldbuilding?focus=${encodeURIComponent(focus!)}`)
        if (!focus) redirect(`/dashboard/project/${id}/worldbuilding`)
    }

    return (
        <div className="flex h-[calc(100vh-4rem)] flex-col">
            <div className="border-b px-6 pt-4 pb-3">
                <ProjectBreadcrumb novelId={id} novelTitle={novelResult.novel.title} items={[{ label: "แผนที่" }]} />
                <div className="flex items-center gap-3">
                    <h1 className="font-display text-lg font-semibold">แผนที่โลกแต่ง</h1>
                    <Link href={`/dashboard/project/${id}/worldbuilding`} className="text-sm text-muted-foreground underline-offset-2 hover:text-foreground hover:underline">แผนที่โลกจริง →</Link>
                </div>
            </div>
            <WorldMapFrame novelId={id} hasMap={!!row} initialLinks={links}
                locations={locs} factions={facs} focus={focus ?? null} />
        </div>
    )
}
