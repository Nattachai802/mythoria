import { notFound } from "next/navigation"
import { eq } from "drizzle-orm"
import { db } from "@/db/drizzle"
import { worldMaps } from "@/db/schema"
import { getNovelForPlot } from "@/server/novel"
import { ProjectBreadcrumb } from "@/components/project/project-breadcrumb"
import { WorldMapFrame } from "@/components/project/world-map/world-map-frame"

type Props = { params: Promise<{ id: string }> }

// แผนที่โลก — ฝัง Azgaar FMG (public/fmg, build ด้วย scripts/update-fmg.sh)
export default async function WorldMapPage({ params }: Props) {
    const { id } = await params
    const novelResult = await getNovelForPlot(id) // ตรวจสิทธิ์เจ้าของโปรเจกต์ในตัว
    if (!novelResult.success || !novelResult.novel) notFound()
    const [row] = await db.select({ id: worldMaps.id }).from(worldMaps).where(eq(worldMaps.novelId, id)).limit(1)

    return (
        <div className="flex h-[calc(100vh-4rem)] flex-col">
            <div className="border-b px-6 pt-4 pb-3">
                <ProjectBreadcrumb novelId={id} novelTitle={novelResult.novel.title} items={[{ label: "แผนที่" }]} />
                <h1 className="font-display text-lg font-semibold">แผนที่</h1>
            </div>
            <WorldMapFrame novelId={id} hasMap={!!row} />
        </div>
    )
}
