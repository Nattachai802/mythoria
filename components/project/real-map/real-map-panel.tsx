"use client"

import { useState } from "react"
import { Crosshair, Eraser, Eye, EyeOff, MapPin, Paintbrush, Plus, Trash2, Type } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { REAL_REGIONS, inRegion, territoriesByFaction, type CanvasFeature, type FeatureKind, type LngLat, type RealMapData, type RegionKey } from "@/lib/real-map"
import { KIND_ORDER, KINDS } from "./kinds"

export type Loc = { id: string; name: string }
export type Fac = { id: string; name: string; color: string | null }
export type Draft = { kind: "area"; code: string; original: string } | { kind: "label"; from: string; at: LngLat }
export type PanelTab = "places" | "factions" | "names" | "layers"

const SWATCHES = ["#dc2626", "#ea580c", "#f59e0b", "#16a34a", "#0891b2", "#2563eb", "#7c3aed", "#db2777", "#334155"]
const FILTER_FROM = 8 // สถานที่เกินนี้แสดงช่องกรอง

type Props = {
    data: RealMapData
    status: "saved" | "saving" | "error"
    places: Loc[]
    factions: Fac[]
    factionColor: (f: Fac, i: number) => string
    adminNames: Map<string, string>
    selected: CanvasFeature | null
    freshId: string | null
    hidden: Set<FeatureKind>
    paintFaction: string | null | undefined // undefined = ไม่ได้อยู่ในโหมดระบาย
    draft: Draft | null
    tab: PanelTab
    onTab: (t: PanelTab) => void
    onRegion: (r: RegionKey) => void
    onPin: (locationId: string) => void
    onNewPlace: (name: string) => void
    onSelect: (f: CanvasFeature) => void
    onFly: (f: CanvasFeature) => void
    onUpdate: (id: string, patch: Partial<Pick<CanvasFeature, "name" | "note" | "color">>) => void
    onRemove: (id: string) => void
    onToggleLayer: (k: FeatureKind) => void
    onPaint: (factionId: string | null) => void
    onRenameMode: (kind: "label" | "area") => void
    onCommitDraft: (value: string) => void
    onCancelDraft: () => void
    onRemoveRename: (from: string) => void
    onRemoveAreaName: (code: string) => void
    onFlyTo: (at: LngLat, zoom: number) => void
}

// แผงขวาของแผนที่โลกจริง: คุณสมบัติของสิ่งที่เลือก + แท็บ สถานที่ / เขตของฝ่าย / ชื่อ / ชั้น
export function RealMapPanel(p: Props) {
    const { data } = p
    const r = REAL_REGIONS[data.region]
    const placeName = new Map(p.places.map(x => [x.id, x.name]))

    return (
        <aside aria-label="แผงแผนที่โลกจริง" className="flex w-80 shrink-0 flex-col border-l bg-background">
            <div className="flex items-center gap-2 border-b px-3 py-2">
                <Select value={data.region} onValueChange={v => p.onRegion(v as RegionKey)}>
                    <SelectTrigger size="sm" aria-label="ภูมิภาค" className="w-36"><SelectValue /></SelectTrigger>
                    <SelectContent>
                        {(Object.keys(REAL_REGIONS) as RegionKey[]).map(k => <SelectItem key={k} value={k}>{REAL_REGIONS[k].name}</SelectItem>)}
                    </SelectContent>
                </Select>
                <span role="status" className={cn("ml-auto text-xs", p.status === "error" ? "text-destructive" : "text-muted-foreground")}>
                    {p.status === "saving" ? "กำลังบันทึก…" : p.status === "error" ? "บันทึกไม่สำเร็จ" : "บันทึกแล้ว"}
                </span>
            </div>

            {p.draft && (
                <form className="space-y-2 border-b bg-muted/40 p-3" onSubmit={e => { e.preventDefault(); p.onCommitDraft(String(new FormData(e.currentTarget).get("name") ?? "")) }}>
                    <p className="text-sm">ตั้งชื่อใหม่ให้ <span className="font-medium">{p.draft.kind === "area" ? p.draft.original : p.draft.from}</span></p>
                    <Input name="name" autoFocus aria-label="ชื่อในเรื่อง"
                        defaultValue={p.draft.kind === "area" ? data.areaNames[p.draft.code] ?? "" : data.renames.find(x => x.from === (p.draft as { from: string }).from)?.to ?? ""}
                        placeholder="ชื่อในเรื่อง (เว้นว่าง = ใช้ชื่อจริง)" />
                    <div className="flex gap-2">
                        <Button size="sm" type="submit">ตกลง</Button>
                        <Button size="sm" type="button" variant="ghost" onClick={p.onCancelDraft}>ยกเลิก</Button>
                    </div>
                </form>
            )}

            {p.selected && <FeatureCard key={p.selected.id} f={p.selected} placeName={placeName} {...p} />}

            <Tabs value={p.tab} onValueChange={v => p.onTab(v as PanelTab)} className="min-h-0 flex-1 gap-0">
                <TabsList className="mx-3 mt-2 grid grid-cols-4">
                    <TabsTrigger value="places">สถานที่</TabsTrigger>
                    <TabsTrigger value="factions">ฝ่าย</TabsTrigger>
                    <TabsTrigger value="names">ชื่อ</TabsTrigger>
                    <TabsTrigger value="layers">ชั้น</TabsTrigger>
                </TabsList>
                <TabsContent value="places" className="min-h-0 overflow-y-auto p-3"><PlacesTab {...p} /></TabsContent>
                <TabsContent value="factions" className="min-h-0 overflow-y-auto p-3"><FactionsTab {...p} /></TabsContent>
                <TabsContent value="names" className="min-h-0 overflow-y-auto p-3"><NamesTab {...p} /></TabsContent>
                <TabsContent value="layers" className="min-h-0 overflow-y-auto p-3"><LayersTab {...p} placeName={placeName} /></TabsContent>
            </Tabs>
            <p className="border-t px-3 py-2 text-xs text-muted-foreground">บันทึกอัตโนมัติ · {r.name}</p>
        </aside>
    )
}

// คุณสมบัติของสิ่งที่เลือก — ช่องข้อความบันทึกตอนออกจากช่อง (ไม่ใช่ทุกตัวอักษร) ย้อนกลับจึงย้อนทีละการแก้
function FeatureCard({ f, placeName, freshId, onUpdate, onRemove, onFly }: Props & { f: CanvasFeature; placeName: Map<string, string> }) {
    const meta = KINDS[f.kind]
    const commit = (key: "name" | "note") => (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const v = e.currentTarget.value.trim()
        if (v !== (f[key] ?? "")) onUpdate(f.id, { [key]: v })
    }
    const color = f.color ?? KINDS[f.kind].color
    return (
        <section aria-label="สิ่งที่เลือก" className="space-y-2.5 border-b p-3">
            <div className="flex items-center gap-2">
                <meta.icon className="size-4 text-muted-foreground" />
                <p className="text-xs font-medium text-muted-foreground">{meta.label}</p>
                <div className="ml-auto flex">
                    <Button size="icon" variant="ghost" className="size-7" aria-label="ไปที่" title="ไปที่" onClick={() => onFly(f)}><Crosshair className="size-3.5" /></Button>
                    <Button size="icon" variant="ghost" className="size-7" aria-label="ลบ (Delete)" title="ลบ (Delete)" onClick={() => onRemove(f.id)}><Trash2 className="size-3.5" /></Button>
                </div>
            </div>
            {f.kind === "place"
                ? <p className="text-sm font-medium">{placeName.get(f.locationId!) ?? "สถานที่ที่ถูกลบไปแล้ว"}</p>
                : <Input aria-label="ชื่อ" defaultValue={f.name ?? ""} placeholder={f.kind === "text" ? "ข้อความบนแผนที่" : "ชื่อ (ไม่ใส่ก็ได้)"} className="h-8"
                    autoFocus={f.id === freshId} onFocus={e => e.currentTarget.select()} onBlur={commit("name")}
                    onKeyDown={e => { if (e.key === "Enter") e.currentTarget.blur() }} />}
            <Textarea aria-label="โน้ต" defaultValue={f.note ?? ""} placeholder="โน้ต" rows={2} className="min-h-0 text-sm" onBlur={commit("note")} />
            <div role="radiogroup" aria-label="สี" className="flex flex-wrap gap-1.5">
                {SWATCHES.map(c => (
                    <button key={c} type="button" role="radio" aria-checked={c === color} aria-label={`สี ${c}`} onClick={() => onUpdate(f.id, { color: c })}
                        className={cn("size-6 rounded-full outline-none ring-offset-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring", c === color && "ring-2 ring-foreground")}
                        style={{ background: c }} />
                ))}
            </div>
        </section>
    )
}

function PlacesTab({ data, places, onPin, onNewPlace, onSelect }: Props) {
    const [q, setQ] = useState("")
    const pinOf = new Map(data.features.filter(f => f.kind === "place").map(f => [f.locationId!, f]))
    const needle = q.trim().toLowerCase()
    // ปักแล้วขึ้นก่อน — มักเป็นที่ที่กำลังทำงานด้วย
    const list = places.filter(x => !needle || x.name.toLowerCase().includes(needle))
        .sort((a, b) => Number(pinOf.has(b.id)) - Number(pinOf.has(a.id)))
    return (
        <div className="space-y-3">
            <form className="flex gap-2" onSubmit={e => {
                e.preventDefault()
                const name = String(new FormData(e.currentTarget).get("name") ?? "").trim()
                if (name) { onNewPlace(name); e.currentTarget.reset() }
            }}>
                <Input name="name" aria-label="ชื่อสถานที่ใหม่" placeholder="สถานที่ใหม่ (เช่น บ้านพระเอก)" className="h-8" />
                <Button size="sm" type="submit" variant="secondary" aria-label="สร้างแล้ววางบนแผนที่" title="ตั้งชื่อแล้วคลิกบนแผนที่เพื่อวาง"><Plus className="size-3.5" /></Button>
            </form>
            {places.length > FILTER_FROM && <Input value={q} onChange={e => setQ(e.target.value)} aria-label="กรองสถานที่" placeholder={`กรอง ${places.length} สถานที่`} className="h-8" />}
            {places.length === 0 && <p className="text-sm text-muted-foreground">ยังไม่มีสถานที่ในเรื่อง สร้างจากช่องด้านบนได้</p>}
            <ul className="space-y-1.5">
                {list.map(x => {
                    const pin = pinOf.get(x.id)
                    const away = pin && !inRegion(data.region, pin.geometry.coordinates as LngLat)
                    return (
                        <li key={x.id} className="flex items-center gap-1 rounded-md border px-2 py-1">
                            <MapPin className={cn("size-3.5 shrink-0", pin && !away ? "text-amber-500" : "text-muted-foreground/40")} />
                            <span className="min-w-0 flex-1 truncate text-sm">{x.name}</span>
                            {away && <span className="text-xs text-muted-foreground">นอกแผนที่นี้</span>}
                            {pin && !away && <Button size="icon" variant="ghost" className="size-7" aria-label={`เลือก ${x.name}`} title="เลือกและไปที่หมุด" onClick={() => onSelect(pin)}><Crosshair className="size-3.5" /></Button>}
                            <Button size="sm" variant="ghost" className="h-7 px-2 text-xs" onClick={() => onPin(x.id)}>{pin ? "ย้าย" : "ปักหมุด"}</Button>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}

function FactionsTab({ data, factions, factionColor, paintFaction, onPaint }: Props) {
    const r = REAL_REGIONS[data.region]
    const byFaction = territoriesByFaction(data.territories)
    if (!factions.length) return <p className="text-sm text-muted-foreground">ยังไม่มีฝ่ายในเรื่อง สร้างได้ที่หน้าฝ่าย</p>
    return (
        <div className="space-y-3">
            <p className="text-xs text-muted-foreground">เลือกฝ่าย แล้วคลิก{r.adminLabel}บนแผนที่เพื่อใส่หรือเอาออก</p>
            <ul className="space-y-1.5">
                {factions.map((f, i) => {
                    const active = paintFaction === f.id
                    return (
                        <li key={f.id}>
                            <button type="button" aria-pressed={active} onClick={() => onPaint(f.id)}
                                className={cn("flex w-full items-center gap-2 rounded-md border px-2 py-1.5 text-left text-sm outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring", active && "border-primary bg-accent")}>
                                <span aria-hidden className="size-3 shrink-0 rounded-sm" style={{ background: factionColor(f, i) }} />
                                <span className="min-w-0 flex-1 truncate">{f.name}</span>
                                <span className="text-xs text-muted-foreground">{byFaction[f.id]?.length ?? 0} {r.adminLabel}</span>
                                <Paintbrush className="size-3.5 text-muted-foreground" />
                            </button>
                        </li>
                    )
                })}
            </ul>
            <Button size="sm" variant={paintFaction === null ? "secondary" : "ghost"} onClick={() => onPaint(null)} aria-pressed={paintFaction === null}>
                <Eraser className="size-3.5" /> ลบเขตออกจากฝ่าย
            </Button>
        </div>
    )
}

function NamesTab({ data, adminNames, onRenameMode, onRemoveRename, onRemoveAreaName, onFlyTo }: Props) {
    const r = REAL_REGIONS[data.region]
    const areas = Object.entries(data.areaNames)
    return (
        <div className="space-y-4">
            <div className="space-y-2">
                <Button size="sm" variant="secondary" className="w-full" onClick={() => onRenameMode("label")}><Type className="size-3.5" /> เปลี่ยนชื่อเมือง/สถานที่บนแผนที่</Button>
                <Button size="sm" variant="secondary" className="w-full" onClick={() => onRenameMode("area")}><Type className="size-3.5" /> ตั้งชื่อ{r.adminLabel}ในเรื่อง</Button>
            </div>
            {data.renames.length + areas.length === 0 && <p className="text-sm text-muted-foreground">ยังไม่ได้เปลี่ยนชื่ออะไร</p>}
            <ul className="space-y-1.5 text-sm">
                {data.renames.map(x => (
                    <li key={x.from} className="flex items-center gap-1">
                        <button type="button" className="min-w-0 flex-1 truncate rounded-sm text-left outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring" onClick={() => onFlyTo(x.at, 11)}>
                            <span className="text-muted-foreground line-through">{x.from}</span> → {x.to}
                        </button>
                        <Button size="icon" variant="ghost" className="size-7" aria-label={`ใช้ชื่อจริง ${x.from}`} title="ใช้ชื่อจริง" onClick={() => onRemoveRename(x.from)}><Trash2 className="size-3.5" /></Button>
                    </li>
                ))}
                {areas.map(([code, name]) => {
                    const real = adminNames.get(code) ?? r.adminLabel
                    return (
                        <li key={code} className="flex items-center gap-1">
                            <span className="min-w-0 flex-1 truncate"><span className="text-muted-foreground line-through">{real}</span> → {name}</span>
                            <Button size="icon" variant="ghost" className="size-7" aria-label={`ใช้ชื่อจริง ${real}`} title="ใช้ชื่อจริง" onClick={() => onRemoveAreaName(code)}><Trash2 className="size-3.5" /></Button>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}

function LayersTab({ data, hidden, onToggleLayer, onSelect, placeName }: Props & { placeName: Map<string, string> }) {
    return (
        <div className="space-y-3">
            {KIND_ORDER.map(k => {
                const items = data.features.filter(f => f.kind === k && inRegion(data.region, centerish(f)))
                const off = hidden.has(k)
                const meta = KINDS[k]
                return (
                    <section key={k} aria-label={meta.label}>
                        <div className="flex items-center gap-2 px-1">
                            <meta.icon className="size-4 text-muted-foreground" />
                            <span className="flex-1 text-sm font-medium">{meta.label}</span>
                            <span className="text-xs text-muted-foreground">{items.length}</span>
                            <Button size="icon" variant="ghost" className="size-7" aria-pressed={!off} aria-label={off ? `แสดง${meta.label}` : `ซ่อน${meta.label}`}
                                title={off ? "แสดง" : "ซ่อน"} onClick={() => onToggleLayer(k)}>
                                {off ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                            </Button>
                        </div>
                        {!off && items.length > 0 && (
                            <ul className="mt-1 space-y-0.5">
                                {items.map(f => (
                                    <li key={f.id}>
                                        <button type="button" onClick={() => onSelect(f)}
                                            className="flex w-full items-center gap-2 rounded-sm px-2 py-1 text-left text-sm outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring">
                                            <span aria-hidden className="size-2.5 shrink-0 rounded-full" style={{ background: f.color ?? KINDS[f.kind].color }} />
                                            <span className={cn("truncate", !(f.name || f.locationId) && "text-muted-foreground")}>
                                                {f.kind === "place" ? placeName.get(f.locationId!) ?? "สถานที่ที่ถูกลบไปแล้ว" : f.name || "(ไม่มีชื่อ)"}
                                            </span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                )
            })}
            <p className="text-xs text-muted-foreground">ซ่อนชั้นแล้วข้อมูลยังอยู่ครบ แค่ไม่แสดงและแก้ไม่ได้</p>
        </div>
    )
}

const centerish = (f: CanvasFeature): LngLat => {
    const g = f.geometry
    return g.type === "Point" ? g.coordinates : g.type === "LineString" ? g.coordinates[0] : g.coordinates[0][0]
}
