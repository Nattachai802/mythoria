"use client"

import { useState, useEffect } from "react"
import { Map as MapIcon, ChevronDown, ChevronUp, Clock, AlertCircle, Calendar, Lightbulb } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { getTimeLineEvents } from "@/server/timeline"
import { getIdeasByNovelId } from "@/server/idea"
import { getSceneElementDetails } from "@/server/scene-element-details"
import { TimelineEvent, Idea, SceneElementDetails } from "@/db/schema"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { User, MapPin, Target, Eye, Orbit, Scale, DoorOpen } from "lucide-react"
import { getNote, updateNote, getNotes } from "@/server/note"
import { toast } from "sonner"
import { getWorldSystemsByNovelId } from "@/server/world-systems"
import type { WorldSystem } from "@/db/schema"

interface NotePlotPanelProps {
    noteId: string
    novelId: string
    linkedChapterId?: string | null
}

// ─── Timeline Event helpers ────────────────────────────────────────────────

const EVENT_TYPE_LABELS: Record<string, string> = {
    scene: "ฉาก",
    action: "แอ็คชัน",
    dialogue: "บทสนทนา",
    flashback: "แฟลชแบ็ก",
    revelation: "เปิดเผย",
    emotional: "อารมณ์",
    transition: "เชื่อมต่อ",
}

const EVENT_TYPE_COLORS: Record<string, string> = {
    scene: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    action: "bg-red-500/10 text-red-600 border-red-500/20",
    dialogue: "bg-green-500/10 text-green-600 border-green-500/20",
    flashback: "bg-purple-500/10 text-purple-600 border-purple-500/20",
    revelation: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
    emotional: "bg-pink-500/10 text-pink-600 border-pink-500/20",
    transition: "bg-gray-500/10 text-gray-600 border-gray-500/20",
}

// ─── Component ─────────────────────────────────────────────────────────────

export function NotePlotPanel({ noteId, novelId, linkedChapterId }: NotePlotPanelProps) {
    const [isExpanded, setIsExpanded] = useState(true)
    const [loading, setLoading] = useState(true)

    // events for this chapter
    const [events, setEvents] = useState<TimelineEvent[]>([])
    // ideaId → Idea lookup map (all ideas in novel)
    const [ideaMap, setIdeaMap] = useState<Map<string, Idea>>(new Map())
    // eventId → idea IDs linked via sceneElementDetails
    const [eventIdeaMap, setEventIdeaMap] = useState<Map<string, string[]>>(new Map())
    // eventId → full SceneElementDetails array for ALL elements
    const [eventAllDetailsMap, setEventAllDetailsMap] = useState<Map<string, SceneElementDetails[]>>(new Map())

    const [expandedEventId, setExpandedEventId] = useState<string | null>(null)
    const [selectedIdeaSummary, setSelectedIdeaSummary] = useState<{ idea: Idea, event: TimelineEvent } | null>(null)

    // Active plots for this note
    const [activePlotIds, setActivePlotIds] = useState<string[]>([])
    const [isUpdatingActive, setIsUpdatingActive] = useState(false)

    // Plot usage map (plotId -> Note[])
    const [plotUsageMap, setPlotUsageMap] = useState<Record<string, { noteId: string, title: string, chapterTitle?: string }[]>>({})
    const [currentNoteInfo, setCurrentNoteInfo] = useState<{ noteId: string, title: string, chapterTitle?: string } | null>(null)
    const [cosmologySystems, setCosmologySystems] = useState<WorldSystem[]>([])

    useEffect(() => {
        async function loadAll() {
            setLoading(true)
            try {
                // โหลดระนาบมิติและกฎสัจธรรมของโลก
                getWorldSystemsByNovelId(novelId).then(res => {
                    if (res.success && res.data) {
                        setCosmologySystems(res.data.filter((s: any) => s.category === "cosmology"))
                    }
                }).catch(err => console.error("Error loading cosmology systems:", err))

                if (!linkedChapterId) return

                // 1. Load timeline events for this chapter & current note data & all notes
                const [eventsResult, noteResult, allNotesResult] = await Promise.all([
                    getTimeLineEvents(novelId),
                    getNote(noteId),
                    getNotes(novelId)
                ])

                let chapterEvents: TimelineEvent[] = []
                if (eventsResult.success && eventsResult.events) {
                    chapterEvents = eventsResult.events
                        .filter(e => e.relatedChapterId === linkedChapterId)
                        .sort((a, b) => a.orderIndex - b.orderIndex)
                    setEvents(chapterEvents)
                }

                if (noteResult.success && noteResult.note) {
                    setActivePlotIds((noteResult.note.activePlotIds as string[]) || [])
                }

                if (allNotesResult.success && allNotesResult.notes) {
                    const usage: Record<string, { noteId: string, title: string, chapterTitle?: string }[]> = {}
                    for (const n of allNotesResult.notes) {
                        const info = {
                            noteId: n.id,
                            title: n.title || "ไม่มีชื่อตอน",
                            chapterTitle: n.linkedChapter?.title || undefined
                        }
                        
                        if (n.id === noteId) {
                            setCurrentNoteInfo(info)
                        }

                        if (Array.isArray(n.activePlotIds)) {
                            for (const pid of n.activePlotIds) {
                                if (!usage[pid]) usage[pid] = []
                                usage[pid].push(info)
                            }
                        }
                    }
                    setPlotUsageMap(usage)
                }

                // 2. Load all ideas in novel → build lookup map
                const ideasResult = await getIdeasByNovelId(novelId)
                const newIdeaMap = new Map<string, Idea>()
                if (ideasResult.success && ideasResult.data) {
                    for (const idea of ideasResult.data) {
                        newIdeaMap.set(idea.id, idea)
                    }
                    setIdeaMap(newIdeaMap)
                }

                // 3. For each event, load sceneElementDetails → find idea_note elements
                if (chapterEvents.length > 0) {
                    const detailsResults = await Promise.all(
                        chapterEvents.map(e => getSceneElementDetails(e.id))
                    )
                    const newEventIdeaMap = new Map<string, string[]>()
                    const newEventAllDetailsMap = new Map<string, SceneElementDetails[]>()
                    
                    chapterEvents.forEach((event, i) => {
                        const result = detailsResults[i]
                        if (result.success && result.data) {
                            newEventAllDetailsMap.set(event.id, result.data)
                            const ideaDetails = result.data.filter(d => d.elementType === "idea_note")
                            if (ideaDetails.length > 0) {
                                const ideaIds = ideaDetails
                                    .map(d => d.elementId)
                                    // deduplicate
                                    .filter((id, idx, arr) => arr.indexOf(id) === idx)
                                newEventIdeaMap.set(event.id, ideaIds)
                            }
                        }
                    })
                    setEventIdeaMap(newEventIdeaMap)
                    setEventAllDetailsMap(newEventAllDetailsMap)
                }
            } catch (error) {
                console.error("Failed to load plot panel:", error)
            } finally {
                setLoading(false)
            }
        }

        loadAll()
    }, [novelId, linkedChapterId, noteId])

    const toggleActivePlot = async (e: React.MouseEvent, targetId: string) => {
        e.stopPropagation()
        if (isUpdatingActive) return
        
        setIsUpdatingActive(true)
        const isCurrentlyActive = activePlotIds.includes(targetId)
        const newActiveIds = isCurrentlyActive 
            ? activePlotIds.filter(id => id !== targetId)
            : [...activePlotIds, targetId]
            
        const prevUsageMap = plotUsageMap
        setActivePlotIds(newActiveIds)
        
        // Optimistic update for plot usage map
        setPlotUsageMap(prev => {
            const newMap = { ...prev }
            if (isCurrentlyActive) {
                // Remove
                if (newMap[targetId]) {
                    newMap[targetId] = newMap[targetId].filter(u => u.noteId !== noteId)
                }
            } else {
                // Add
                if (!newMap[targetId]) newMap[targetId] = []
                if (currentNoteInfo && !newMap[targetId].some(u => u.noteId === noteId)) {
                    newMap[targetId].push(currentNoteInfo)
                }
            }
            return newMap
        })
        
        try {
            // server action คืน { success: false } ไม่ throw — ต้องเช็คเอง
            const res = await updateNote(noteId, { activePlotIds: newActiveIds })
            if (!res.success) throw new Error(res.message)
        } catch (error) {
            console.error("Failed to update active plots:", error)
            setActivePlotIds(activePlotIds)
            setPlotUsageMap(prevUsageMap)
            toast.error("บันทึกพล็อตที่ใช้ในโน้ตนี้ไม่สำเร็จ")
        } finally {
            setIsUpdatingActive(false)
        }
    }

    if (loading) {
        return (
            <div className="border rounded-lg p-4 space-y-3">
                <Skeleton className="h-5 w-32" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                </div>
            </div>
        )
    }

    return (
        <div className="border rounded-lg bg-card">
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex items-center justify-between p-3 hover:bg-muted/50 transition-colors rounded-t-lg"
            >
                <div className="flex items-center gap-2">
                    <MapIcon className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium text-sm">พล็อตของบท</span>
                    <Badge variant="secondary" className="text-xs">{events.length}</Badge>
                </div>
                {isExpanded
                    ? <ChevronUp className="h-4 w-4 text-muted-foreground" />
                    : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
            </button>

            {isExpanded && (
                <div className="p-3 pt-0 border-t space-y-3 bg-muted/10">
                    {/* Cosmology / Realm Axioms Cue Card */}
                    {cosmologySystems.length > 0 && (
                        <div className="rounded-md border border-indigo-500/20 bg-indigo-500/5 p-2.5 text-xs space-y-2 mt-3">
                            <div className="flex items-center justify-between font-medium text-indigo-400">
                                <span className="flex items-center gap-1.5 font-semibold">
                                    <Orbit className="size-3.5" aria-hidden /> กฎของมิติ
                                </span>
                                <span className="text-[11px] text-muted-foreground">{cosmologySystems.length} กลไก</span>
                            </div>
                            {cosmologySystems.map((sys) => {
                                const entries = (sys.entries as Array<{ label?: string; note?: string; attrs?: Record<string, string> }>)?.filter(e => e && e.label) || []
                                return (
                                    <div key={sys.id} className="space-y-1.5">
                                        {entries.map((entry, idx) => (
                                            <div key={idx} className="bg-background/80 p-2 rounded border border-border/60 text-[11px] space-y-1">
                                                <div className="flex items-center justify-between font-semibold text-foreground">
                                                    <span>{entry.label}</span>
                                                    {entry.attrs?.["เวลาเทียบโลก"] && (
                                                        <span className="text-[11px] text-indigo-400 font-mono px-1 py-0.5 rounded bg-indigo-500/10">
                                                            <Clock className="inline size-3" aria-hidden /> {entry.attrs["เวลาเทียบโลก"]}
                                                        </span>
                                                    )}
                                                </div>
                                                {entry.attrs?.["กฎสัจธรรม/ผลข้างเคียง"] && (
                                                    <p className="text-muted-foreground leading-snug">
                                                        <Scale className="inline size-3" aria-hidden /> {entry.attrs["กฎสัจธรรม/ผลข้างเคียง"]}
                                                    </p>
                                                )}
                                                {entry.attrs?.["ทางเข้า/การข้ามมิติ"] && (
                                                    <p className="text-muted-foreground/70 text-[11px]">
                                                        <DoorOpen className="inline size-3" aria-hidden /> {entry.attrs["ทางเข้า/การข้ามมิติ"]}
                                                    </p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )
                            })}
                        </div>
                    )}
                    {!linkedChapterId ? (
                        <p className="text-xs flex items-center text-amber-500 mt-3 pt-2">
                            <AlertCircle className="h-3 w-3 mr-1" />
                            ผูกโน้ตนี้กับบทก่อน จึงจะเห็นพล็อต
                        </p>
                    ) : events.length === 0 ? (
                        <p className="text-xs text-muted-foreground mt-3 pt-2">
                            บทนี้ยังไม่มีเหตุการณ์ในพล็อต
                        </p>
                    ) : (
                        <div className="space-y-3 mt-3">
                            {events.map((event, index) => {
                                const isEventExpanded = expandedEventId === event.id
                                const typeKey = event.eventType ?? "scene"
                                const typeLabel = EVENT_TYPE_LABELS[typeKey] ?? typeKey
                                const typeColor = EVENT_TYPE_COLORS[typeKey] ?? EVENT_TYPE_COLORS.scene
                                // Ideas linked to this event
                                const linkedIdeaIds = eventIdeaMap.get(event.id) ?? []
                                const linkedIdeas = linkedIdeaIds
                                    .map(id => ideaMap.get(id))
                                    .filter((idea): idea is Idea => idea !== undefined)

                                return (
                                    <div key={event.id} className="relative pl-4">
                                        {/* Timeline line */}
                                        {index !== events.length - 1 && (
                                            <div className="absolute left-[7px] top-6 bottom-[-16px] w-[2px] bg-border" />
                                        )}
                                        {/* Timeline dot */}
                                        <div className={cn(
                                            "absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 bg-background flex items-center justify-center",
                                            event.isCompleted ? "border-green-500" : "border-primary"
                                        )}>
                                            <div className={cn(
                                                "w-1.5 h-1.5 rounded-full",
                                                event.isCompleted ? "bg-green-500" : "bg-primary"
                                            )} />
                                        </div>

                                        {/* Event Card */}
                                        <div
                                            onClick={() => setExpandedEventId(isEventExpanded ? null : event.id)}
                                            className="w-full text-left bg-background border rounded-md p-2 text-sm shadow-sm transition-colors cursor-pointer hover:bg-muted/30"
                                        >
                                            {/* Header row */}
                                            <div className="flex items-start justify-between gap-1.5">
                                                <div className="flex items-center gap-1.5 text-xs font-medium text-primary min-w-0">
                                                    <Clock className="w-3 h-3 shrink-0" />
                                                    <span className="truncate">{event.title}</span>
                                                </div>
                                                <div className="flex items-center gap-1 shrink-0">
                                                    {linkedIdeas.length > 0 && (
                                                        <span className="flex items-center gap-0.5 text-[11px] text-amber-500 mr-1">
                                                            <Lightbulb className="w-2.5 h-2.5" />
                                                            {linkedIdeas.length}
                                                        </span>
                                                    )}
                                                    <ChevronDown className={cn(
                                                        "w-3 h-3 text-muted-foreground transition-transform ml-0.5",
                                                        isEventExpanded && "rotate-180"
                                                    )} />
                                                </div>
                                            </div>

                                            {/* Badges */}
                                            <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                                                <span className={cn(
                                                    "inline-flex items-center rounded border px-1.5 py-0.5 text-[11px] font-medium leading-none",
                                                    typeColor
                                                )}>
                                                    {typeLabel}
                                                </span>
                                                {event.isCompleted && (
                                                    <span className="inline-flex items-center rounded border px-1.5 py-0.5 text-[11px] font-medium leading-none bg-green-500/10 text-green-600 border-green-500/20">
                                                        เสร็จแล้ว
                                                    </span>
                                                )}
                                                {event.eventDate && (
                                                    <span className="inline-flex items-center gap-0.5 text-[11px] text-muted-foreground">
                                                        <Calendar className="w-2.5 h-2.5" />
                                                        {event.eventDate}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Expanded section */}
                                            {isEventExpanded && (
                                                <div className="mt-2 pt-2 border-t border-border/60 space-y-2">
                                                    {/* Description */}
                                                    {event.description ? (
                                                        <p className="text-xs text-muted-foreground whitespace-pre-wrap leading-relaxed">
                                                            {event.description}
                                                        </p>
                                                    ) : (
                                                        <p className="text-xs text-muted-foreground/50 italic">
                                                            ไม่มีรายละเอียดเพิ่มเติม
                                                        </p>
                                                    )}

                                                    {/* Linked Ideas */}
                                                    {linkedIdeas.length > 0 && (
                                                        <div className="space-y-1 pt-1 border-t border-border/40">
                                                            <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide flex items-center gap-1">
                                                                <Lightbulb className="w-2.5 h-2.5" />
                                                                ไอเดียที่เชื่อมโยง
                                                            </p>
                                                            {linkedIdeas.map(idea => {
                                                                const detail = eventAllDetailsMap.get(event.id)?.find(d => d.elementType === "idea_note" && d.elementId === idea.id)
                                                                const isIdeaActive = activePlotIds.includes(idea.id)
                                                                
                                                                return (
                                                                    <div
                                                                        key={idea.id}
                                                                        onClick={(e) => {
                                                                            e.stopPropagation()
                                                                            setSelectedIdeaSummary({ idea, event })
                                                                        }}
                                                                        className={cn(
                                                                            "rounded p-1.5 text-xs bg-muted/40 cursor-pointer transition-colors relative group",
                                                                            isIdeaActive ? "ring-1 ring-amber-500/30 bg-amber-500/5" : "hover:bg-muted/80"
                                                                        )}
                                                                    >
                                                                        <div className="flex items-start justify-between gap-2">
                                                                            <p className="font-medium text-foreground leading-tight flex-1">
                                                                                <span className="mr-1.5 inline-block size-1.5 rounded-full align-middle" style={{ backgroundColor: idea.color ?? "var(--muted-foreground)" }} aria-hidden />
                                                                                {idea.title}
                                                                            </p>
                                                                            <button 
                                                                                onClick={(e) => toggleActivePlot(e, idea.id)}
                                                                                className={cn(
                                                                                    "p-1 rounded-sm transition-opacity opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 pointer-coarse:opacity-100 shrink-0",
                                                                                    isIdeaActive 
                                                                                        ? "text-amber-500 bg-amber-500/10 opacity-100" 
                                                                                        : "text-muted-foreground/50 hover:bg-muted hover:text-foreground"
                                                                                )}
                                                                                title="ตั้งเป็นปัจจุบัน"
                                                                            >
                                                                                <Target className="w-3 h-3" />
                                                                            </button>
                                                                        </div>
                                                                        {idea.summary && (
                                                                            <p className="text-muted-foreground mt-0.5 leading-relaxed line-clamp-2">
                                                                                {idea.summary}
                                                                            </p>
                                                                        )}
                                                                        {(detail?.action || detail?.outcome) && (
                                                                            <div className="mt-1 pt-1 border-t border-border/40 text-[11px] text-muted-foreground flex items-center gap-2">
                                                                                {detail.action && <span><span className="font-medium">Role:</span> {detail.action}</span>}
                                                                                {detail.outcome && <span><span className="font-medium">Status:</span> {detail.outcome}</span>}
                                                                            </div>
                                                                        )}

                                                                        {/* Idea Usage Map */}
                                                                        {plotUsageMap[idea.id] && plotUsageMap[idea.id].length > 0 && (
                                                                            <div className="mt-1.5 pt-1.5 border-t border-border/40">
                                                                                <p className="text-[11px] text-muted-foreground/80 mb-1">ใช้งานแล้วใน:</p>
                                                                                <div className="flex flex-wrap gap-1">
                                                                                    {plotUsageMap[idea.id].map(usage => (
                                                                                        <span key={usage.noteId} className="text-[11px] bg-background px-1 py-0.5 rounded text-muted-foreground/70 border truncate max-w-[120px]">
                                                                                            {usage.chapterTitle ? `${usage.chapterTitle} - ` : ''}{usage.title}
                                                                                        </span>
                                                                                    ))}
                                                                                </div>
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                )
                                                            })}
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </div>
            )}
            
            {/* Read-Only Idea Summary Dialog */}
            <Dialog open={!!selectedIdeaSummary} onOpenChange={(open) => !open && setSelectedIdeaSummary(null)}>
                {selectedIdeaSummary && (
                    <DialogContent className="max-w-md bg-white">
                        <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                                <Lightbulb className="w-5 h-5 text-yellow-500" />
                                <span>{selectedIdeaSummary.idea.title}</span>
                            </DialogTitle>
                        </DialogHeader>
                        
                        <div className="space-y-4">
                            {/* Idea Summary */}
                            <div className="bg-yellow-50/50 p-3 rounded-md text-sm text-muted-foreground leading-relaxed">
                                {selectedIdeaSummary.idea.summary || selectedIdeaSummary.idea.content || "ไม่มีรายละเอียด"}
                            </div>

                            {/* Canvas Children Data */}
                            {(() => {
                                const canvasData = (selectedIdeaSummary.event.canvasData as any[]) || [];
                                const canvasIdea = canvasData.find(item => item.type === "idea" && (item.referenceId === selectedIdeaSummary.idea.id || item.id === selectedIdeaSummary.idea.id));
                                const children = canvasIdea?.children || [];
                                const characters = children.filter((c: any) => c.type === "character");
                                const others = children.filter((c: any) => c.type !== "character" && c.type !== "sticky-note");
                                const allDetails = eventAllDetailsMap.get(selectedIdeaSummary.event.id) || [];

                                return (
                                    <div className="space-y-4">
                                        {characters.length > 0 && (
                                            <div className="space-y-2">
                                                <p className="text-[11px] uppercase font-bold text-muted-foreground flex items-center gap-1">
                                                    <User className="w-3 h-3" /> CHARACTERS
                                                </p>
                                                <div className="space-y-1">
                                                    {characters.map((child: any) => {
                                                        // find detail for this child
                                                        const detail = allDetails.find(d => d.canvasItemId === canvasIdea.id && d.elementId === (child.referenceId || child.id));
                                                        return (
                                                            <div key={child.id} className="p-2 rounded border bg-slate-50 text-xs shadow-sm">
                                                                <div className="flex items-center gap-2 font-medium">
                                                                    <User className="w-3 h-3 text-slate-400" />
                                                                    {child.title}
                                                                </div>
                                                                {detail?.action && (
                                                                    <div className="mt-1 pl-5 text-muted-foreground/80 flex items-start gap-1">
                                                                        <span className="text-red-500">📌</span>
                                                                        <span>{detail.action}{detail.how ? ` • ${detail.how}` : ""}</span>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        )
                                                    })}
                                                </div>
                                            </div>
                                        )}

                                        {others.length > 0 && (
                                            <div className="space-y-2">
                                                <p className="text-[11px] uppercase font-bold text-muted-foreground flex items-center gap-1">
                                                    <Lightbulb className="w-3 h-3 text-yellow-500" /> OTHERS
                                                </p>
                                                <div className="space-y-1">
                                                    {others.map((child: any) => {
                                                        const detail = allDetails.find(d => d.canvasItemId === canvasIdea.id && d.elementId === (child.referenceId || child.id));
                                                        return (
                                                            <div key={child.id} className="p-2 rounded border bg-amber-50 border-amber-100 text-xs shadow-sm">
                                                                <div className="flex items-center gap-2 font-medium">
                                                                    <Lightbulb className="w-3 h-3 text-amber-500" />
                                                                    {child.title}
                                                                </div>
                                                                {detail?.action && (
                                                                    <div className="mt-1 pl-5 text-muted-foreground/80 flex items-start gap-1">
                                                                        <span className="text-red-500">📌</span>
                                                                        <span>{detail.action}{detail.how ? ` • ${detail.how}` : ""}</span>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        )
                                                    })}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )
                            })()}
                        </div>
                    </DialogContent>
                )}
            </Dialog>
        </div>
    )
}
