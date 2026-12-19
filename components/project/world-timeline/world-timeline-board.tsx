"use client"

import { Fragment, useEffect, useMemo, useState, useTransition, type DragEvent, type ReactNode } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { AlertTriangle, BookOpen, ChevronDown, ChevronRight, GitCommitHorizontal, GripVertical, Inbox, Loader2, MapPin, Package, Plus, Rows3, ScrollText, Shield, Undo2, Users, Zap, ZoomIn, type LucideIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import { dayLabel } from "@/lib/story-date"
import type { LaneKind, TlItem, TlLane, WorldTimeline } from "@/lib/world-timeline"
import { formatWorldTime, gapLabel, yearLength, type EraYear, type WorldCalendar } from "@/lib/world-calendar"
import type { Finding } from "@/lib/world-consistency"
import { SpineView, SPINE_COLOR, type SpineCategory, type SpineEntry } from "./spine-view"
import { moveLoreOnTimeline, moveSceneOnTimeline, type DropTarget } from "@/server/world-timeline"
import { CalendarDialog, type EraMeta } from "./calendar-dialog"
import { LoreTimePopover, type Links, type StorylineOptions } from "./lore-time-popover"
import { CreateEventDialog } from "./create-event-dialog"
import { TreatmentSheet } from "./treatment-sheet"

const LABEL_W = 184
const ZOOM_MIN = 72
const ZOOM_MAX = 240
const DEFAULT_OPEN: LaneKind[] = ["plot", "lore"]
const DRAG_MIME = "application/x-world-timeline"

const KIND_LABEL: Record<TlItem["kind"], string> = {
    scene: "ฉาก", lore: "lore", appear: "ปรากฏ", event: "เหตุการณ์", life: "เหตุการณ์ชีวิต", faction: "เข้ากลุ่ม", power: "ได้พลัง",
}

/** ของที่ลากได้: lore กับฉาก (ตัวต้นทางจริง) — ของที่อนุมานจากบทลากไม่ได้ เพราะไม่ได้เก็บเวลาเอง */
type DragPayload = { kind: "lore" | "scene"; id: string; title: string }
const isDraggable = (k: TlItem["kind"]): k is "lore" | "scene" => k === "lore" || k === "scene"

interface Props {
    novelId: string
    timeline: WorldTimeline
    timelineEpoch: Date | null
    calendar: WorldCalendar
    eraYears: EraYear[]
    eraMeta: EraMeta[]
    loreLinks: Record<string, Links>
    options: StorylineOptions
    /** เปิดมาจากลิงก์ "ดูบนเส้นเวลา" — `scene:<id>` / `lore:<id>` เลื่อนไปหาและไฮไลต์ */
    focus?: string | null
    /** คำเตือนจากการตรวจ treatment — ตัวที่ชี้ฉาก/lore บนแกนได้จะงอกเป็นการ์ดแดง */
    findings?: Finding[]
}

type ViewMode = "spine" | "lanes"
const SPINE_CATS: { key: SpineCategory; label: string }[] = [
    { key: "plot", label: "ฉาก" }, { key: "lore", label: "Lore" }, { key: "characters", label: "ตัวละคร" },
    { key: "factions", label: "กลุ่ม" }, { key: "powers", label: "พลัง" }, { key: "warning", label: "คำเตือน" },
]
// เลนที่งอกบนเส้นเดียว — "ปรากฏ" กับเลนสถานที่เป็นเงาของฉาก/lore เดิม ไม่เอามาซ้ำ
const SPINE_FROM_LANE: Partial<Record<LaneKind, SpineCategory>> = {
    plot: "plot", lore: "lore", characters: "characters", factions: "factions", powers: "powers",
}

const NO_LINKS: Links = { characterIds: [], locationIds: [], sceneIds: [] }

export function WorldTimelineBoard({ novelId, timeline, timelineEpoch, calendar, eraYears, eraMeta, loreLinks, options, focus, findings = [] }: Props) {
    const router = useRouter()
    const [isPending, startTransition] = useTransition()
    const openKey = `world-timeline:open:${novelId}`
    const zoomKey = `world-timeline:zoom:${novelId}`
    const viewKey = `world-timeline:view:${novelId}`
    const [view, setView] = useState<ViewMode>("spine")
    const [cats, setCats] = useState<Set<SpineCategory>>(() => new Set(SPINE_CATS.map(c => c.key)))
    const [open, setOpen] = useState<Set<LaneKind>>(() => new Set(DEFAULT_OPEN))
    const [colW, setColW] = useState(128)
    const [dragging, setDragging] = useState<DragPayload | null>(null)
    // ช่องที่กำลังจะวาง + วางทับช่อง (on) หรือแทรกก่อนช่อง (before)
    const [hover, setHover] = useState<{ col: number; mode: "on" | "before" } | null>(null)
    const [createAt, setCreateAt] = useState<{ target: DropTarget | null; label: string | null } | null>(null)

    // จำค่าต่อนิยาย — อ่านพลาด (private mode ฯลฯ) ก็ใช้ค่าเริ่มต้น
    useEffect(() => {
        try {
            const rawOpen = localStorage.getItem(openKey)
            if (rawOpen) setOpen(new Set(JSON.parse(rawOpen) as LaneKind[]))
            const rawZoom = Number(localStorage.getItem(zoomKey))
            if (rawZoom >= ZOOM_MIN && rawZoom <= ZOOM_MAX) setColW(rawZoom)
            const rawView = localStorage.getItem(viewKey)
            if (rawView === "lanes" || rawView === "spine") setView(rawView)
        } catch { /* ใช้ค่าเริ่มต้น */ }
    }, [openKey, zoomKey, viewKey])

    const toggle = (kind: LaneKind) => {
        setOpen(prev => {
            const next = new Set(prev)
            if (next.has(kind)) next.delete(kind)
            else next.add(kind)
            try { localStorage.setItem(openKey, JSON.stringify([...next])) } catch { /* ไม่จำก็ไม่เป็นไร */ }
            return next
        })
    }
    const switchView = (v: ViewMode) => {
        setView(v)
        try { localStorage.setItem(viewKey, v) } catch { /* ไม่จำก็ไม่เป็นไร */ }
    }
    const toggleCat = (c: SpineCategory) => setCats(prev => {
        const next = new Set(prev)
        if (next.has(c)) next.delete(c)
        else next.add(c)
        return next
    })
    const zoom = (w: number) => {
        setColW(w)
        try { localStorage.setItem(zoomKey, String(w)) } catch { /* ไม่จำก็ไม่เป็นไร */ }
    }

    // มาจากลิงก์ "ดูบนเส้นเวลา": เลื่อนให้เห็นแล้วกระพริบกรอบ
    useEffect(() => {
        if (!focus) return
        const el = document.querySelector<HTMLElement>(`[data-focus-id="${CSS.escape(focus)}"]`)
        if (!el) return
        el.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" })
        el.dataset.focused = "true"
        const t = setTimeout(() => { delete el.dataset.focused }, 2400)
        return () => clearTimeout(t)
    }, [focus])

    const epoch = useMemo(() => (timelineEpoch ? new Date(timelineEpoch) : null), [timelineEpoch])
    const { columns, segments, lanes, unplaced } = timeline
    // ช่องขยายเต็มความกว้างเมื่อมีน้อย (1fr) แต่ไม่แคบกว่าค่าซูม · แถวย่อยใช้ subgrid ให้เส้นช่องตรงกันทุกแถว
    const gridCols = `${LABEL_W}px repeat(${Math.max(columns.length, 1)}, minmax(${colW}px, 1fr))`

    const colLabel = (i: number) => {
        const c = columns[i]
        if (c.day != null && c.precision) return formatWorldTime(calendar, eraYears, c.day, c.precision)
        return dayLabel(c.storyDate, epoch) ?? `#${i + 1}`
    }
    // ช่วงว่างยาวระหว่างช่องที่มีเวลาจริงสองช่องติดกัน → ป้าย "≈ 300 ปี"
    const gapBefore = (i: number) => {
        const prev = columns[i - 1], cur = columns[i]
        return prev?.day != null && cur.day != null ? gapLabel(calendar, prev.day, cur.day) : null
    }
    const targetOf = (i: number): DropTarget => ({ eraId: columns[i].eraId, day: columns[i].day })

    // ── ลากวาง ──
    const startDrag = (e: DragEvent, payload: DragPayload) => {
        e.dataTransfer.setData(DRAG_MIME, JSON.stringify(payload))
        e.dataTransfer.effectAllowed = "move"
        setDragging(payload)
    }
    const endDrag = () => { setDragging(null); setHover(null) }
    // ซ้ายสุด 30% ของช่อง = แทรกก่อนช่องนี้ (ได้เวลากึ่งกลางระหว่างช่องก่อนหน้ากับช่องนี้)
    const zoneOf = (e: DragEvent, col: number) => {
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
        return { col, mode: (e.clientX - rect.left < rect.width * 0.3 && col > 0 ? "before" : "on") as "on" | "before" }
    }
    const insertTarget = (col: number): DropTarget => {
        const prev = columns[col - 1], cur = columns[col]
        if (prev?.day != null && cur.day != null && cur.day - prev.day > 1) {
            return { eraId: cur.eraId, day: Math.floor((prev.day + cur.day) / 2) }
        }
        return targetOf(col)
    }
    const dropOn = (e: DragEvent, col: number) => {
        e.preventDefault()
        const zone = zoneOf(e, col)
        dropAt(e.dataTransfer.getData(DRAG_MIME), col, zone.mode)
    }
    const dropAt = (raw: string, col: number, mode: "on" | "before") => {
        endDrag()
        if (!raw) return
        const zone = { mode }
        const p = JSON.parse(raw) as DragPayload
        const target = zone.mode === "before" ? insertTarget(col) : targetOf(col)
        startTransition(async () => {
            const res = p.kind === "lore" ? await moveLoreOnTimeline(p.id, target) : await moveSceneOnTimeline(p.id, target)
            if (!res.success) {
                toast.error(res.error ?? "ย้ายไม่สำเร็จ")
                return
            }
            toast.success(zone.mode === "before" ? `แทรก "${p.title}" ก่อน ${colLabel(col)}` : `ย้าย "${p.title}" ไปที่ ${colLabel(col)}`)
            router.refresh()
        })
    }

    // lore ทุกชิ้น (บนแกนและในถาด) กดแล้วแก้ชื่อ/เวลา/ลบได้ — เวลาเดิมอ่านจากช่องที่มันอยู่
    const wrapLore: WrapLore = (sourceId, title, col, node) => {
        const c = col == null ? null : columns[col]
        return (
            <LoreTimePopover
                novelId={novelId} loreId={sourceId} title={title} calendar={calendar} eras={eraYears}
                current={c?.day != null && c.precision ? { day: c.day, precision: c.precision } : null}
                links={loreLinks[sourceId] ?? NO_LINKS}
                options={options}
            >
                <button
                    type="button"
                    className="block w-full min-w-0 cursor-pointer rounded-sm text-left transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forge-gold)]"
                >
                    {node}
                </button>
            </LoreTimePopover>
        )
    }

    const hrefOf = (item: TlItem) =>
        item.kind === "scene" ? `/dashboard/project/${novelId}/plot/${item.sourceId}` : item.kind === "appear" ? `/dashboard/project/${novelId}/plot` : null

    // ── ของบนเส้นเดียว: ฉากงอกขึ้น หมวดอื่นงอกลง · คำเตือนงอกลงที่ตำแหน่งของฉาก/lore ที่มันชี้ ──
    const renderItem = (it: TlItem, canDrag: boolean) => {
        const isLore = it.kind === "lore" || it.kind === "event"
        const chip = <ItemChip item={it} href={isLore ? null : hrefOf(it)} />
        return (
            <div
                data-focus-id={canDrag ? `${it.kind}:${it.sourceId}` : undefined}
                className={cn(
                    "group flex min-w-0 items-center gap-0.5 transition-shadow",
                    "data-[focused=true]:ring-2 data-[focused=true]:ring-[var(--forge-gold)] data-[focused=true]:ring-offset-1",
                    canDrag && "cursor-grab active:cursor-grabbing",
                )}
                draggable={canDrag}
                onDragStart={canDrag ? e => startDrag(e, { kind: it.kind as "lore" | "scene", id: it.sourceId, title: it.title }) : undefined}
                onDragEnd={canDrag ? endDrag : undefined}
            >
                {canDrag && <GripVertical className="size-3 shrink-0 text-muted-foreground/40 transition-colors group-hover:text-[var(--forge-gold)]" aria-hidden />}
                <div className="min-w-0 flex-1">{isLore ? wrapLore(it.sourceId, it.title, it.col, chip) : chip}</div>
            </div>
        )
    }
    const spineEntries = useMemo((): SpineEntry[] => {
        const out: SpineEntry[] = []
        const colOfSource = new Map<string, number>()
        for (const lane of lanes) {
            const cat = SPINE_FROM_LANE[lane.kind]
            if (!cat) continue
            for (const sub of lane.subLanes) for (const it of sub.items) {
                if (it.kind === "appear") continue
                if (lane.kind === "plot" || lane.kind === "lore") colOfSource.set(it.sourceId, it.col)
                if (!cats.has(cat)) continue
                out.push({
                    key: it.id, col: it.col, side: cat === "plot" ? "up" : "down", category: cat, approx: it.approx,
                    node: renderItem(it, isDraggable(it.kind) && (lane.kind === "plot" || lane.kind === "lore")),
                })
            }
        }
        if (cats.has("warning")) {
            for (const f of findings) {
                const col = f.refs.map(r => colOfSource.get(r.id)).find(c => c != null)
                if (col == null) continue
                out.push({
                    key: `warn:${f.id}`, col, side: "down", category: "warning",
                    node: (
                        <span className="flex items-start gap-1 bg-red-500/10 px-2 py-1 text-xs text-red-700 dark:text-red-300" title={f.message}>
                            <AlertTriangle className="mt-0.5 size-3 shrink-0" aria-hidden />
                            <span className="line-clamp-2">{f.message}</span>
                        </span>
                    ),
                })
            }
        }
        return out
        // renderItem ปิดค่า state การลาก/ป๊อปอัป — คำนวณใหม่เมื่อข้อมูลหรือหมวดเปลี่ยนพอ
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [lanes, findings, cats])

    const toolbar = (
        <div className="flex flex-wrap items-center gap-2 border-b bg-[var(--sidebar)] px-4 py-2">
            <span className="text-technical text-muted-foreground">ลากไปวางที่ช่อง · ดับเบิลคลิกหัวช่องเพื่อสร้าง</span>
            {isPending && (
                <span className="text-technical flex items-center gap-1 text-[var(--forge-amber)]" role="status" aria-live="polite">
                    <Loader2 className="size-3.5 animate-spin" aria-hidden /> กำลังบันทึก
                </span>
            )}
            <span className="flex-1" />
            {view === "spine" && columns.length > 0 && (
                <div className="flex flex-wrap items-center gap-1" role="group" aria-label="หมวดที่แสดงบนเส้น">
                    {SPINE_CATS.map(c => (
                        <button
                            key={c.key}
                            type="button"
                            aria-pressed={cats.has(c.key)}
                            onClick={() => toggleCat(c.key)}
                            className={cn(
                                "chamfered-sm flex items-center gap-1 border px-2 py-0.5 text-xs transition-colors",
                                cats.has(c.key) ? "border-border bg-background text-foreground" : "border-transparent text-muted-foreground line-through",
                            )}
                        >
                            <span className="size-2 rounded-full" style={{ background: SPINE_COLOR[c.key] }} aria-hidden />
                            {c.label}
                        </button>
                    ))}
                </div>
            )}
            <div className="chamfered-sm flex border" role="radiogroup" aria-label="มุมมอง">
                {([["spine", GitCommitHorizontal, "เส้นเดียว"], ["lanes", Rows3, "แยกหมวด"]] as const).map(([v, Icon, label]) => (
                    <button
                        key={v}
                        type="button"
                        role="radio"
                        aria-checked={view === v}
                        onClick={() => switchView(v)}
                        className={cn(
                            "flex items-center gap-1 px-2 py-1 text-xs transition-colors",
                            view === v ? "bg-[var(--steel-800)] text-[var(--forge-gold)]" : "text-muted-foreground hover:text-foreground",
                        )}
                    >
                        <Icon className="size-3.5" aria-hidden /> {label}
                    </button>
                ))}
            </div>
            {columns.length > 0 && (
                <label className="flex items-center gap-1.5 text-muted-foreground">
                    <ZoomIn className="size-4" aria-hidden />
                    <input
                        type="range" min={ZOOM_MIN} max={ZOOM_MAX} step={8} value={colW}
                        onChange={e => zoom(Number(e.target.value))}
                        aria-label="ความกว้างของช่องเวลา"
                        className="w-24 cursor-pointer accent-[var(--forge-gold)]"
                    />
                </label>
            )}
            <CalendarDialog novelId={novelId} calendar={calendar} eras={eraYears} eraMeta={eraMeta} />
            <TreatmentSheet novelId={novelId} />
            <Button size="sm" variant="forge" className="gap-1" onClick={() => setCreateAt({ target: null, label: null })}>
                <Plus className="size-4" /> เหตุการณ์
            </Button>
        </div>
    )

    const createDialog = (
        <CreateEventDialog
            novelId={novelId}
            open={createAt != null}
            target={createAt?.target ?? null}
            targetLabel={createAt?.label ?? null}
            eras={eraYears}
            onOpenChange={o => { if (!o) setCreateAt(null) }}
        />
    )

    if (columns.length === 0) {
        return (
            <div className="flex min-h-0 flex-1 flex-col">
                {toolbar}
                <div className="grid-pattern-subtle relative flex flex-1 flex-col items-center justify-center gap-3 p-10 text-center">
                    <div className="chamfered flex size-12 items-center justify-center bg-[var(--steel-800)] text-[var(--forge-gold)]">
                        <ScrollText className="size-6" aria-hidden />
                    </div>
                    <p className="font-display text-lg font-semibold">ยังไม่มีอะไรบนเส้นเวลา</p>
                    <p className="max-w-md text-sm text-muted-foreground">
                        กด "+ เหตุการณ์" เพื่อเริ่ม หรือกด lore ในถาดด้านล่างเพื่อใส่ปี · ฉากจะขึ้นแกนเมื่อจัดลำดับเวลาจากกระดานพล็อต หรือผูกยุคไว้
                    </p>
                </div>
                <UnplacedTray items={unplaced} wrapLore={wrapLore} onDragStart={startDrag} onDragEnd={endDrag} />
                {createDialog}
            </div>
        )
    }

    if (view === "spine") {
        return (
            <div className={cn("flex min-h-0 flex-1 flex-col", isPending && "cursor-progress")}>
                {toolbar}
                <SpineView
                    columns={columns}
                    segments={segments}
                    entries={spineEntries}
                    base={colW}
                    breakDays={yearLength(calendar) * 20}
                    colLabel={colLabel}
                    breakLabel={d => gapLabel(calendar, 0, d) ?? `${d} วัน`}
                    dragging={dragging != null}
                    onDrop={dropAt}
                    onCreate={i => setCreateAt({ target: targetOf(i), label: colLabel(i) })}
                />
                <UnplacedTray items={unplaced} wrapLore={wrapLore} onDragStart={startDrag} onDragEnd={endDrag} />
                {createDialog}
            </div>
        )
    }

    return (
        <div className={cn("flex min-h-0 flex-1 flex-col", isPending && "cursor-progress")}>
            {toolbar}
            <div className="min-h-0 flex-1 overflow-auto">
                <div className="relative w-full min-w-max">
                    <div className="grid-pattern-subtle grid text-xs" style={{ gridTemplateColumns: gridCols }}>
                        {/* ── ไม้บรรทัด: แถวยุค ── */}
                        <div className="text-technical sticky left-0 top-0 z-30 flex items-center border-b border-r border-[var(--steel-600)] bg-[var(--steel-800)] px-3 py-2 text-[var(--steel-400)]">
                            ยุค
                        </div>
                        {segments.map(seg => (
                            <div
                                key={seg.eraId ?? "_none"}
                                className="sticky top-0 z-20 flex items-center gap-2 truncate border-b border-r border-[var(--steel-600)] bg-[var(--steel-800)] px-3 py-2 font-display text-sm font-semibold text-[var(--steel-100)]"
                                style={{
                                    gridColumn: `${seg.start + 2} / ${seg.end + 3}`,
                                    boxShadow: `inset 0 -3px 0 ${seg.color ?? "var(--steel-600)"}`,
                                }}
                                title={seg.name}
                            >
                                <span className="chamfered-sm size-2.5 shrink-0" style={{ background: seg.color ?? "var(--steel-400)" }} aria-hidden />
                                <span className="truncate">{seg.name}</span>
                            </div>
                        ))}

                        {/* ── ไม้บรรทัด: แถวเวลา (ดับเบิลคลิกเพื่อสร้างเหตุการณ์ ณ เวลานั้น) ── */}
                        <div className="text-technical sticky left-0 top-[37px] z-30 flex items-center border-b border-r border-[var(--steel-600)] bg-[var(--steel-800)] px-3 py-1.5 text-[var(--steel-400)]">
                            เวลา
                        </div>
                        {columns.map((_, i) => {
                            const gap = gapBefore(i)
                            return (
                                <div
                                    key={i}
                                    className="group/col sticky top-[37px] z-10 flex cursor-cell select-none items-center gap-1.5 truncate border-b border-r border-[var(--steel-600)] bg-[var(--steel-800)] px-2 py-1.5 font-mono text-xs tabular-nums text-[var(--forge-yellow)] transition-colors hover:bg-[var(--steel-600)]"
                                    title={`${colLabel(i)} · ดับเบิลคลิกเพื่อสร้างเหตุการณ์ที่นี่`}
                                    onDoubleClick={() => setCreateAt({ target: targetOf(i), label: colLabel(i) })}
                                >
                                    <span className="h-2.5 w-px shrink-0 bg-[var(--steel-400)]" aria-hidden />
                                    {gap && (
                                        <span className="hazard-stripe-dark shrink-0 px-1 font-sans text-[11px] font-semibold text-black">
                                            <span className="bg-[var(--forge-gold)] px-0.5">{gap}</span>
                                        </span>
                                    )}
                                    <span className="truncate">{colLabel(i)}</span>
                                </div>
                            )
                        })}

                        {lanes.map(lane => (
                            <LaneRows
                                key={lane.kind}
                                lane={lane}
                                colCount={columns.length}
                                isOpen={open.has(lane.kind)}
                                onToggle={() => toggle(lane.kind)}
                                hrefOf={hrefOf}
                                wrapLore={wrapLore}
                                onDragStart={startDrag}
                                onDragEnd={endDrag}
                            />
                        ))}
                    </div>

                    {/* ช่องรับของที่ลากมา — template เดียวกับตาราง เส้นช่องจึงตรงกัน */}
                    {dragging && (
                        <div className="absolute inset-0 z-40 grid" style={{ gridTemplateColumns: gridCols }}>
                            <div aria-hidden />
                            {columns.map((_, i) => (
                                <div
                                    key={i}
                                    className={cn(
                                        "relative border-r border-dashed border-[var(--forge-gold)]/50 transition-colors",
                                        hover?.col === i && hover.mode === "on" && "bg-[var(--forge-gold)]/15",
                                    )}
                                    onDragOver={e => {
                                        e.preventDefault()
                                        e.dataTransfer.dropEffect = "move"
                                        const z = zoneOf(e, i)
                                        if (hover?.col !== z.col || hover.mode !== z.mode) setHover(z)
                                    }}
                                    onDragLeave={() => setHover(h => (h?.col === i ? null : h))}
                                    onDrop={e => dropOn(e, i)}
                                    title={colLabel(i)}
                                >
                                    {hover?.col === i && (
                                        <span className="chamfered-sm pointer-events-none absolute left-1/2 top-20 -translate-x-1/2 whitespace-nowrap bg-[var(--forge-gold)] px-2 py-0.5 text-xs font-semibold text-black">
                                            {hover.mode === "before" ? "แทรกก่อนช่องนี้" : `วางที่ ${colLabel(i)}`}
                                        </span>
                                    )}
                                    {hover?.col === i && hover.mode === "before" && (
                                        <span className="pointer-events-none absolute inset-y-0 -left-px w-1 bg-[var(--forge-gold)]" />
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
            <UnplacedTray items={unplaced} wrapLore={wrapLore} onDragStart={startDrag} onDragEnd={endDrag} />
            {createDialog}
        </div>
    )
}

type WrapLore = (sourceId: string, title: string, col: number | null, node: ReactNode) => ReactNode
type StartDrag = (e: DragEvent, payload: DragPayload) => void

const LANE_ICON: Record<LaneKind, LucideIcon> = {
    plot: ScrollText, lore: BookOpen, characters: Users, factions: Shield, powers: Zap, locations: MapPin, items: Package,
}

function LaneRows({ lane, colCount, isOpen, onToggle, hrefOf, wrapLore, onDragStart, onDragEnd }: {
    lane: TlLane
    colCount: number
    isOpen: boolean
    onToggle: () => void
    hrefOf: (item: TlItem) => string | null
    wrapLore: WrapLore
    onDragStart: StartDrag
    onDragEnd: () => void
}) {
    const allItems = lane.subLanes.flatMap(s => s.items)
    const busyCols = new Set(allItems.map(i => i.col))
    const Chevron = isOpen ? ChevronDown : ChevronRight
    const Icon = LANE_ICON[lane.kind]
    const empty = lane.subLanes.length === 0
    const span = { gridColumn: `2 / ${colCount + 2}` }

    return (
        <>
            <button
                type="button"
                onClick={onToggle}
                className={cn(
                    "sticky left-0 z-10 flex cursor-pointer items-center gap-2 border-b border-r bg-[var(--sidebar)] px-3 py-2 text-left transition-colors",
                    "hover:bg-[var(--sidebar-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--forge-gold)]",
                )}
                aria-expanded={isOpen}
            >
                <Chevron className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
                <span className={cn(
                    "chamfered-sm flex size-6 shrink-0 items-center justify-center",
                    empty ? "bg-muted text-muted-foreground" : "bg-[var(--steel-800)] text-[var(--forge-gold)]",
                )}>
                    <Icon className="size-3.5" aria-hidden />
                </span>
                <span className={cn("truncate font-display text-sm font-semibold", empty && "text-muted-foreground")}>{lane.label}</span>
                {!empty && <span className="ml-auto font-mono text-xs tabular-nums text-muted-foreground">{lane.subLanes.length}</span>}
            </button>
            <div
                className="grid border-b bg-[var(--sidebar)]/70"
                style={{ ...span, gridTemplateColumns: "subgrid" }}
            >
                {empty ? (
                    <span className="col-span-full flex items-center px-3 text-xs italic text-muted-foreground">{lane.emptyText}</span>
                ) : !isOpen && [...busyCols].map(col => (
                    <span key={col} className="flex items-center justify-center" style={{ gridColumn: col + 1 }} aria-hidden>
                        <span className="size-2 rotate-45 bg-[var(--forge-gold)]" />
                    </span>
                ))}
            </div>

            {isOpen && lane.subLanes.map(sub => {
                const byCol = new Map<number, TlItem[]>()
                for (const it of sub.items) byCol.set(it.col, [...(byCol.get(it.col) ?? []), it])
                return (
                    <Fragment key={sub.id}>
                        <div
                            className="sticky left-0 z-10 flex items-center border-b border-r bg-background py-2 pl-5 pr-3 text-sm text-muted-foreground"
                            title={sub.label}
                        >
                            <span className="mr-2 h-full w-px self-stretch border-l border-dashed border-[var(--steel-400)]" aria-hidden />
                            <span className="truncate">{sub.label}</span>
                        </div>
                        <div className="grid border-b" style={{ ...span, gridTemplateColumns: "subgrid" }}>
                            {[...byCol.entries()].map(([col, items]) => (
                                <div key={col} className="flex min-w-0 flex-col gap-1 border-r border-border/40 p-1" style={{ gridColumn: col + 1 }}>
                                    {items.map(it => {
                                        const isLore = it.kind === "lore" || it.kind === "event"
                                        const chip = <ItemChip item={it} href={isLore ? null : hrefOf(it)} />
                                        const body = isLore ? wrapLore(it.sourceId, it.title, it.col, chip) : chip
                                        // ลากได้เฉพาะในเลนต้นทาง (โครงเรื่อง/Lore) — เลนตัวละคร/สถานที่เป็นเงาของของเดียวกัน
                                        const canDrag = isDraggable(it.kind) && (lane.kind === "plot" || lane.kind === "lore")
                                        return (
                                            <div
                                                key={it.id}
                                                data-focus-id={canDrag ? `${it.kind}:${it.sourceId}` : undefined}
                                                className={cn(
                                                    "group flex min-w-0 items-center gap-0.5 transition-shadow",
                                                    "data-[focused=true]:ring-2 data-[focused=true]:ring-[var(--forge-gold)] data-[focused=true]:ring-offset-1",
                                                    canDrag && "cursor-grab active:cursor-grabbing",
                                                )}
                                                draggable={canDrag}
                                                onDragStart={canDrag ? e => onDragStart(e, { kind: it.kind as "lore" | "scene", id: it.sourceId, title: it.title }) : undefined}
                                                onDragEnd={canDrag ? onDragEnd : undefined}
                                            >
                                                {canDrag && <GripVertical className="size-3 shrink-0 text-muted-foreground/40 transition-colors group-hover:text-[var(--forge-gold)]" aria-hidden />}
                                                <div className="min-w-0 flex-1">{body}</div>
                                            </div>
                                        )
                                    })}
                                </div>
                            ))}
                        </div>
                    </Fragment>
                )
            })}
        </>
    )
}

function ItemChip({ item, href }: { item: TlItem; href: string | null }) {
    const title = `${KIND_LABEL[item.kind]}: ${item.title}${item.approx ? " (ตำแหน่งประมาณจากบท)" : ""}${item.flashback ? " · เล่าย้อน" : ""}${item.offscreen ? " · เกิดนอกจอ" : ""}`
    const violet = "bg-violet-500/15 text-violet-900 dark:text-violet-100"
    const body = (
        <span
            className={cn(
                "chamfered-sm flex min-h-7 items-center gap-1.5 truncate px-2 py-1 text-xs",
                item.kind === "scene" && "bg-card font-medium shadow-[inset_3px_0_0_var(--forge-gold)]",
                item.kind === "scene" && item.flashback && "shadow-[inset_3px_0_0_var(--forge-amber)]",
                item.kind === "lore" && cn(violet, "font-medium"),
                item.kind === "event" && violet,
                item.offscreen && "bg-transparent outline outline-1 -outline-offset-1 outline-dashed outline-violet-500/60",
                item.kind === "appear" && "bg-emerald-500/15 text-emerald-900 dark:text-emerald-100",
                item.approx && "bg-transparent italic text-muted-foreground outline outline-1 -outline-offset-1 outline-dashed outline-[var(--steel-400)]",
            )}
            title={title}
        >
            {item.kind === "lore" && <span aria-hidden>◆</span>}
            {item.kind === "event" && <span aria-hidden>{item.offscreen ? "○" : "●"}</span>}
            {item.approx && <span aria-hidden>≈</span>}
            <span className="truncate">{item.title}</span>
            {item.flashback && <Undo2 className="size-3 shrink-0 text-[var(--forge-amber)]" aria-label="เล่าย้อน" />}
        </span>
    )
    return href
        ? <Link href={href} className="block min-w-0 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forge-gold)]" draggable={false}>{body}</Link>
        : body
}

function UnplacedTray({ items, wrapLore, onDragStart, onDragEnd }: {
    items: WorldTimeline["unplaced"]
    wrapLore: WrapLore
    onDragStart: StartDrag
    onDragEnd: () => void
}) {
    return (
        <div className="shrink-0">
            <div className="hazard-stripe-subtle h-1" aria-hidden />
            <div className="flex flex-wrap items-center gap-1.5 bg-[var(--steel-800)] py-2.5 pl-4 pr-20 text-xs text-[var(--steel-200)]">
                <span className="text-technical mr-1 flex items-center gap-1.5 text-[var(--forge-gold)]">
                    <Inbox className="size-3.5" aria-hidden /> ยังไม่ระบุเวลา · {items.length}
                </span>
                {items.length === 0 && <span className="text-[var(--steel-400)]">ทุกอย่างอยู่บนแกนแล้ว</span>}
                {items.slice(0, 40).map(u => {
                    const chip = (
                        <span
                            className="chamfered-sm block bg-white/8 px-2 py-1 outline outline-1 -outline-offset-1 outline-dashed outline-[var(--steel-400)]/60 transition-colors hover:bg-white/15"
                            title={`${KIND_LABEL[u.kind]} · ${u.reason}`}
                        >
                            {u.kind === "lore" && <span className="mr-1 text-violet-300" aria-hidden>◆</span>}
                            {u.title}
                        </span>
                    )
                    const canDrag = u.kind === "lore" || u.kind === "scene"
                    return (
                        <span
                            key={`${u.kind}:${u.id}`}
                            data-focus-id={canDrag ? `${u.kind}:${u.id}` : undefined}
                            className={cn(
                                "inline-block data-[focused=true]:ring-2 data-[focused=true]:ring-[var(--forge-gold)]",
                                canDrag && "cursor-grab active:cursor-grabbing",
                            )}
                            draggable={canDrag}
                            onDragStart={canDrag ? e => onDragStart(e, { kind: u.kind as "lore" | "scene", id: u.id, title: u.title }) : undefined}
                            onDragEnd={canDrag ? onDragEnd : undefined}
                        >
                            {u.kind === "lore" ? wrapLore(u.id, u.title, null, chip) : chip}
                        </span>
                    )
                })}
                {items.length > 40 && <span className="text-[var(--steel-400)]">+{items.length - 40}</span>}
                <span className="flex-1" />
                <Legend />
            </div>
        </div>
    )
}

/** คำอธิบายสัญลักษณ์ — ความหมายไม่ได้พึ่งสีอย่างเดียว ทุกชนิดมีรูปทรงของตัวเอง */
function Legend() {
    const items: [ReactNode, string][] = [
        [<span key="s" className="inline-block h-3 w-4 border-l-[3px] border-[var(--forge-gold)] bg-[var(--steel-200)]" />, "ฉาก"],
        [<span key="l" className="text-violet-300">◆</span>, "lore"],
        [<span key="on" className="text-violet-300">●</span>, "มีฉากเล่า"],
        [<span key="off" className="text-violet-300">○</span>, "นอกจอ"],
        [<span key="a">≈</span>, "ประมาณจากบท"],
        [<Undo2 key="f" className="inline size-3 text-[var(--forge-amber)]" aria-hidden />, "เล่าย้อน"],
    ]
    return (
        <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--steel-400)]" aria-label="คำอธิบายสัญลักษณ์">
            {items.map(([icon, label]) => (
                <li key={label} className="flex items-center gap-1">{icon}<span>{label}</span></li>
            ))}
        </ul>
    )
}
