import { getItemsByNovelId } from "@/server/items";
import { getLoreEntriesByNovelId } from "@/server/lore";
import { getLoreGroupsByNovelId } from "@/server/lore-groups";
import { getErasByNovelId } from "@/server/eras";
import { getEntitiesByNovelId } from "@/server/entities";
import { getMappedLocationIds } from "@/server/locations";
import { getLocationConnections } from "@/server/location-connections";
import { getWorldSystemsByNovelId } from "@/server/world-systems";
import { getNovelForWorldbuilding } from "@/server/novel";
import { loadRealMapProps } from "@/server/real-map-data";
import { getPowerSummary } from "@/server/power-system";
import { WorldBuildingContent } from "@/components/project/worldbuilding/worldbuilding-content";
import { notFound } from "next/navigation";

export default async function WorldBuildingPage({
    params,
    searchParams,
}: {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ focus?: string; view?: string; open?: string; pick?: string }>;
}) {
    const { id } = await params;
    const { focus, view, open, pick } = await searchParams;
    // ?view=powers&pick=power:<id> — หน้าระบบพลัง (?open=powers คือลิงก์รุ่นก่อน ยังใช้ได้)
    const [pickKind, pickId] = (pick ?? "").split(":");
    const powerPick = pickId && (pickKind === "system" || pickKind === "school" || pickKind === "power") ? { kind: pickKind, id: pickId } as const : null; // ?focus=location:<id> — เปิดแผนที่แล้วซูมไปที่สถานที่นั้น

    const novelResult = await getNovelForWorldbuilding(id);
    if (!novelResult.success || !novelResult.novel) {
        notFound();
    }

    const [itemsResult, loreResult, loreGroupsResult, erasResult, entitiesResult, connectionsResult, systemsResult, mappedLocationIds, mapProps, powerSummary] = await Promise.all([
        getItemsByNovelId(id),
        getLoreEntriesByNovelId(id),
        getLoreGroupsByNovelId(id),
        getErasByNovelId(id),
        getEntitiesByNovelId(id),
        getLocationConnections(id),
        getWorldSystemsByNovelId(id),
        getMappedLocationIds(id),
        loadRealMapProps(id),
        getPowerSummary(id),
    ]);

    return (
        <WorldBuildingContent
            novelId={id}
            novel={novelResult.novel}
            items={itemsResult.data || []}
            loreEntries={loreResult.data || []}
            loreGroups={loreGroupsResult.data || []}
            eras={erasResult.data || []}
            entities={entitiesResult.data || []}
            connections={connectionsResult.success ? connectionsResult.data || [] : []}
            worldSystems={systemsResult.data || []}
            mappedLocationIds={mappedLocationIds}
            mapProps={mapProps}
            focus={focus ?? null}
            initialView={view === "powers" || open === "powers" ? "powers" : "map"}
            powerSummary={powerSummary}
            initialPowerPick={powerPick}
        />
    );
}


