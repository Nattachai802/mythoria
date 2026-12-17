"use client"

import { useState } from "react"
import { Crosshair, FolderPlus, PanelLeftClose, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Collapsible,
    CollapsibleChevron,
    CollapsiblePanel,
    CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { usePersistedOpen } from "@/lib/use-persisted-open"
import { cn } from "@/lib/utils"
import { inRegion, startedBy, type CanvasFeature, type LngLat, type RealMapData } from "@/lib/real-map"
import type { Loc } from "./real-map-panel"

type Props = {
    novelId?: string
    data: RealMapData
    places: Loc[]
    era: string | null
    rank: Map<string, number>
    capitals: Set<string>
    selectedLocationId: string | null
    onSelect: (f: CanvasFeature) => void
    onPin: (locationId: string) => void
    onNewPlace: (name: string) => void
    onNewChild: (parentId: string, name: string) => Promise<boolean>
    extra?: React.ReactNode // กลุ่มอื่นของโลก (ของ lore สิ่งมีชีวิต…) ต่อท้ายต้นไม้ในแถบเดียวกัน
    onCollapse?: () => void
}

const FILTER_FROM = 8 // สถานที่เกินนี้แสดงช่องค้นหา

// ต้นไม้สถานที่ซ้ายแผนที่ — ชุดเดียวกับหน้าสร้างโลก (locations.parentLocationId) กดแล้วไปที่หมุด หรือปักหมุดถ้ายังไม่ปัก
export function PlaceTree({ novelId, data, places, era, rank, capitals, selectedLocationId, onSelect, onPin, onNewPlace, onNewChild, extra, onCollapse }: Props) {
    const [q, setQ] = useState("")
    const [adding, setAdding] = useState<string | null>(null) // สถานที่ที่กำลังเพิ่มลูกใต้มัน
    const pinOf = new Map(data.features.filter(f => f.kind === "place").map(f => [f.locationId!, f]))
    const ids = new Set(places.map(x => x.id))
    const kids = (id: string | null) => places.filter(x => (x.parentId && ids.has(x.parentId) ? x.parentId : null) === id)
    const needle = q.trim().toLowerCase()
    // ค้นหา: โชว์ตัวที่ตรงและพ่อแม่ของมัน (ไม่งั้นลูกที่ตรงจะลอยโดยไม่เห็นสังกัด)
    const matches = (x: Loc): boolean => !needle || x.name.toLowerCase().includes(needle) || kids(x.id).some(matches)

    function Node({ x, depth }: { x: Loc; depth: number }) {
        const pin = pinOf.get(x.id)
        const away = pin && !inRegion(data.region, pin.geometry.coordinates as LngLat)
        const alive = startedBy(x.fromEraId, era, rank)
        const sel = selectedLocationId === x.id
        const children = kids(x.id).filter(matches)
        const isCapital = capitals.has(x.id)
        const [groupOpen, setGroupOpen] = usePersistedOpen(
            `world:${novelId ?? "map"}:tree:${x.id}`,
            children.length <= 50
        )
        const expanded = Boolean(needle) || groupOpen

        return (
            <li>
                <Collapsible open={expanded} onOpenChange={setGroupOpen}>
                    <div
                        className={cn(
                            "group flex h-8 items-center gap-1 rounded-md pr-1 text-sm transition-colors",
                            sel ? "bg-accent shadow-[inset_0_0_0_1px_var(--border)]" : "hover:bg-accent/50"
                        )}
                        style={{ paddingLeft: 6 + depth * 14 }}
                    >
                        {children.length > 0 ? (
                            <CollapsibleTrigger asChild>
                                <button
                                    type="button"
                                    aria-label={expanded ? `พับ ${x.name}` : `ขยาย ${x.name}`}
                                    className="grid size-5 shrink-0 place-items-center rounded text-muted-foreground hover:text-foreground"
                                >
                                    <CollapsibleChevron open={expanded} className="size-3" />
                                </button>
                            </CollapsibleTrigger>
                        ) : (
                            <span className="size-5 shrink-0" aria-hidden />
                        )}

                        <button
                            type="button"
                            disabled={!!pin && !!away}
                            onClick={() => (pin && !away ? onSelect(pin) : onPin(x.id))}
                            title={pin && !away ? "เลือกและไปที่หมุด" : "คลิกบนแผนที่เพื่อปักหมุด"}
                            className={cn(
                                "flex min-w-0 flex-1 items-center gap-2 rounded-sm py-1 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                !alive && "text-muted-foreground opacity-55"
                            )}
                        >
                            {isCapital ? (
                                <span
                                    aria-hidden
                                    className={cn(
                                        "size-1.5 shrink-0 rotate-45 border",
                                        sel
                                            ? "border-[var(--forge-gold)] bg-[var(--forge-gold)]"
                                            : "border-foreground/70"
                                    )}
                                />
                            ) : (
                                <span
                                    aria-hidden
                                    className={cn(
                                        "size-1.5 shrink-0 rounded-full",
                                        pin && !away ? "bg-[var(--forge-gold)]" : "bg-muted-foreground/60"
                                    )}
                                />
                            )}
                            <span className="min-w-0 flex-1 truncate">{x.name}</span>
                        </button>

                        {!alive && <span className="shrink-0 text-[11px] text-muted-foreground">ยังไม่เกิด</span>}
                        {away && <span className="shrink-0 text-[11px] text-muted-foreground">นอกแผนที่</span>}
                        {!pin && alive && <span className="shrink-0 text-[11px] text-muted-foreground">ยังไม่ปัก</span>}

                        <Button
                            size="icon"
                            variant="ghost"
                            className="size-6 shrink-0 opacity-0 focus-visible:opacity-100 group-hover:opacity-100"
                            aria-label={`เพิ่มสถานที่ย่อยใน ${x.name}`}
                            title="เพิ่มสถานที่ย่อย"
                            onClick={() => setAdding(adding === x.id ? null : x.id)}
                        >
                            <FolderPlus className="size-3" />
                        </Button>
                        {pin && !away && (
                            <Button
                                size="icon"
                                variant="ghost"
                                className="size-6 shrink-0 opacity-0 focus-visible:opacity-100 group-hover:opacity-100"
                                aria-label={`ย้ายหมุด ${x.name}`}
                                title="ย้ายหมุด"
                                onClick={() => onPin(x.id)}
                            >
                                <Crosshair className="size-3" />
                            </Button>
                        )}
                    </div>

                    {adding === x.id && (
                        <form
                            className="py-1 pr-1"
                            style={{ paddingLeft: 26 + depth * 14 }}
                            onSubmit={async e => {
                                e.preventDefault()
                                const name = String(new FormData(e.currentTarget).get("name") ?? "").trim()
                                if (name && await onNewChild(x.id, name)) setAdding(null)
                            }}
                        >
                            <Input
                                name="name"
                                autoFocus
                                aria-label={`ชื่อสถานที่ย่อยของ ${x.name}`}
                                placeholder={`ย่อยใน ${x.name}… (Enter)`}
                                className="h-7 text-sm"
                                onKeyDown={e => { if (e.key === "Escape") setAdding(null) }}
                            />
                        </form>
                    )}

                    {children.length > 0 && (
                        <CollapsiblePanel>
                            <ul>{children.map(c => <Node key={c.id} x={c} depth={depth + 1} />)}</ul>
                        </CollapsiblePanel>
                    )}
                </Collapsible>
            </li>
        )
    }

    const roots = kids(null).filter(matches)
    return (
        <nav aria-label="ดัชนีโลก" className="hidden w-64 shrink-0 flex-col border-r border-border bg-background lg:flex 2xl:w-72">
            <div className="flex items-center justify-between px-3 pt-3 pb-1">
                <span className="text-xs font-medium text-muted-foreground">ดัชนีโลก</span>
                {onCollapse && (
                    <Button
                        size="icon"
                        variant="ghost"
                        className="size-7 text-muted-foreground"
                        aria-label="พับดัชนีโลก"
                        title="พับดัชนีโลก ([)"
                        onClick={onCollapse}
                    >
                        <PanelLeftClose className="size-3.5" />
                    </Button>
                )}
            </div>
            <div className="space-y-2 border-b border-border p-2">
                <form className="flex gap-1.5" onSubmit={e => {
                    e.preventDefault()
                    const name = String(new FormData(e.currentTarget).get("name") ?? "").trim()
                    if (name) { onNewPlace(name); e.currentTarget.reset() }
                }}>
                    <Input name="name" aria-label="ชื่อสถานที่ใหม่" placeholder="สถานที่ใหม่…" className="h-8" />
                    <Button size="sm" type="submit" variant="secondary" aria-label="สร้างแล้ววางบนแผนที่" title="ตั้งชื่อแล้วคลิกบนแผนที่เพื่อวาง"><Plus className="size-3.5" /></Button>
                </form>
                {places.length > FILTER_FROM && <Input type="search" value={q} onChange={e => setQ(e.target.value)} aria-label="ค้นหาสถานที่" placeholder={`ค้นหา ${places.length} สถานที่`} className="h-8" />}
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto p-1.5">
                {places.length === 0 && <p className="p-2 text-sm text-muted-foreground">ยังไม่มีสถานที่ในเรื่อง สร้างจากช่องด้านบนได้</p>}
                {places.length > 0 && roots.length === 0 && <p className="p-2 text-sm text-muted-foreground">ไม่พบ</p>}
                <ul>{roots.map(x => <Node key={x.id} x={x} depth={0} />)}</ul>
                {extra && <div className="mt-2">{extra}</div>}
            </div>
        </nav>
    )
}
