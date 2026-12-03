"use client";

import Link from "next/link";

import { useState, useRef, useEffect, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Plus, MoreHorizontal, Pencil, Trash2, Copy,
    Layers, ChevronDown, ChevronRight as ChevronRightIcon, MapPin,
    FolderPlus, Clock, X, BookOpen, Download, Search, FilterX, Sparkles,
    Star, SlidersHorizontal, Users, Package
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { LoreInspectorPanel } from "./lore-inspector-panel";
import { deleteLoreEntry } from "@/server/lore";
import { toast } from "sonner";
import { LoreDialog } from "./lore-dialog";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { LoreGroupDialog } from "./lore-group-dialog";
import { LoreDetailDialog } from "./lore-detail-dialog";
import { getVault, type VaultNoteView } from "@/server/idea-vault";

interface LoreEntry {
    id: string;
    title: string;
    content?: string | null;
    type?: string | null;
    eraId?: string | null;
    scope?: string | null;
    locationId?: string | null;
    parentLoreId?: string | null;
    groupId?: string | null;
    icon?: string | null;
    color?: string | null;
    importance?: number | null;
    orderIndex?: number | null;
    location?: { name: string } | null;
    era?: { id: string; name: string; color: string; icon?: string } | null;
    parentLore?: LoreEntry | null;
    childLores?: LoreEntry[];
    group?: { id: string; name: string; color: string; icon?: string } | null;
    relatedCharacterIds?: any | null;
    relatedLocationIds?: any | null;
    relatedItemIds?: any | null;
}

interface LoreGroup {
    id: string;
    name: string;
    description?: string | null;
    color?: string | null;
    icon?: string | null;
    loreEntries?: LoreEntry[];
}

interface Era {
    id: string;
    name: string;
    description?: string | null;
    color?: string | null;
    icon?: string | null;
    orderIndex?: number | null;
    loreEntries?: LoreEntry[];
}

interface LoreTimelineProps {
    entries: LoreEntry[];
    groups?: LoreGroup[];
    eras?: Era[];
    novelId: string;
    onRefresh?: () => void;
    characters?: { id: string; name: string }[];
    locations?: { id: string; name: string }[];
    items?: { id: string; name: string }[];
}

const TYPE_ICONS: Record<string, string> = {
    event: "⚡",
    legend: "📜",
    prophecy: "🔮",
    mythology: "🐉",
    history: "📚",
};

const TYPE_COLORS: Record<string, string> = {
    event: "#f59e0b",
    legend: "#8b5cf6",
    prophecy: "#ec4899",
    mythology: "#10b981",
    history: "#3b82f6",
};

// Type labels for Thai display
const TYPE_LABELS: Record<string, string> = {
    event: "เหตุการณ์",
    legend: "ตำนาน",
    prophecy: "คำทำนาย",
    mythology: "เทพนิยาย",
    history: "ประวัติศาสตร์",
};

function stripHtml(html: string | null | undefined): string {
    if (!html) return "";
    let text = html.replace(/<[^>]*>/g, "");
    // Decode common entities
    text = text
        .replace(/&nbsp;/g, " ")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'");
    return text.trim();
}

export function LoreTimeline({
    entries,
    groups = [],
    eras = [],
    novelId,
    onRefresh,
    characters = [],
    locations = [],
    items = []
}: LoreTimelineProps) {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [groupDialogOpen, setGroupDialogOpen] = useState(false);
    const [editEntry, setEditEntry] = useState<LoreEntry | null>(null);
    const [editGroup, setEditGroup] = useState<LoreGroup | null>(null);
    const [defaultParentLoreId, setDefaultParentLoreId] = useState<string | null>(null);
    const [defaultGroupId, setDefaultGroupId] = useState<string | null>(null);
    const [viewMode, setViewMode] = useState<"hierarchy" | "groups">("hierarchy");
    const [detailDialogOpen, setDetailDialogOpen] = useState(false);
    const [selectedLoreForDetail, setSelectedLoreForDetail] = useState<LoreEntry | null>(null);
    const [deleteConfirmEntry, setDeleteConfirmEntry] = useState<LoreEntry | null>(null);
    const [inspectEntry, setInspectEntry] = useState<LoreEntry | null>(null);
    // LOD — แสดงเฉพาะ node สำคัญ (importance >= 7 จากสเกล 1-10)
    const [majorOnly, setMajorOnly] = useState(false);
    const MAJOR_THRESHOLD = 7;
    // คลิกการ์ด → เปิด inspector panel ด้านข้าง (แทน modal เดิม)
    const handleViewDetail = (entry: LoreEntry) => {
        setInspectEntry(entry);
    };
    // "เปิดเต็ม" จาก inspector → detail dialog เดิม (connections/AI)
    const handleOpenFullDetail = (entry: LoreEntry) => {
        setSelectedLoreForDetail(entry);
        setDetailDialogOpen(true);
    };
    const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());
    // โน้ตในคลังไอเดียที่ใช้เป็นแท็กของ lore (ลิงก์ about → lore)
    const [ideas, setIdeas] = useState<VaultNoteView[]>([]);

    const fetchIdeas = async () => {
        const res = await getVault(novelId);
        if (res.success) setIdeas(res.data);
    };

    useEffect(() => {
        fetchIdeas();
    }, [novelId, entries]);

    // Search and Filter states
    const [searchQuery, setSearchQuery] = useState("");
    const [filterEra, setFilterEra] = useState<string>("all");
    const [filterType, setFilterType] = useState<string>("all");
    const [filterImportance, setFilterImportance] = useState<string>("all");

    // Check if any filter is active
    const hasActiveFilters = searchQuery || filterEra !== "all" || filterType !== "all" || filterImportance !== "all";

    // Clear all filters
    const clearFilters = () => {
        setSearchQuery("");
        setFilterEra("all");
        setFilterType("all");
        setFilterImportance("all");
    };

    // Filter entries based on search and filters
    const filteredEntries = useMemo(() => {
        return entries.filter(entry => {
            // Search by title or content
            if (searchQuery) {
                const query = searchQuery.toLowerCase();
                const matchTitle = entry.title.toLowerCase().includes(query);
                const matchContent = entry.content?.toLowerCase().includes(query);
                if (!matchTitle && !matchContent) return false;
            }
            // Filter by Era
            if (filterEra !== "all" && entry.eraId !== filterEra) {
                return false;
            }
            // Filter by Type
            if (filterType !== "all" && entry.type !== filterType) {
                return false;
            }
            // Filter by Importance
            if (filterImportance !== "all") {
                const importance = entry.importance || 0;
                if (filterImportance === "high" && importance < 7) return false;
                if (filterImportance === "medium" && (importance < 4 || importance > 6)) return false;
                if (filterImportance === "low" && importance > 3) return false;
            }
            return true;
        });
    }, [entries, searchQuery, filterEra, filterType, filterImportance]);

    // LOD filter — ตัด node รองออกเมื่อเปิด "สำคัญเท่านั้น"
    const passesLOD = (e: LoreEntry) => !majorOnly || (e.importance ?? 0) >= MAJOR_THRESHOLD;
    const lodEntries = filteredEntries.filter(passesLOD);
    const hiddenByLOD = majorOnly ? filteredEntries.filter(e => !e.parentLoreId && (e.importance ?? 0) < MAJOR_THRESHOLD).length : 0;

    const rootEntries = lodEntries.filter(e => !e.parentLoreId);
    const ungroupedEntries = lodEntries.filter(e => !e.groupId && !e.parentLoreId);

    const handleEdit = (entry: LoreEntry) => {
        setEditEntry(entry);
        setDefaultParentLoreId(null);
        setDefaultGroupId(null);
        setDialogOpen(true);
    };

    const handleAddSubLore = (parentId: string) => {
        setEditEntry(null);
        setDefaultParentLoreId(parentId);
        setDefaultGroupId(null);
        setDialogOpen(true);
    };

    const handleAddToGroup = (groupId: string) => {
        setEditEntry(null);
        setDefaultParentLoreId(null);
        setDefaultGroupId(groupId);
        setDialogOpen(true);
    };

    const handleEditGroup = (group: LoreGroup) => {
        setEditGroup(group);
        setGroupDialogOpen(true);
    };

    const handleDelete = async (entry: LoreEntry) => {
        const result = await deleteLoreEntry(entry.id);
        if (result.success) {
            toast.success("ลบตำนานสำเร็จ");
            onRefresh?.();
        } else {
            toast.error(result.error || "ไม่สามารถลบได้");
        }
    };

    const getFormattedLoreText = (entry: LoreEntry, depth: number = 0): string => {
        const indent = "  ".repeat(depth);
        const prefix = depth > 0 ? `${indent}• ` : "";
        let text = `${prefix}${entry.title}`;
        if (entry.content) {
            const cleanContent = stripHtml(entry.content);
            if (depth === 0) {
                text += `\n\n${cleanContent}`;
            } else {
                const indentedContent = cleanContent
                    .split("\n")
                    .map(line => `${indent}  ${line}`)
                    .join("\n");
                text += `\n${indentedContent}`;
            }
        }
        
        const children = entries.filter(e => e.parentLoreId === entry.id);
        if (children.length > 0) {
            const childrenText = children
                .map(child => getFormattedLoreText(child, depth + 1))
                .join("\n\n");
            text += `\n\n${childrenText}`;
        }
        
        return text;
    };

    const handleCopy = (entry: LoreEntry) => {
        const textToCopy = getFormattedLoreText(entry);
        navigator.clipboard.writeText(textToCopy.trim())
            .then(() => {
                toast.success("คัดลอกตำนานไปยังคลิปบอร์ดแล้ว");
            })
            .catch(() => {
                toast.error("ไม่สามารถคัดลอกได้");
            });
    };

    const handleDialogClose = (open: boolean) => {
        setDialogOpen(open);
        if (!open) {
            setEditEntry(null);
            setDefaultParentLoreId(null);
            setDefaultGroupId(null);
        }
    };

    const handleGroupDialogClose = (open: boolean) => {
        setGroupDialogOpen(open);
        if (!open) setEditGroup(null);
    };

    const handleExportLore = () => {
        const exportData = {
            exportedAt: new Date().toISOString(),
            novelId,
            totalEntries: entries.length,
            totalGroups: groups.length,
            totalEras: eras.length,
            loreEntries: entries.map(e => ({
                id: e.id,
                title: e.title,
                content: e.content,
                type: e.type,
                icon: e.icon,
                color: e.color,
                importance: e.importance,
                scope: e.scope,
                era: e.era?.name || null,
                location: e.location?.name || null,
                group: e.group?.name || null,
                parentLoreId: e.parentLoreId,
            })),
            groups: groups.map(g => ({
                id: g.id,
                name: g.name,
                description: g.description,
                color: g.color,
                icon: g.icon,
            })),
            eras: eras.map(e => ({
                id: e.id,
                name: e.name,
                description: e.description,
                color: e.color,
                icon: e.icon,
                orderIndex: e.orderIndex,
            })),
        };

        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `lore-export-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        toast.success('Export สำเร็จ!');
    };

    const toggleGroup = (groupId: string) => {
        const newExpanded = new Set(expandedGroups);
        if (newExpanded.has(groupId)) {
            newExpanded.delete(groupId);
        } else {
            newExpanded.add(groupId);
        }
        setExpandedGroups(newExpanded);
    };

    const getChildLores = (parentId: string) => {
        return entries.filter(e => e.parentLoreId === parentId);
    };

    const getRelatedEntities = (entry: LoreEntry) => {
        const entryChars = (entry.relatedCharacterIds as string[]) || [];
        const entryLocs = (entry.relatedLocationIds as string[]) || [];
        const entryItems = (entry.relatedItemIds as string[]) || [];

        const matchedChars = characters.filter(c => entryChars.includes(c.id));
        const matchedLocs = locations.filter(l => entryLocs.includes(l.id));
        const matchedItems = items.filter(i => entryItems.includes(i.id));
        
        const matchedIdeas = ideas.filter(i =>
            i.links.some(l => l.relation === "about" && l.targetType === "lore" && l.targetId === entry.id)
        );

        return {
            characters: matchedChars,
            locations: matchedLocs,
            items: matchedItems,
            ideas: matchedIdeas
        };
    };

    const renderLoreCard = (entry: LoreEntry) => {
        const children = getChildLores(entry.id);
        const hasChildren = children.length > 0;
        const entryColor = entry.color || TYPE_COLORS[entry.type || "event"] || "#8b5cf6";
        const major = (entry.importance ?? 0) >= MAJOR_THRESHOLD;
        const typeLabel = entry.type ? (TYPE_LABELS[entry.type] || entry.type) : null;

        return (
            <div key={entry.id} className="space-y-2">
                <div
                    className="group relative chamfered-sm border bg-white hover:bg-[#FAF7EF] transition-colors cursor-pointer px-4 py-3"
                    style={{ borderColor: "#E7E0D0", borderTopColor: entryColor, borderTopWidth: 2 }}
                    onClick={() => handleViewDetail(entry)}
                >
                    <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-3 flex-1 min-w-0">
                            {/* notch — ทึบ=สำคัญ กลวง=รอง */}
                            <span
                                className="shrink-0 mt-1.5"
                                style={{
                                    width: 9, height: 9, transform: "rotate(45deg)",
                                    background: major ? "var(--forge-amber)" : "transparent",
                                    border: major ? "none" : `1.5px solid ${entryColor}`,
                                    boxShadow: major ? "0 0 5px var(--forge-amber)" : "none",
                                }}
                            />
                            <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5">
                                    <h4 className="text-[15px] text-zinc-800 leading-snug truncate" style={{ fontFamily: "var(--font-serif)" }}>{entry.title}</h4>
                                    {entry.icon && <span className="text-[11px] opacity-50 leading-none shrink-0">{entry.icon}</span>}
                                    {major && <Star className="h-3 w-3 shrink-0 fill-amber-400 text-amber-400" />}
                                </div>
                                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-1">
                                    {typeLabel && <span className="text-[9px] uppercase tracking-[0.14em]" style={{ color: entryColor }}>{typeLabel}</span>}
                                    {entry.era && <span className="text-[9px] uppercase tracking-[0.12em] text-muted-foreground inline-flex items-center gap-0.5"><Clock className="h-2.5 w-2.5" />{entry.era.name}</span>}
                                    {entry.scope === "location" && entry.location && (
                                        <span className="text-[9px] text-muted-foreground inline-flex items-center gap-0.5"><MapPin className="h-2.5 w-2.5" />{entry.location.name}</span>
                                    )}
                                    {hasChildren && <span className="text-[9px] uppercase tracking-[0.12em]" style={{ color: entryColor }}>+{children.length} sub</span>}
                                </div>
                                {entry.content && <p className="text-[13px] text-muted-foreground line-clamp-2 mt-2 leading-relaxed">{stripHtml(entry.content)}</p>}

                                {/* Entity Tags */}
                                {(() => {
                                    const { characters: relChars, locations: relLocs, items: relItems, ideas: relIdeas } = getRelatedEntities(entry);
                                    const hasTags = relChars.length > 0 || relLocs.length > 0 || relItems.length > 0 || relIdeas.length > 0;
                                    if (!hasTags) return null;
                                    const tag = (key: string, label: string, Icon: typeof MapPin, cls: string) => (
                                        <span key={key} className={`text-[10px] px-2 py-0.5 rounded-full border inline-flex items-center gap-1 ${cls}`}>
                                            <Icon className="h-2.5 w-2.5" />{label}
                                        </span>
                                    );
                                    return (
                                        <div className="flex flex-wrap gap-1.5 mt-2.5">
                                            {relChars.map(c => tag(c.id, c.name, Users, "border-blue-200/60 text-blue-700 bg-blue-50/50"))}
                                            {relLocs.map(l => tag(l.id, l.name, MapPin, "border-emerald-200/60 text-emerald-700 bg-emerald-50/50"))}
                                            {relItems.map(item => tag(item.id, item.name, Package, "border-amber-200/60 text-amber-700 bg-amber-50/50"))}
                                            {relIdeas.map(idea => tag(idea.id, idea.text, Sparkles, "border-purple-200/60 text-purple-700 bg-purple-50/50"))}
                                        </div>
                                    );
                                })()}
                            </div>
                        </div>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => e.stopPropagation()}><MoreHorizontal className="h-4 w-4" /></Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={(e) => { e.stopPropagation(); handleEdit(entry); }}><Pencil className="h-4 w-4 mr-2" /> แก้ไข</DropdownMenuItem>
                                <DropdownMenuItem onClick={(e) => { e.stopPropagation(); handleCopy(entry); }}><Copy className="h-4 w-4 mr-2" /> คัดลอก</DropdownMenuItem>
                                <DropdownMenuItem onClick={(e) => { e.stopPropagation(); handleAddSubLore(entry.id); }}><Plus className="h-4 w-4 mr-2" /> เพิ่ม Sub-lore</DropdownMenuItem>
                                <DropdownMenuItem asChild onClick={(e) => e.stopPropagation()}>
                                    <Link href={`/dashboard/project/${novelId}/timeline?focus=${encodeURIComponent(`lore:${entry.id}`)}`}><Clock className="h-4 w-4 mr-2" /> ดู/ตั้งเวลาบนเส้นเวลา</Link>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={(e) => { e.stopPropagation(); setDeleteConfirmEntry(entry); }} className="text-red-600"><Trash2 className="h-4 w-4 mr-2" /> ลบ</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold">ประวัติศาสตร์และตำนาน</h3>
                <Link href={`/dashboard/project/${novelId}/timeline`} className="text-xs font-medium text-[var(--forge-gold)] underline-offset-2 hover:underline">
                    ดูบนเส้นเวลา →
                </Link>
                <div className="flex border rounded-lg overflow-hidden">
                    <Button variant={viewMode === "hierarchy" ? "secondary" : "ghost"} size="sm" onClick={() => setViewMode("hierarchy")}>Hierarchy</Button>
                    <Button variant={viewMode === "groups" ? "secondary" : "ghost"} size="sm" onClick={() => setViewMode("groups")}>Groups</Button>
                </div>

                {/* LOD toggle — แสดงเฉพาะ node สำคัญ */}
                <label className="flex items-center gap-2 cursor-pointer select-none rounded-lg border bg-card px-3 py-1.5 ml-auto">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="text-xs font-medium">สำคัญเท่านั้น</span>
                    <Switch checked={majorOnly} onCheckedChange={setMajorOnly} />
                    {majorOnly && hiddenByLOD > 0 && (
                        <span className="text-[10px] text-muted-foreground tabular-nums">ซ่อน {hiddenByLOD}</span>
                    )}
                </label>
            </div>

            {/* Search & Filter Bar */}
            <div className="flex flex-wrap items-center gap-3 p-3 bg-slate-50 rounded-lg border">
                {/* Search Input */}
                <div className="relative flex-1 min-w-[200px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="ค้นหา Lore..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9 h-9 bg-white"
                    />
                    {searchQuery && (
                        <Button
                            variant="ghost"
                            size="icon"
                            className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
                            onClick={() => setSearchQuery("")}
                        >
                            <X className="h-3 w-3" />
                        </Button>
                    )}
                </div>

                {/* Era Filter */}
                <Select value={filterEra} onValueChange={setFilterEra}>
                    <SelectTrigger className="w-[140px] h-9 bg-white">
                        <Clock className="h-3.5 w-3.5 mr-1.5 text-muted-foreground" />
                        <SelectValue placeholder="ยุคสมัย" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">ทุกยุค</SelectItem>
                        {eras.map((era) => (
                            <SelectItem key={era.id} value={era.id}>
                                <span className="flex items-center gap-1.5">
                                    <span>{era.icon || "📅"}</span>
                                    <span>{era.name}</span>
                                </span>
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                {/* Type Filter */}
                <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger className="w-[140px] h-9 bg-white">
                        <Layers className="h-3.5 w-3.5 mr-1.5 text-muted-foreground" />
                        <SelectValue placeholder="ประเภท" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">ทุกประเภท</SelectItem>
                        {Object.entries(TYPE_LABELS).map(([key, label]) => (
                            <SelectItem key={key} value={key}>
                                <span className="flex items-center gap-1.5">
                                    <span>{TYPE_ICONS[key]}</span>
                                    <span>{label}</span>
                                </span>
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                {/* Importance Filter */}
                <Select value={filterImportance} onValueChange={setFilterImportance}>
                    <SelectTrigger className="w-[140px] h-9 bg-white">
                        <Sparkles className="h-3.5 w-3.5 mr-1.5 text-muted-foreground" />
                        <SelectValue placeholder="ความสำคัญ" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">ทั้งหมด</SelectItem>
                        <SelectItem value="high">
                            <span className="flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-red-500" />
                                <span>สูง (7-10)</span>
                            </span>
                        </SelectItem>
                        <SelectItem value="medium">
                            <span className="flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-yellow-500" />
                                <span>กลาง (4-6)</span>
                            </span>
                        </SelectItem>
                        <SelectItem value="low">
                            <span className="flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-green-500" />
                                <span>ต่ำ (1-3)</span>
                            </span>
                        </SelectItem>
                    </SelectContent>
                </Select>

                {/* Clear Filters Button */}
                {hasActiveFilters && (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={clearFilters}
                        className="h-9 text-muted-foreground hover:text-foreground"
                    >
                        <FilterX className="h-4 w-4 mr-1.5" />
                        ล้าง
                    </Button>
                )}

                {/* Results count */}
                {hasActiveFilters && (
                    <Badge variant="secondary" className="ml-auto">
                        พบ {filteredEntries.length} รายการ
                    </Badge>
                )}
            </div>

            {/* Content */}
            {entries.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground border rounded-lg border-dashed">
                    <p className="text-lg mb-2">ยังไม่มี Lore</p>
                    <p className="text-sm">เพิ่มตำนาน เหตุการณ์สำคัญ หรือประวัติศาสตร์ของโลก</p>
                </div>
            ) : filteredEntries.length === 0 && hasActiveFilters ? (
                <div className="text-center py-12 text-muted-foreground border rounded-lg border-dashed bg-slate-50/50">
                    <Search className="h-12 w-12 mx-auto mb-3 text-slate-300" />
                    <p className="text-lg mb-2">ไม่พบ Lore ที่ตรงกับการค้นหา</p>
                    <p className="text-sm mb-4">ลองเปลี่ยนคำค้นหาหรือตัวกรอง</p>
                    <Button variant="outline" size="sm" onClick={clearFilters}>
                        <FilterX className="h-4 w-4 mr-1.5" />
                        ล้างตัวกรองทั้งหมด
                    </Button>
                </div>
            ) : viewMode === "hierarchy" ? (
                <div className="space-y-3">{rootEntries.map(entry => renderLoreCard(entry))}</div>
            ) : viewMode === "groups" ? (
                <div className="space-y-4">
                    {groups.map(group => {
                        const groupLores = entries.filter(e => e.groupId === group.id && !e.parentLoreId);
                        return (
                            <Card key={group.id}>
                                <Collapsible open={expandedGroups.has(group.id)} onOpenChange={() => toggleGroup(group.id)}>
                                    <CardHeader className="py-3">
                                        <div className="flex items-center justify-between">
                                            <CollapsibleTrigger asChild>
                                                <Button variant="ghost" className="p-0 h-auto hover:bg-transparent gap-2">
                                                    {expandedGroups.has(group.id) ? <ChevronDown className="h-4 w-4" /> : <ChevronRightIcon className="h-4 w-4" />}
                                                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: group.color || "#6366f1" }} />
                                                    <span className="text-lg">{group.icon || "📁"}</span>
                                                    <CardTitle className="text-base">{group.name}</CardTitle>
                                                    <Badge variant="secondary">{groupLores.length}</Badge>
                                                </Button>
                                            </CollapsibleTrigger>
                                            <div className="flex gap-1">
                                                <Button variant="ghost" size="sm" onClick={() => handleAddToGroup(group.id)}><Plus className="h-4 w-4" /></Button>
                                                <Button variant="ghost" size="sm" onClick={() => handleEditGroup(group)}><Pencil className="h-4 w-4" /></Button>
                                            </div>
                                        </div>
                                        {group.description && <p className="text-sm text-muted-foreground pl-6">{group.description}</p>}
                                    </CardHeader>
                                    <CollapsibleContent>
                                        <CardContent className="pt-0 space-y-2">
                                            {groupLores.length === 0 ? (
                                                <p className="text-sm text-muted-foreground text-center py-4">ยังไม่มี Lore ในกลุ่มนี้</p>
                                            ) : (
                                                groupLores.map(entry => renderLoreCard(entry))
                                            )}
                                        </CardContent>
                                    </CollapsibleContent>
                                </Collapsible>
                            </Card>
                        );
                    })}
                    {ungroupedEntries.length > 0 && (
                        <Card>
                            <CardHeader className="py-3">
                                <div className="flex items-center gap-2">
                                    <Layers className="h-4 w-4 text-muted-foreground" />
                                    <CardTitle className="text-base">ไม่มีกลุ่ม</CardTitle>
                                    <Badge variant="secondary">{ungroupedEntries.length}</Badge>
                                </div>
                            </CardHeader>
                            <CardContent className="pt-0 space-y-2">{ungroupedEntries.map(entry => renderLoreCard(entry))}</CardContent>
                        </Card>
                    )}
                </div>
            ) : null}

            {/* Dialogs */}
            {dialogOpen && (
                <LoreDialog open={dialogOpen} onOpenChange={handleDialogClose} novelId={novelId} editEntry={editEntry} defaultParentLoreId={defaultParentLoreId} defaultGroupId={defaultGroupId} onSuccess={onRefresh} />
            )}
            <AlertDialog open={deleteConfirmEntry !== null} onOpenChange={(open) => { if (!open) setDeleteConfirmEntry(null); }}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>ยืนยันการลบตำนาน</AlertDialogTitle>
                        <AlertDialogDescription>
                            คุณแน่ใจหรือไม่ว่าต้องการลบตำนาน &ldquo;{deleteConfirmEntry?.title}&rdquo;? การดำเนินการนี้ไม่สามารถย้อนกลับได้ และหัวข้อย่อยทั้งหมดที่อ้างอิงถึงจะถูกลบหรือตัดความสัมพันธ์ไป
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel onClick={() => setDeleteConfirmEntry(null)}>ยกเลิก</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={async () => {
                                if (deleteConfirmEntry) {
                                    await handleDelete(deleteConfirmEntry);
                                    setDeleteConfirmEntry(null);
                                }
                            }}
                            className="bg-red-600 hover:bg-red-700 text-white"
                        >
                            ยืนยันการลบ
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
            <LoreGroupDialog open={groupDialogOpen} onOpenChange={handleGroupDialogClose} novelId={novelId} editGroup={editGroup} onSuccess={onRefresh} />

            {/* Inspector panel (master-detail, non-modal) */}
            <LoreInspectorPanel
                entry={inspectEntry}
                children={inspectEntry ? getChildLores(inspectEntry.id) : []}
                onClose={() => setInspectEntry(null)}
                onEdit={(e) => { setInspectEntry(null); handleEdit(e); }}
                onOpenFull={(e) => { setInspectEntry(null); handleOpenFullDetail(e); }}
                onInspectChild={(child) => setInspectEntry(child)}
            />

            {detailDialogOpen && (
                <LoreDetailDialog
                    open={detailDialogOpen}
                    onOpenChange={setDetailDialogOpen}
                    entry={selectedLoreForDetail}
                    novelId={novelId}
                    characters={characters}
                    locations={locations}
                    items={items}
                    ideas={ideas}
                    onEdit={() => {
                        if (selectedLoreForDetail) {
                            handleEdit(selectedLoreForDetail);
                        }
                    }}
                    onSuccess={() => {
                        fetchIdeas();
                        onRefresh?.();
                    }}
                />
            )}

            {/* Floating Action Button */}
            <FloatingLoreFab
                onCreateLore={() => setDialogOpen(true)}
                onCreateGroup={() => setGroupDialogOpen(true)}
                onExport={handleExportLore}
            />
        </div>
    );
}

// Floating Action Button Component
function FloatingLoreFab({ onCreateLore, onCreateGroup, onExport }: { onCreateLore: () => void; onCreateGroup: () => void; onExport: () => void }) {
    const [open, setOpen] = useState(false);
    const boxRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            if (!boxRef.current) return;
            if (!boxRef.current.contains(e.target as Node)) setOpen(false);
        };
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        document.addEventListener("mousedown", onClick);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("mousedown", onClick);
            document.removeEventListener("keydown", onKey);
        };
    }, []);

    const menuItems = [
        { label: "สร้าง Lore ใหม่", action: onCreateLore, Icon: BookOpen, color: "text-blue-600" },
        { label: "สร้างกลุ่ม", action: onCreateGroup, Icon: FolderPlus, color: "text-purple-600" },
        { label: "Export JSON", action: onExport, Icon: Download, color: "text-emerald-600" },
    ];

    return (
        <div
            ref={boxRef}
            className="fixed right-4 bottom-6 z-50 select-none"
            aria-live="polite"
        >
            {/* เมนูที่แตกออกมา */}
            <div
                className={`absolute bottom-16 right-0 mb-2 origin-bottom-right transition-all duration-300 ease-out
                ${open
                        ? "opacity-100 scale-100 translate-y-0"
                        : "opacity-0 scale-95 pointer-events-none translate-y-3"
                    }`}
            >
                <div className="bg-background rounded-xl shadow-2xl border backdrop-blur-sm overflow-hidden">
                    <div className="p-2">
                        <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            ตัวเลือก
                        </div>
                        <ul className="space-y-1">
                            {menuItems.map((item, idx) => (
                                <li key={idx}>
                                    <button
                                        onClick={() => {
                                            setOpen(false);
                                            item.action();
                                        }}
                                        className="group flex items-center gap-3 px-4 py-3 rounded-lg w-full
                                                   text-sm font-medium text-foreground
                                                   hover:bg-muted
                                                   active:bg-muted active:scale-[0.98]
                                                   transition-all duration-200 ease-out"
                                    >
                                        <span
                                            className={`flex-shrink-0 w-8 h-8 rounded-lg bg-muted 
                                                       flex items-center justify-center
                                                       group-hover:bg-primary group-hover:text-primary-foreground
                                                       transition-all duration-200 ${item.color}`}
                                        >
                                            <item.Icon className="w-4 h-4" />
                                        </span>
                                        <span className="text-left whitespace-nowrap">{item.label}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* ลูกศรชี้ */}
                    <div className="absolute -bottom-1 right-4 w-3 h-3 bg-background border-r border-b 
                                    border-border transform rotate-45 shadow-sm">
                    </div>
                </div>
            </div>

            {/* ปุ่มหลักแบบสี่เหลี่ยม */}
            <button
                type="button"
                aria-expanded={open}
                aria-label="เมนูสร้าง Lore"
                onClick={() => setOpen((v) => !v)}
                className={`relative w-14 h-14 rounded-xl shadow-xl border-2
                flex items-center justify-center
                transition-all duration-300 ease-out active:scale-90 hover:scale-105
                ${open
                        ? "bg-primary border-primary text-primary-foreground shadow-primary/30"
                        : "bg-primary border-primary text-primary-foreground shadow-primary/20 hover:shadow-primary/40"
                    }`}
            >
                {/* Hamburger → X Animation */}
                <div className="relative w-5 h-5 flex flex-col justify-center items-center">
                    <span
                        className={`absolute h-0.5 w-5 bg-current rounded-full transition-all duration-300 ease-out
                            ${open ? "rotate-45 translate-y-0" : "-translate-y-1.5"}`}
                    />
                    <span
                        className={`absolute h-0.5 w-5 bg-current rounded-full transition-all duration-300 ease-out
                            ${open ? "opacity-0 scale-0" : "opacity-100 scale-100"}`}
                    />
                    <span
                        className={`absolute h-0.5 w-5 bg-current rounded-full transition-all duration-300 ease-out
                            ${open ? "-rotate-45 translate-y-0" : "translate-y-1.5"}`}
                    />
                </div>

                {/* Ripple effect */}
                {open && (
                    <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-20" />
                )}
            </button>
        </div>
    );
}
