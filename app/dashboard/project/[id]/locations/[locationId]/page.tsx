import { asc, eq } from "drizzle-orm";
import { db } from "@/db/drizzle";
import { factions } from "@/db/schema";
import { getLocationById, getMappedLocationIds } from "@/server/locations";
import { SettlementCard } from "@/components/project/location/settlement-card";
import { getNovelByIdSimple } from "@/server/novel";
import { getIdeasByNovelId } from "@/server/idea";
import { notFound } from "next/navigation";
import { LocationDetailContent } from "@/components/project/location/location-detail-content";
import { MapPresenceProvider } from "@/components/project/location/map-presence";
import { ProjectBreadcrumb } from "@/components/project/project-breadcrumb";

interface LocationDetailPageProps {
    params: Promise<{
        id: string;
        locationId: string;
    }>;
}

export default async function LocationDetailPage({
    params,
}: LocationDetailPageProps) {
    const { id: novelId, locationId } = await params;

    const [result, novelResult, ideasResult, mappedIds, facs] = await Promise.all([
        getLocationById(locationId),
        getNovelByIdSimple(novelId),
        getIdeasByNovelId(novelId),
        getMappedLocationIds(novelId),
        db.select({ id: factions.id, name: factions.name, capital: factions.capitalLocationId }).from(factions).where(eq(factions.novelId, novelId)).orderBy(asc(factions.orderIndex), asc(factions.name)),
    ]);

    if (!result.success || !result.data) {
        notFound();
    }

    const location = result.data;
    const novelTitle = novelResult.novel?.title || "Project";
    const ideas = ideasResult.success ? ideasResult.data : [];

    return (
        <div className="p-8">
            <ProjectBreadcrumb
                novelId={novelId}
                novelTitle={novelTitle}
                items={[
                    { label: "World Building", href: `/dashboard/project/${novelId}/worldbuilding` },
                    { label: location.name }
                ]}
            />
            <SettlementCard locationId={location.id} size={location.settlementSize ?? null}
                factions={facs.map(f => ({ id: f.id, name: f.name }))}
                capitalOf={facs.filter(f => f.capital === location.id).map(f => f.id)} />
            <MapPresenceProvider ids={mappedIds}>
                <LocationDetailContent
                    location={location}
                    novelId={novelId}
                    ideas={ideas}
                />
            </MapPresenceProvider>
        </div>
    );
}
