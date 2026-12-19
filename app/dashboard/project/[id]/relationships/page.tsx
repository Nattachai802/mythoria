import { getCharactersByNovelId, getAllCharacterRelationships } from "@/server/character";
import { getAllFactionsWithMembers } from "@/server/factions";
import { getNovelByIdSimple } from "@/server/novel";
import { RelationshipView } from "@/components/project/relationships/relationship-view";
import { ProjectBreadcrumb } from "@/components/project/project-breadcrumb";

interface RelationshipsPageProps {
    params: Promise<{ id: string }>;
}

export default async function RelationshipsPage({ params }: RelationshipsPageProps) {
    const { id: novelId } = await params;

    const [charactersResult, relationshipsResult, factionsResult, novelResult] = await Promise.all([
        getCharactersByNovelId(novelId),
        getAllCharacterRelationships(novelId),
        getAllFactionsWithMembers(novelId),
        getNovelByIdSimple(novelId)
    ]);

    if (!charactersResult.success || !relationshipsResult.success) {
        return (
            <div className="p-8">
                <p className="text-red-500">โหลดข้อมูลไม่สำเร็จ ลองรีเฟรชหน้า</p>
            </div>
        );
    }

    const characters = charactersResult.data || [];
    const relationships = relationshipsResult.data || [];
    const factions = factionsResult.data || [];
    const novelTitle = novelResult.novel?.title || "Project";

    return (
        <div className="p-8 space-y-6">
            <ProjectBreadcrumb
                novelId={novelId}
                novelTitle={novelTitle}
                items={[
                    { label: "Characters", href: `/dashboard/project/${novelId}/characters` },
                    { label: "กระดานความสัมพันธ์" }
                ]}
            />

            <div className="flex flex-col gap-2">
                <h1 className="font-display text-[32px] font-medium leading-tight [text-wrap:balance]">กระดานความสัมพันธ์</h1>
                <p className="text-muted-foreground">
                    ดูว่าตัวละครแต่ละตัวเกี่ยวข้องกันอย่างไร
                </p>
            </div>

            <RelationshipView
                novelId={novelId}
                initialCharacters={characters}
                initialRelationships={relationships}
                initialFactions={factions}
            />
        </div>
    );
}
