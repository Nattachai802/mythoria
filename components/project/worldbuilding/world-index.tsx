"use client"

import { useState } from "react"
import { Bug, Languages, Maximize2, Network, Package, ScrollText, Zap } from "lucide-react"
import {
    Collapsible,
    CollapsibleChevron,
    CollapsiblePanel,
    CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { cn } from "@/lib/utils"
import { MiniSpectrum } from "@/components/project/power/power-visuals"

export type PickKind = "item" | "lore" | "entity" | "culture"
export type Picked = { kind: PickKind; id: string } | null
export type FullView = "items" | "lore" | "entities" | "systems"

type Row = { id: string; name: string; tag?: string }

type Props = {
    items: Row[]
    lore: Row[]
    entities: Row[]
    cultures: Row[]
    systemCount: number
    picked: Picked
    onPick: (p: NonNullable<Picked>) => void
    onOpenFull: (v: FullView) => void
    powerSystems: { id: string; name: string; hardness: number; schools: number; powers: number }[]
    powerCount: number
    onOpenPowers: (systemId?: string) => void
}

// ดัชนีของโลกที่ไม่ใช่สถานที่ — อยู่ใต้ต้นไม้สถานที่ในแถบซ้ายของแผนที่ (หน้าเดียว ไม่มีแท็บ)
export function WorldIndex({ items, lore, entities, cultures, systemCount, picked, onPick, onOpenFull, powerSystems, powerCount, onOpenPowers }: Props) {
    const [open, setOpen] = useState<Set<string>>(new Set())
    const groups: { key: string; kind?: PickKind; full?: FullView; title: string; icon: typeof Bug; rows: Row[] }[] = [
        { key: "item", kind: "item", full: "items", title: "ของ", icon: Package, rows: items },
        { key: "lore", kind: "lore", full: "lore", title: "ตำนาน", icon: ScrollText, rows: lore },
        { key: "entity", kind: "entity", full: "entities", title: "สิ่งมีชีวิต", icon: Bug, rows: entities },
        { key: "culture", kind: "culture", title: "ภาษา · วัฒนธรรม · ศาสนา", icon: Languages, rows: cultures },
    ]
    const isOpen = (g: (typeof groups)[number]) => open.has(g.key) || picked?.kind === g.kind
    const toggle = (k: string) => setOpen(s => { const n = new Set(s); if (n.has(k)) n.delete(k); else n.add(k); return n })

    return (
        <div className="border-t border-border">
            {/* ระบบพลังอยู่บนสุด — กดแล้วสลับไปหน้าระบบพลังเต็มพื้นที่ */}
            <section className="border-b border-border pb-1.5">
                <button type="button" onClick={() => onOpenPowers()}
                    className="flex h-8 w-full items-center gap-2 px-2 text-left text-sm font-medium outline-none hover:bg-accent/60 focus-visible:ring-2 focus-visible:ring-ring">
                    <span className="size-3.5 shrink-0" aria-hidden />
                    <Zap className="size-3.5 shrink-0 text-primary" aria-hidden />
                    <span className="min-w-0 flex-1 truncate">ระบบพลัง</span>
                    <span className="font-mono text-[11px] tabular-nums text-muted-foreground">{powerSystems.length} ระบบ · {powerCount} พลัง</span>
                </button>
                <ul>
                    {powerSystems.map(s => (
                        <li key={s.id}>
                            <button type="button" onClick={() => onOpenPowers(s.id)}
                                className="flex w-full items-center gap-2 rounded-md py-1.5 pl-4 pr-2 text-left outline-none hover:bg-accent/60 focus-visible:ring-2 focus-visible:ring-ring">
                                <span className="min-w-0 flex-1">
                                    <span className="block truncate text-sm">{s.name}</span>
                                    <span className="block text-[11px] text-muted-foreground">{s.schools ? `${s.schools} สาย · ` : ""}{s.powers} พลัง</span>
                                </span>
                                <MiniSpectrum value={s.hardness} />
                            </button>
                        </li>
                    ))}
                    {powerSystems.length === 0 && (
                        <li><button type="button" onClick={() => onOpenPowers()} className="px-4 py-1 text-xs text-muted-foreground hover:text-foreground">
                            {powerCount ? `มี ${powerCount} พลังที่ยังไม่จัดระบบ · สร้างระบบแรก →` : "ยังไม่มี · สร้างระบบแรก →"}
                        </button></li>
                    )}
                </ul>
            </section>
            {groups.map(g => {
                const Icon = g.icon
                const expanded = isOpen(g)
                return (
                    <section key={g.key} className="border-b border-border last:border-b-0">
                        <Collapsible open={expanded} onOpenChange={() => toggle(g.key)}>
                            <div className="group flex items-center pr-1">
                                <CollapsibleTrigger asChild>
                                    <button
                                        type="button"
                                        data-state={expanded ? "open" : "closed"}
                                        className="flex h-8 min-w-0 flex-1 items-center gap-2 px-2 text-left text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    >
                                        <CollapsibleChevron open={expanded} />
                                        <Icon className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
                                        <span className="min-w-0 flex-1 truncate">{g.title}</span>
                                        <span className="font-mono text-[11px] tabular-nums text-muted-foreground">{g.rows.length}</span>
                                    </button>
                                </CollapsibleTrigger>
                                {g.full && (
                                    <button
                                        type="button"
                                        aria-label={`เปิด${g.title}แบบเต็ม`}
                                        title="เปิดมุมมองเต็ม (ตาราง/ไทม์ไลน์/ลบ/จัดกลุ่ม)"
                                        onClick={() => onOpenFull(g.full!)}
                                        className="grid size-7 shrink-0 place-items-center rounded-md text-muted-foreground opacity-0 group-hover:opacity-100 focus-visible:opacity-100 outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring transition-opacity"
                                    >
                                        <Maximize2 className="size-3.5" />
                                    </button>
                                )}
                            </div>
                            <CollapsiblePanel>
                                <ul className="pb-1.5">
                                    {g.rows.length === 0 && <li className="px-4 py-1 text-xs text-muted-foreground">ยังไม่มี</li>}
                                    {g.rows.map(r => {
                                        const sel = !!picked && picked.kind === g.kind && picked.id === r.id
                                        return (
                                            <li key={r.id}>
                                                <button
                                                    type="button"
                                                    aria-pressed={sel}
                                                    onClick={() => onPick({ kind: g.kind!, id: r.id })}
                                                    className={cn(
                                                        "flex h-8 w-full items-center gap-2 rounded-md px-4 text-left text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                                        sel ? "bg-accent" : "hover:bg-accent/60"
                                                    )}
                                                >
                                                    <span className="min-w-0 flex-1 truncate">{r.name}</span>
                                                    {r.tag && <span className="max-w-20 shrink-0 truncate text-xs text-muted-foreground">{r.tag}</span>}
                                                </button>
                                            </li>
                                        )
                                    })}
                                </ul>
                            </CollapsiblePanel>
                        </Collapsible>
                    </section>
                )
            })}
            <section>
                <button
                    type="button"
                    onClick={() => onOpenFull("systems")}
                    className="group flex h-8 w-full items-center gap-2 px-2 text-left text-sm font-medium outline-none hover:bg-accent/60 focus-visible:ring-2 focus-visible:ring-ring"
                >
                    <span className="size-3.5 shrink-0" aria-hidden />
                    <Network className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
                    <span className="min-w-0 flex-1 truncate">ระบบ</span>
                    <span className="font-mono text-[11px] tabular-nums text-muted-foreground">{systemCount}</span>
                    <Maximize2 className="size-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity" aria-hidden />
                </button>
            </section>
        </div>
    )
}
