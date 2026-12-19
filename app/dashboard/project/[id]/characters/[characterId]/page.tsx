import { getCharacterById } from "@/server/character";
import { getNovelByIdSimple } from "@/server/novel";
import { getIdeasByNovelId } from "@/server/idea";
import { getCharacterPowers } from "@/server/character-power";
import { getCharacterFieldDefs, getChapterOptions } from "@/server/character-field";
import { notFound } from "next/navigation";
import { CharacterDetailContent } from "@/components/project/character/character-detail-content";
import { ProjectBreadcrumb } from "@/components/project/project-breadcrumb";

interface CharacterDetailPageProps {
    params: Promise<{
        id: string;
        characterId: string;
    }>;
}

export default async function CharacterDetailPage({
    params,
}: CharacterDetailPageProps) {
    const { id: novelId, characterId } = await params;

    const [result, novelResult, ideasResult, powersResult, fieldsResult, chaptersResult] = await Promise.all([
        getCharacterById(characterId),
        getNovelByIdSimple(novelId),
        getIdeasByNovelId(novelId),
        getCharacterPowers(characterId),
        getCharacterFieldDefs(novelId),
        getChapterOptions(novelId),
    ]);

    if (!result.success || !result.data) {
        notFound();
    }

    const character = result.data;
    const novelTitle = novelResult.novel?.title || "นิยาย";
    const ideas = ideasResult.success ? ideasResult.data : [];
    const powers = powersResult.success ? powersResult.data : [];

    return (
        <div className="p-8">
            <div className="relative z-10">
                <ProjectBreadcrumb
                    novelId={novelId}
                    novelTitle={novelTitle}
                    items={[
                        { label: "ตัวละคร", href: `/dashboard/project/${novelId}/characters` },
                        { label: character.name }
                    ]}
                />
            </div>
            <CharacterDetailContent
                novelTitle={novelTitle}
                character={character}
                novelId={novelId}
                ideas={ideas}
                powers={powers}
                fieldDefs={fieldsResult.success ? fieldsResult.data ?? [] : []}
                chapters={chaptersResult.data ?? []}
            />
        </div>
    );
}