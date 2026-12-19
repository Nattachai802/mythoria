"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { CharacterCard } from "./character-card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { getChapters } from "@/server/chapter";
import { getCharactersInChapter } from "@/server/chapter-characters";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CharacterSheet } from "./character-sheet";
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { MoreVertical, Pencil, Trash2, User, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import { deleteCharacter } from "@/server/character";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Search, LayoutGrid, GalleryHorizontal } from "lucide-react";
import { CHARACTER_ROLES, roleOf } from "@/lib/character-roles";

const ITEMS_PER_PAGE = 8;
const EDGE_HOVER_DELAY = 600; // ms before auto-navigating

const ROLE_CONFIG = Object.fromEntries(
    Object.entries(CHARACTER_ROLES).map(([k, r]) => [k, { label: r.label, color: r.dot }]),
) as Record<keyof typeof CHARACTER_ROLES, { label: string; color: string }>;
const ROLE_ORDER = ["protagonist", "antagonist", "supporting", "minor"];

type FactionLite = { id: string; name: string; color: string | null };
type Membership = { id: string; characterId: string; factionId: string; role: string | null; startChapterId: string | null; endChapterId: string | null };

interface CharacterListProps {
    novelId: string;
    initialCharacters: any[];
    factions?: FactionLite[];
    memberships?: Membership[];
}

export function CharacterList({ novelId, initialCharacters, factions = [], memberships = [] }: CharacterListProps) {
    const searchParams = useSearchParams();
    // ?faction=<id> | none (ไม่สังกัด) — อยู่ใน URL ให้กด back แล้วยังกรองอยู่
    const selectedFaction = searchParams.get("faction") ?? "all";
    // ?view=gallery = carousel เดิม · ค่าตั้งต้นเป็นตาราง (หาเจอเร็วกว่าเมื่อตัวละครเยอะ)
    const view = searchParams.get("view") === "gallery" ? "gallery" : "list";
    const sort = searchParams.get("sort") ?? "name";
    const [query, setQuery] = useState(searchParams.get("q") ?? "");
    const setParam = (k: string, v: string | null) => {
        const q = new URLSearchParams(searchParams.toString());
        if (v) q.set(k, v); else q.delete(k);
        router.replace(`?${q.toString()}`, { scroll: false });
    };
    const [chapters, setChapters] = useState<any[]>([]);
    const [selectedChapter, setSelectedChapter] = useState<string>("all");
    const [chapterCharacterIds, setChapterCharacterIds] = useState<Set<string>>(new Set());
    const [isLoading, setIsLoading] = useState(false);
    const [expandedIndex, setExpandedIndex] = useState(0);
    const [currentPage, setCurrentPage] = useState(0);
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [selectedCharForAction, setSelectedCharForAction] = useState<any>(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [hoveringEdge, setHoveringEdge] = useState<"left" | "right" | null>(null);
    const [slideOffset, setSlideOffset] = useState(0);
    const [slideTransition, setSlideTransition] = useState(true);
    const [isSliding, setIsSliding] = useState(false);
    const edgeHoverTimer = useRef<NodeJS.Timeout | null>(null);
    const router = useRouter();

    // Fetch chapters on mount
    useEffect(() => {
        async function fetchChapters() {
            const result = await getChapters(novelId);
            if (result.success && result.chapters) {
                setChapters(result.chapters);
            }
        }
        fetchChapters();
    }, [novelId]);

    // Fetch characters in selected chapter
    useEffect(() => {
        async function fetchChapterCharacters() {
            if (selectedChapter === "all") {
                setChapterCharacterIds(new Set());
                return;
            }
            setIsLoading(true);
            const result = await getCharactersInChapter(selectedChapter);
            if (result.success && result.data) {
                const charIds = new Set(result.data.map((cc: any) => cc.character.id));
                setChapterCharacterIds(charIds);
            }
            setIsLoading(false);
        }
        fetchChapterCharacters();
    }, [selectedChapter]);

    const setFaction = (v: string) => {
        const q = new URLSearchParams(searchParams.toString());
        if (v === "all") q.delete("faction"); else q.set("faction", v);
        router.replace(`?${q.toString()}`, { scroll: false });
    };

    // สังกัดที่ "ยังอยู่" ในบทที่เลือก — start/end ว่าง = เปิดปลาย · ไม่ได้เลือกบท = นับทุกสังกัด
    const chapterOrder = new Map<string, number>(chapters.map((c) => [c.id, c.orderIndex]));
    const selOrder = selectedChapter === "all" ? null : chapterOrder.get(selectedChapter) ?? null;
    const activeIn = (m: Membership) => {
        if (selOrder === null) return true;
        const st = m.startChapterId ? chapterOrder.get(m.startChapterId) : undefined;
        const en = m.endChapterId ? chapterOrder.get(m.endChapterId) : undefined;
        return (st === undefined || st <= selOrder) && (en === undefined || selOrder <= en);
    };
    const factionById = new Map(factions.map((f) => [f.id, f]));
    const membershipsOf = (charId: string) => memberships.filter((m) => m.characterId === charId && activeIn(m));

    // กรองบท AND ฝ่าย
    const filteredCharacters = initialCharacters
        .filter((char) => selectedChapter === "all" || chapterCharacterIds.has(char.id))
        .filter((char) => {
            if (selectedFaction === "all") return true;
            const ms = membershipsOf(char.id);
            return selectedFaction === "none" ? ms.length === 0 : ms.some((m) => m.factionId === selectedFaction);
        })
        .filter((char) => {
            const q = query.trim().toLowerCase();
            if (!q) return true;
            return [char.name, ...(char.aliases ?? []), char.description].some((t: unknown) => typeof t === "string" && t.toLowerCase().includes(q));
        });
    const sortedCharacters = [...filteredCharacters].sort((a, b) =>
        sort === "role" ? ROLE_ORDER.indexOf(a.role) - ROLE_ORDER.indexOf(b.role) || String(a.name).localeCompare(String(b.name), "th")
        : sort === "updated" ? new Date(b.updatedAt ?? 0).getTime() - new Date(a.updatedAt ?? 0).getTime()
        : String(a.name).localeCompare(String(b.name), "th"));

    // Pagination
    const totalPages = Math.max(1, Math.ceil(filteredCharacters.length / ITEMS_PER_PAGE));
    const currentPageCharacters = filteredCharacters.slice(
        currentPage * ITEMS_PER_PAGE,
        (currentPage + 1) * ITEMS_PER_PAGE
    );

    // Reset page and expanded index when filter changes
    useEffect(() => {
        setExpandedIndex(0);
        setCurrentPage(0);
    }, [selectedChapter, selectedFaction, filteredCharacters.length]);

    const goToPage = useCallback((page: number) => {
        if (isSliding || page === currentPage) return;
        if (page < 0 || page >= totalPages) return;

        const goingRight = page > currentPage;
        setIsSliding(true);

        // Phase 1: Slide current content out
        setSlideTransition(true);
        setSlideOffset(goingRight ? -105 : 105);

        setTimeout(() => {
            // Phase 2: Swap content & jump to opposite side (no transition)
            setSlideTransition(false);
            setCurrentPage(page);
            setExpandedIndex(0);
            setSlideOffset(goingRight ? 105 : -105);

            // Phase 3: Wait for paint, then slide in
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    setSlideTransition(true);
                    setSlideOffset(0);

                    setTimeout(() => {
                        setIsSliding(false);
                    }, 220);
                });
            });
        }, 200);
    }, [isSliding, currentPage, totalPages]);

    const selectedChar = currentPageCharacters[expandedIndex] || currentPageCharacters[0];

    const handleDelete = async () => {
        if (!selectedCharForAction) return;
        setIsDeleting(true);
        const result = await deleteCharacter(selectedCharForAction.id);
        if (result.success) {
            toast.success("ลบตัวละครแล้ว");
            setIsDeleteOpen(false);
            router.refresh();
        } else {
            toast.error(result.error || "ลบตัวละครไม่สำเร็จ");
        }
        setIsDeleting(false);
    };

    const getRoleConfig = (role: string) => {
        return ROLE_CONFIG[role as keyof typeof ROLE_CONFIG] || ROLE_CONFIG.minor;
    };

    // Edge hover auto-pagination
    const clearEdgeTimer = useCallback(() => {
        if (edgeHoverTimer.current) {
            clearTimeout(edgeHoverTimer.current);
            edgeHoverTimer.current = null;
        }
        setHoveringEdge(null);
    }, []);

    const handleEdgeEnter = useCallback((direction: "left" | "right") => {
        const canGo = direction === "left" ? currentPage > 0 : currentPage < totalPages - 1;
        if (!canGo || isSliding) return;

        setHoveringEdge(direction);
        clearEdgeTimer();
        setHoveringEdge(direction); // re-set after clear

        edgeHoverTimer.current = setTimeout(() => {
            goToPage(direction === "left" ? currentPage - 1 : currentPage + 1);
            setHoveringEdge(null);
        }, EDGE_HOVER_DELAY);
    }, [currentPage, totalPages, isSliding, goToPage, clearEdgeTimer]);

    const handleEdgeLeave = useCallback(() => {
        clearEdgeTimer();
    }, [clearEdgeTimer]);

    // Cleanup timer on unmount
    useEffect(() => {
        return () => {
            if (edgeHoverTimer.current) clearTimeout(edgeHoverTimer.current);
        };
    }, []);

    return (
        <>
            {/* Faction Filter */}
            {factions.length > 0 && (
                <div className="mb-3 flex items-center gap-1.5 flex-wrap" role="radiogroup" aria-label="กรองตามฝ่าย">
                    <span className="text-sm font-medium text-muted-foreground mr-1">ฝ่าย:</span>
                    {[{ id: "all", name: "ทั้งหมด", color: null }, ...factions, { id: "none", name: "ไม่สังกัด", color: null }].map((f) => (
                        <button key={f.id} type="button" role="radio" aria-checked={selectedFaction === f.id} onClick={() => setFaction(f.id)}
                            className={cn("chamfered-sm border px-2.5 py-1 text-xs flex items-center gap-1.5 transition-colors duration-200 cursor-pointer",
                                selectedFaction === f.id ? "border-[var(--forge-gold)] bg-[var(--forge-gold)]/15 text-foreground" : "border-border text-muted-foreground hover:text-foreground")}>
                            {f.color && <span className="w-2 h-2" style={{ backgroundColor: f.color }} aria-hidden />}
                            {f.name}
                        </button>
                    ))}
                </div>
            )}

            {/* Chapter Filter */}
            {chapters.length > 0 && (
                <div className="mb-6 flex items-center gap-3">
                    <span className="text-sm font-medium text-muted-foreground">ปรากฏในบท:</span>
                    <Select value={selectedChapter} onValueChange={setSelectedChapter}>
                        <SelectTrigger className="w-[250px]">
                            <SelectValue placeholder="เลือกบท" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">ตัวละครทั้งหมด</SelectItem>
                            {chapters.map((chapter) => (
                                <SelectItem key={chapter.id} value={chapter.id}>
                                    บทที่ {chapter.orderIndex}: {chapter.title}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    {(selectedChapter !== "all" || selectedFaction !== "all") && (
                        <span className="text-sm text-muted-foreground">
                            ({filteredCharacters.length} ตัว)
                        </span>
                    )}
                </div>
            )}

            {/* ค้นหา · เรียง · สลับมุมมอง */}
            <div className="mb-4 flex flex-wrap items-center gap-2">
                <div className="relative min-w-[220px] flex-1 max-w-sm">
                    <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
                    <Input value={query} onChange={(e) => setQuery(e.target.value)} onBlur={() => setParam("q", query.trim() || null)}
                        placeholder="ค้นหาชื่อ ชื่อเล่น หรือคำอธิบาย" aria-label="ค้นหาตัวละคร" className="h-9 pl-8" />
                </div>
                <Select value={sort} onValueChange={(v) => setParam("sort", v === "name" ? null : v)}>
                    <SelectTrigger className="h-9 w-[160px]" aria-label="เรียงตาม"><SelectValue /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="name">เรียงตามชื่อ</SelectItem>
                        <SelectItem value="role">เรียงตามบทบาท</SelectItem>
                        <SelectItem value="updated">แก้ล่าสุดก่อน</SelectItem>
                    </SelectContent>
                </Select>
                <div className="ml-auto flex rounded-md border border-border p-0.5" role="radiogroup" aria-label="มุมมอง">
                    {([["list", "ตาราง", LayoutGrid], ["gallery", "แกลเลอรี", GalleryHorizontal]] as const).map(([v, label, Icon]) => (
                        <button key={v} type="button" role="radio" aria-checked={view === v} onClick={() => setParam("view", v === "list" ? null : v)}
                            className={cn("flex h-8 items-center gap-1.5 rounded px-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                view === v ? "bg-accent text-foreground" : "text-muted-foreground hover:text-foreground")}>
                            <Icon className="size-4" aria-hidden />{label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Character Display */}
            {isLoading ? (
                <ul className="grid gap-3 [grid-template-columns:repeat(auto-fill,minmax(260px,1fr))]" aria-busy="true" aria-label="กำลังโหลดตัวละคร">
                    {Array.from({ length: 6 }, (_, i) => (
                        <li key={i} className="flex gap-3 rounded-lg border border-border p-3">
                            <Skeleton className="size-16 shrink-0 rounded-md" />
                            <span className="flex-1 space-y-2 pt-1"><Skeleton className="h-4 w-2/3" /><Skeleton className="h-3 w-full" /></span>
                        </li>
                    ))}
                </ul>
            ) : filteredCharacters.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed rounded-lg">
                    <p className="text-muted-foreground">
                        {selectedChapter === "all"
                            ? (query ? `ไม่พบตัวละครที่ตรงกับ "${query}"` : "ยังไม่มีตัวละคร")
                            : "บทนี้ยังไม่มีตัวละคร"}
                    </p>
                </div>
            ) : view === "list" ? (
                <ul className="grid gap-3 [grid-template-columns:repeat(auto-fill,minmax(260px,1fr))]">
                    {sortedCharacters.map((c) => {
                        const r = roleOf(c.role);
                        const fs = membershipsOf(c.id).map((m) => factionById.get(m.factionId)).filter(Boolean) as FactionLite[];
                        return (
                            <li key={c.id}>
                                <Link href={`/dashboard/project/${novelId}/characters/${c.id}`}
                                    className="group flex h-full gap-3 rounded-lg border border-border bg-card p-3 transition-colors hover:border-primary/50 hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                                    {c.image
                                        ? <img src={c.image} alt="" className="size-16 shrink-0 rounded-md object-cover" />
                                        : <span className="flex size-16 shrink-0 items-center justify-center rounded-md bg-muted font-display text-2xl text-muted-foreground" aria-hidden>{String(c.name).slice(0, 1)}</span>}
                                    <span className="min-w-0 flex-1">
                                        <span className="flex items-center gap-2">
                                            <span className="truncate font-medium">{c.name}</span>
                                            <span className={cn("shrink-0 rounded border px-1.5 text-[11px]", r.badge)}>{r.label}</span>
                                        </span>
                                        {c.description && <span className="mt-0.5 line-clamp-2 text-sm text-muted-foreground">{c.description}</span>}
                                        {fs.length > 0 && (
                                            <span className="mt-1.5 flex flex-wrap gap-1">
                                                {fs.map((f) => (
                                                    <span key={f.id} className="flex items-center gap-1 text-[11px] text-muted-foreground">
                                                        <span className="size-1.5 rounded-full" style={{ backgroundColor: f.color ?? "var(--muted-foreground)" }} aria-hidden />{f.name}
                                                    </span>
                                                ))}
                                            </span>
                                        )}
                                    </span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            ) : (
                <>
                    {/* ===== Expandable Accordion Gallery (Desktop) ===== */}
                    <div
                        className="relative rounded-2xl overflow-hidden hidden md:block shadow-2xl"
                        style={{ height: "70vh", minHeight: "500px" }}
                    >
                        {/* Animated Blurred Background */}
                        <div
                            className="absolute inset-0 transition-opacity duration-300 ease-out"
                            style={{
                                backgroundImage: selectedChar?.image
                                    ? `url(${selectedChar.image})`
                                    : "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
                                backgroundRepeat: "no-repeat",
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                                filter: "blur(40px) brightness(0.4)",
                            }}
                        />
                        <div className="absolute inset-0 bg-black/50" />

                        {/* Panels Container (with slide animation) */}
                        <div
                            className="relative z-10 flex w-full h-full gap-2 p-3"
                            style={{
                                transform: `translateX(${slideOffset}%)`,
                                transition: slideTransition
                                    ? "transform 200ms cubic-bezier(0.25, 1, 0.5, 1)"
                                    : "none",
                            }}
                        >
                            {currentPageCharacters.map((character, index) => {
                                const isExpanded = expandedIndex === index;
                                const roleConfig = getRoleConfig(character.role);

                                return (
                                    <div
                                        key={character.id}
                                        onClick={() => setExpandedIndex(index)}
                                        className={cn(
                                            "relative h-full rounded-2xl overflow-hidden cursor-pointer group/panel",
                                            "transition-[flex] duration-300 motion-reduce:transition-none ease-[cubic-bezier(0.4,0,0.2,1)]",
                                            isExpanded ? "flex-[6]" : "flex-[1] hover:flex-[1.5]",
                                            "min-w-[48px]"
                                        )}
                                        style={{ willChange: "flex-grow" }}
                                    >
                                        {/* Character Image */}
                                        {character.image ? (
                                            <img
                                                src={character.image}
                                                alt={character.name}
                                                className={cn(
                                                    "absolute inset-0 w-full h-full object-cover",
                                                    isExpanded ? "object-top" : "object-center"
                                                )}
                                            />
                                        ) : (
                                            <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-zinc-700 to-zinc-900 flex items-center justify-center">
                                                <User className={cn(
                                                    "text-zinc-500 transition-colors duration-300",
                                                    isExpanded ? "w-20 h-20" : "w-8 h-8"
                                                )} />
                                            </div>
                                        )}

                                        {/* Gradient Overlays */}
                                        <div className={cn(
                                            "absolute inset-0",
                                            isExpanded
                                                ? "bg-gradient-to-t from-black/90 via-black/20 to-transparent"
                                                : "bg-gradient-to-t from-black/80 via-black/30 to-black/10"
                                        )} />

                                        {/* Role Badge - Top Left (expanded) */}
                                        <div className={cn(
                                            "absolute top-3 left-3 transition-opacity duration-300",
                                            isExpanded ? "opacity-100" : "opacity-0"
                                        )}>
                                            <Badge className={cn(
                                                "text-[11px] font-semibold text-white border-0 shadow-lg",
                                                roleConfig.color
                                            )}>
                                                {roleConfig.label}
                                            </Badge>
                                        </div>

                                        {/* Action Menu - Top Right (expanded) */}
                                        <div className={cn(
                                            "absolute top-3 right-3 z-20 transition-opacity duration-300",
                                            isExpanded
                                                ? "opacity-100"
                                                : "opacity-0 pointer-events-none"
                                        )}>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                                                    <Button aria-label="ตัวเลือกเพิ่มเติม"
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8 bg-black/50 hover:bg-black/70 text-white rounded-full"
                                                    >
                                                        <MoreVertical className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem onClick={(e) => {
                                                        e.stopPropagation();
                                                        setSelectedCharForAction(character);
                                                        setIsSheetOpen(true);
                                                    }}>
                                                        <Pencil className="h-4 w-4 mr-2" />
                                                        Edit
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setSelectedCharForAction(character);
                                                            setIsDeleteOpen(true);
                                                        }}
                                                        className="text-red-600"
                                                    >
                                                        <Trash2 className="h-4 w-4 mr-2" />
                                                        ลบ
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </div>

                                        {/* Expanded: Character Info Overlay */}
                                        <div className={cn(
                                            "absolute bottom-0 left-0 right-0 p-6 transition-opacity duration-300",
                                            isExpanded
                                                ? "opacity-100"
                                                : "opacity-0 pointer-events-none"
                                        )}>
                                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-1.5 drop-shadow-lg">
                                                {character.name}
                                            </h2>

                                            {/* Meta info */}
                                            <div className="flex items-center gap-3 text-white/50 text-sm mb-3 flex-wrap">
                                                {character.age && <span>Age {character.age}</span>}
                                                {character.gender && (
                                                    <>
                                                        <span className="w-1 h-1 rounded-full bg-white/30" />
                                                        <span>{character.gender}</span>
                                                    </>
                                                )}
                                                {character.species && (
                                                    <>
                                                        <span className="w-1 h-1 rounded-full bg-white/30" />
                                                        <span>{character.species}</span>
                                                    </>
                                                )}
                                            </div>

                                            {/* สังกัด */}
                                            {membershipsOf(character.id).length > 0 && (
                                                <div className="flex items-center gap-x-3 gap-y-1 flex-wrap text-xs text-white/70 mb-3">
                                                    {membershipsOf(character.id).map((m) => {
                                                        const f = factionById.get(m.factionId);
                                                        const end = m.endChapterId ? chapterOrder.get(m.endChapterId) : undefined;
                                                        return (
                                                            <span key={m.id} className="flex items-center gap-1.5">
                                                                <span className="w-2 h-2" style={{ backgroundColor: f?.color ?? "#888" }} aria-hidden />
                                                                {f?.name ?? "—"}{m.role && <span className="text-white/45">· {m.role}</span>}
                                                                {end !== undefined && <span className="text-white/45">→ บท {end}</span>}
                                                            </span>
                                                        );
                                                    })}
                                                </div>
                                            )}

                                            {/* Description */}
                                            {character.description && (
                                                <p className="text-white/60 text-sm leading-relaxed line-clamp-2 mb-5 max-w-xl">
                                                    {character.description}
                                                </p>
                                            )}

                                            {/* Action Buttons */}
                                            <Button
                                                size="sm"
                                                className="bg-white/15 hover:bg-white/25 text-white border border-white/20 hover:border-white/40"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    router.push(`/dashboard/project/${novelId}/characters/${character.id}`);
                                                }}
                                            >
                                                <Eye className="h-4 w-4 mr-2" />
                                                ดูรายละเอียด
                                            </Button>
                                        </div>

                                        {/* Collapsed: Vertical Character Name */}
                                        <div className={cn(
                                            "absolute inset-0 flex items-center justify-center transition-opacity duration-300",
                                            isExpanded ? "opacity-0 pointer-events-none" : "opacity-100"
                                        )}>
                                            <span
                                                className="text-white font-semibold text-sm drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] tracking-wider select-none"
                                                style={{
                                                    writingMode: "vertical-rl",
                                                    textOrientation: "mixed",
                                                }}
                                            >
                                                {character.name}
                                            </span>
                                        </div>

                                        {/* Collapsed: Bottom role indicator dot */}
                                        <div className={cn(
                                            "absolute bottom-3 left-1/2 -translate-x-1/2 transition-opacity duration-300",
                                            isExpanded ? "opacity-0 pointer-events-none" : "opacity-100"
                                        )}>
                                            <div className={cn(
                                                "w-2 h-2 rounded-full shadow-lg",
                                                roleConfig.color
                                            )} />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* ===== Page Navigation Arrows ===== */}
                        {totalPages > 1 && (
                            <>
                                {/* Left Edge Hover Zone */}
                                <div
                                    className="absolute left-0 top-0 bottom-0 w-16 z-20 pointer-events-none"
                                    style={{ display: currentPage === 0 ? "none" : "block" }}
                                >
                                    <div
                                        className="absolute inset-0 pointer-events-auto cursor-pointer"
                                        onMouseEnter={() => handleEdgeEnter("left")}
                                        onMouseLeave={handleEdgeLeave}
                                        onClick={(e) => { e.stopPropagation(); goToPage(currentPage - 1); }}
                                    />
                                    {/* Glow indicator */}
                                    <div className={cn(
                                        "absolute inset-0 transition-opacity duration-300",
                                        "bg-gradient-to-r from-white/15 to-transparent",
                                        hoveringEdge === "left" ? "opacity-100" : "opacity-0"
                                    )} />
                                    {/* Chevron icon */}
                                    <div className={cn(
                                        "absolute left-3 top-1/2 -translate-y-1/2 transition-opacity duration-300",
                                        hoveringEdge === "left" ? "opacity-100" : "opacity-0"
                                    )}>
                                        <ChevronLeft className="h-6 w-6 text-white drop-shadow-lg" />
                                    </div>
                                </div>

                                {/* Right Edge Hover Zone */}
                                <div
                                    className="absolute right-0 top-0 bottom-0 w-16 z-20 pointer-events-none"
                                    style={{ display: currentPage >= totalPages - 1 ? "none" : "block" }}
                                >
                                    <div
                                        className="absolute inset-0 pointer-events-auto cursor-pointer"
                                        onMouseEnter={() => handleEdgeEnter("right")}
                                        onMouseLeave={handleEdgeLeave}
                                        onClick={(e) => { e.stopPropagation(); goToPage(currentPage + 1); }}
                                    />
                                    {/* Glow indicator */}
                                    <div className={cn(
                                        "absolute inset-0 transition-opacity duration-300",
                                        "bg-gradient-to-l from-white/15 to-transparent",
                                        hoveringEdge === "right" ? "opacity-100" : "opacity-0"
                                    )} />
                                    {/* Chevron icon */}
                                    <div className={cn(
                                        "absolute right-3 top-1/2 -translate-y-1/2 transition-opacity duration-300",
                                        hoveringEdge === "right" ? "opacity-100" : "opacity-0"
                                    )}>
                                        <ChevronRight className="h-6 w-6 text-white drop-shadow-lg" />
                                    </div>
                                </div>



                                {/* Page Indicator Dots */}
                                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5">
                                    {Array.from({ length: totalPages }).map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={(e) => { e.stopPropagation(); goToPage(i); }}
                                            className={cn(
                                                "rounded-full transition-all duration-300",
                                                currentPage === i
                                                    ? "w-6 h-2 bg-white"
                                                    : "w-2 h-2 bg-white/40 hover:bg-white/60"
                                            )}
                                        />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>

                    {/* ===== Mobile Grid Fallback ===== */}
                    <div className="grid grid-cols-2 gap-4 md:hidden">
                        {filteredCharacters.map((character) => (
                            <CharacterCard
                                key={character.id}
                                character={character}
                                novelId={novelId}
                            />
                        ))}
                    </div>
                </>
            )}

            {/* Edit Sheet */}
            {selectedCharForAction && (
                <CharacterSheet
                    character={selectedCharForAction}
                    novelId={novelId}
                    open={isSheetOpen}
                    onOpenChange={setIsSheetOpen}
                    onSaved={() => router.refresh()}
                />
            )}

            {/* Delete Confirmation Dialog */}
            <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>ลบตัวละคร</AlertDialogTitle>
                        <AlertDialogDescription>
                            ลบ &quot;{selectedCharForAction?.name}&quot;? ลบแล้วกู้คืนไม่ได้
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={isDeleting}>ยกเลิก</AlertDialogCancel>
                        <Button
                            variant="destructive"
                            onClick={handleDelete}
                            disabled={isDeleting}
                        >
                            {isDeleting ? "กำลังลบ…" : "ลบ"}
                        </Button>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}
