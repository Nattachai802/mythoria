"use client"

import { Eraser, Handshake, Paintbrush, Plus, Trash2, Users } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { RELATION_META, territoriesByFaction, type AreaLayer, type RealMapData } from "@/lib/real-map"
import type { Fac } from "./real-map-panel"

const PRESETS = ["วัฒนธรรม", "ศาสนา", "ภาษา"]
const PALETTE = ["#e11d48", "#2563eb", "#16a34a", "#d97706", "#7c3aed", "#0891b2", "#db2777", "#65a30d", "#475569"]
const ROW = "flex w-full items-center gap-2 rounded-md border px-2 py-1.5 text-left text-sm outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"

export type AreasTabProps = {
    data: RealMapData
    adminLabel: string
    factions: Fac[]
    factionColor: (f: Fac, i: number) => string
    areaView: string
    onAreaView: (v: string) => void
    diplomacyFocus: string | null
    onDiplomacyFocus: (id: string) => void
    paintArg: string | null | undefined // undefined = ไม่ได้ระบายอยู่
    onPaint: (id: string | null) => void
    commit: (fn: (d: RealMapData) => RealMapData) => RealMapData | null
    cultures?: { id: string; kind: string; name: string; color: string }[] // ภาษา/วัฒนธรรม/ศาสนาของโลก — ใช้เป็นหมวดของชั้นระบาย
}

const CULTURE_KINDS: [string, string][] = [["language", "ภาษา"], ["culture", "วัฒนธรรม"], ["religion", "ศาสนา"]]

// แท็บเขต: เลือกมุมมองเขต (ฝ่าย / ชั้นที่สร้างเอง / การทูต) แล้วระบายหรือจัดการหมวด
export function AreasTab(p: AreasTabProps) {
    const layer = p.data.areaLayers.find(l => l.id === p.areaView) ?? null

    // ชั้นระบายจากรายการของโลก: id ชั้นคงที่ต่อชนิด หมวด = id ของรายการ — กดซ้ำเพื่อดึงรายการใหม่ (ไม่ทับที่ระบายไว้)
    function syncCultureLayer(kind: string, label: string) {
        const list = (p.cultures ?? []).filter(c => c.kind === kind)
        if (!list.length) return
        const id = `cult-${kind}`
        p.commit(d => {
            const cur = d.areaLayers.find(l => l.id === id)
            const have = new Set(cur?.categories.map(c => c.id))
            const fresh = list.filter(c => !have.has(c.id)).map(c => ({ id: c.id, name: c.name, color: c.color }))
            if (cur) return { ...d, areaLayers: d.areaLayers.map(l => l.id === id ? { ...l, categories: [...l.categories, ...fresh] } : l) }
            return { ...d, areaLayers: [...d.areaLayers, { id, name: label, categories: fresh, assign: {} }] }
        })
        p.onAreaView(id)
    }

    function addLayer(name: string) {
        const n = name.trim()
        if (!n) return
        const id = crypto.randomUUID()
        p.commit(d => ({ ...d, areaLayers: [...d.areaLayers, { id, name: n, categories: [], assign: {} }] }))
        p.onAreaView(id)
    }

    const views = [
        { id: "factions", label: "ฝ่าย", icon: Users },
        ...p.data.areaLayers.map(l => ({ id: l.id, label: l.name, icon: Paintbrush })),
        { id: "diplomacy", label: "การทูต", icon: Handshake },
    ]

    return (
        <div className="space-y-4">
            <div>
                <p className="mb-1.5 text-xs font-medium text-muted-foreground">มุมมองเขตบนแผนที่</p>
                <div role="radiogroup" aria-label="มุมมองเขต" className="flex flex-wrap gap-1">
                    {views.map(v => (
                        <button key={v.id} type="button" role="radio" aria-checked={p.areaView === v.id} onClick={() => p.onAreaView(v.id)}
                            className={cn("flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
                                p.areaView === v.id && "border-primary bg-primary text-primary-foreground hover:bg-primary")}>
                            <v.icon className="size-3.5" />{v.label}
                        </button>
                    ))}
                </div>
                <details className="mt-2 text-sm">
                    <summary className="cursor-pointer text-xs text-muted-foreground hover:text-foreground">+ เพิ่มชั้นระบาย</summary>
                    <div className="mt-2 flex flex-wrap gap-1">
                        {PRESETS.filter(n => !p.data.areaLayers.some(l => l.name === n)).map(n => (
                            <Button key={n} size="sm" variant="outline" className="h-7 text-xs" onClick={() => addLayer(n)}>{n}</Button>
                        ))}
                    </div>
                    {(p.cultures?.length ?? 0) > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                            {CULTURE_KINDS.filter(([k]) => p.cultures!.some(c => c.kind === k)).map(([k, label]) => (
                                <Button key={k} size="sm" variant="outline" className="h-7 text-xs" onClick={() => syncCultureLayer(k, label)}>
                                    {p.data.areaLayers.some(l => l.id === `cult-${k}`) ? `อัปเดตชั้น${label}` : `ชั้น${label}จากรายการโลก`}
                                </Button>
                            ))}
                        </div>
                    )}
                    <form className="mt-2 flex gap-2" onSubmit={e => { e.preventDefault(); addLayer(String(new FormData(e.currentTarget).get("name") ?? "")); e.currentTarget.reset() }}>
                        <Input name="name" aria-label="ชื่อชั้นระบายใหม่" placeholder="ชื่อชั้นเอง เช่น เขตอิทธิพลเวท" className="h-8" />
                        <Button size="sm" type="submit" variant="secondary" aria-label="เพิ่มชั้น"><Plus className="size-3.5" /></Button>
                    </form>
                </details>
            </div>

            {p.areaView === "factions" && <FactionView {...p} />}
            {layer && <LayerView {...p} layer={layer} />}
            {p.areaView === "diplomacy" && <DiplomacyView {...p} />}
        </div>
    )
}

function FactionView({ data, adminLabel, factions, factionColor, paintArg, onPaint }: AreasTabProps) {
    const byFaction = territoriesByFaction(data.territories)
    if (!factions.length) return <p className="text-sm text-muted-foreground">ยังไม่มีฝ่ายในเรื่อง สร้างได้ที่หน้าฝ่าย</p>
    return (
        <div className="space-y-2">
            <p className="text-xs text-muted-foreground">เลือกฝ่าย แล้วคลิก{adminLabel}บนแผนที่เพื่อใส่หรือเอาออก</p>
            <ul className="space-y-1.5">
                {factions.map((f, i) => (
                    <li key={f.id}>
                        <button type="button" aria-pressed={paintArg === f.id} onClick={() => onPaint(f.id)} className={cn(ROW, paintArg === f.id && "border-primary bg-accent")}>
                            <span aria-hidden className="size-3 shrink-0 rounded-sm" style={{ background: factionColor(f, i) }} />
                            <span className="min-w-0 flex-1 truncate">{f.name}</span>
                            <span className="text-xs text-muted-foreground">{byFaction[f.id]?.length ?? 0} {adminLabel}</span>
                            <Paintbrush className="size-3.5 text-muted-foreground" />
                        </button>
                    </li>
                ))}
            </ul>
            <EraserButton paintArg={paintArg} onPaint={onPaint} label="ลบเขตออกจากฝ่าย" />
        </div>
    )
}

function LayerView({ layer, adminLabel, paintArg, onPaint, commit, onAreaView }: AreasTabProps & { layer: AreaLayer }) {
    const counts: Record<string, number> = {}
    for (const c of Object.values(layer.assign)) counts[c] = (counts[c] ?? 0) + 1
    const edit = (fn: (l: AreaLayer) => AreaLayer) => commit(d => ({ ...d, areaLayers: d.areaLayers.map(l => l.id === layer.id ? fn(l) : l) }))
    const blurName = (current: string, save: (v: string) => void) => (e: React.FocusEvent<HTMLInputElement>) => {
        const v = e.currentTarget.value.trim()
        if (!v) e.currentTarget.value = current // ชื่อว่างไม่ได้ — คืนค่าเดิม
        else if (v !== current) save(v)
    }
    return (
        <div className="space-y-3">
            <div className="flex items-center gap-1">
                <Input key={layer.name} aria-label="ชื่อชั้น" defaultValue={layer.name} className="h-8 font-medium"
                    onBlur={blurName(layer.name, v => edit(l => ({ ...l, name: v })))} onKeyDown={e => { if (e.key === "Enter") e.currentTarget.blur() }} />
                <Button size="icon" variant="ghost" className="size-8" aria-label={`ลบชั้น ${layer.name}`} title="ลบชั้น"
                    onClick={() => {
                        commit(d => ({ ...d, areaLayers: d.areaLayers.filter(l => l.id !== layer.id) }))
                        onAreaView("factions")
                        toast(`ลบชั้น "${layer.name}" แล้ว`, { description: "กด Ctrl+Z (Mac: ⌘Z) เพื่อย้อนกลับ" })
                    }}><Trash2 className="size-3.5" /></Button>
            </div>
            {layer.categories.length === 0 && <p className="text-sm text-muted-foreground">ยังไม่มีหมวด เพิ่มหมวดแรกด้านล่าง เช่น ล้านนา อีสาน</p>}
            <ul className="space-y-1.5">
                {layer.categories.map(c => (
                    <li key={c.id} className={cn("flex items-center gap-1.5 rounded-md border px-1.5 py-1", paintArg === c.id && "border-primary bg-accent")}>
                        {/* ตัวเลือกสีของเบราว์เซอร์ — ซ่อนไว้ใต้จุดสี */}
                        <label className="relative size-5 shrink-0 cursor-pointer rounded-sm focus-within:ring-2 focus-within:ring-ring" style={{ background: c.color }} title="เปลี่ยนสี">
                            <input type="color" aria-label={`สีของ ${c.name}`} value={c.color} className="absolute inset-0 size-full cursor-pointer opacity-0"
                                onChange={e => { const color = e.currentTarget.value; edit(l => ({ ...l, categories: l.categories.map(x => x.id === c.id ? { ...x, color } : x) })) }} />
                        </label>
                        <Input key={c.name} aria-label="ชื่อหมวด" defaultValue={c.name} className="h-7 min-w-0 flex-1 border-transparent px-1.5 shadow-none hover:border-input"
                            onBlur={blurName(c.name, v => edit(l => ({ ...l, categories: l.categories.map(x => x.id === c.id ? { ...x, name: v } : x) })))}
                            onKeyDown={e => { if (e.key === "Enter") e.currentTarget.blur() }} />
                        <span className="text-xs text-muted-foreground">{counts[c.id] ?? 0}</span>
                        <Button size="icon" variant={paintArg === c.id ? "secondary" : "ghost"} className="size-7" aria-pressed={paintArg === c.id}
                            aria-label={`ระบาย ${c.name}`} title="ระบาย" onClick={() => onPaint(c.id)}><Paintbrush className="size-3.5" /></Button>
                        <Button size="icon" variant="ghost" className="size-7" aria-label={`ลบหมวด ${c.name}`} title="ลบหมวด (เขตที่ระบายไว้หายด้วย)"
                            onClick={() => edit(l => ({ ...l, categories: l.categories.filter(x => x.id !== c.id) }))}><Trash2 className="size-3.5" /></Button>
                    </li>
                ))}
            </ul>
            <form className="flex gap-2" onSubmit={e => {
                e.preventDefault()
                const name = String(new FormData(e.currentTarget).get("name") ?? "").trim()
                if (!name) return
                const id = crypto.randomUUID()
                edit(l => ({ ...l, categories: [...l.categories, { id, name, color: PALETTE[l.categories.length % PALETTE.length] }] }))
                onPaint(id) // เพิ่มแล้วระบายต่อได้ทันที
                e.currentTarget.reset()
            }}>
                <Input name="name" aria-label="ชื่อหมวดใหม่" placeholder="หมวดใหม่" className="h-8" />
                <Button size="sm" type="submit" variant="secondary" aria-label="เพิ่มหมวด"><Plus className="size-3.5" /></Button>
            </form>
            {layer.categories.length > 0 && <>
                <p className="text-xs text-muted-foreground">เลือกหมวด แล้วคลิก{adminLabel}บนแผนที่เพื่อใส่หรือเอาออก</p>
                <EraserButton paintArg={paintArg} onPaint={onPaint} label="ลบเขตออกจากชั้นนี้" />
            </>}
        </div>
    )
}

function DiplomacyView({ data, factions, factionColor, diplomacyFocus, onDiplomacyFocus }: AreasTabProps) {
    const owned = new Set(Object.values(data.territories))
    if (!owned.size) return <p className="text-sm text-muted-foreground">ยังไม่มีเขตของฝ่าย ระบายเขตในมุมมอง &quot;ฝ่าย&quot; ก่อน แล้วมุมมองนี้จะระบายสีตามความสัมพันธ์</p>
    return (
        <div className="space-y-3">
            <p className="text-xs text-muted-foreground">เลือกฝ่าย แผนที่จะระบายเขตของฝ่ายอื่นตามความสัมพันธ์กับฝ่ายนั้น (ตั้งความสัมพันธ์ได้ที่หน้าฝ่าย)</p>
            <ul role="radiogroup" aria-label="ฝ่ายที่ดู" className="space-y-1.5">
                {factions.map((f, i) => (
                    <li key={f.id}>
                        <button type="button" role="radio" aria-checked={diplomacyFocus === f.id} onClick={() => onDiplomacyFocus(f.id)}
                            className={cn(ROW, diplomacyFocus === f.id && "border-primary bg-accent")}>
                            <span aria-hidden className="size-3 shrink-0 rounded-sm" style={{ background: factionColor(f, i) }} />
                            <span className="min-w-0 flex-1 truncate">{f.name}</span>
                            {!owned.has(f.id) && <span className="text-xs text-muted-foreground">ไม่มีเขต</span>}
                        </button>
                    </li>
                ))}
            </ul>
            <ul aria-label="ความหมายของสี" className="grid grid-cols-2 gap-1 text-xs">
                {Object.values(RELATION_META).map(r => (
                    <li key={r.label} className="flex items-center gap-1.5"><span aria-hidden className="size-2.5 rounded-sm" style={{ background: r.color }} />{r.label}</li>
                ))}
                <li className="flex items-center gap-1.5"><span aria-hidden className="size-2.5 rounded-sm bg-slate-300" />ไม่มีความสัมพันธ์</li>
            </ul>
        </div>
    )
}

function EraserButton({ paintArg, onPaint, label }: { paintArg: string | null | undefined; onPaint: (id: string | null) => void; label: string }) {
    return (
        <Button size="sm" variant={paintArg === null ? "secondary" : "ghost"} aria-pressed={paintArg === null} onClick={() => onPaint(null)}>
            <Eraser className="size-3.5" /> {label}
        </Button>
    )
}
