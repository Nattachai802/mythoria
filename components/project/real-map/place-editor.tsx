"use client"

import { useState } from "react"
import Link from "next/link"
import { Trash2 } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { EditLocationDialog } from "@/components/project/location/edit-location-dialog"
import type { Location } from "@/db/schema"
import { createLocationConnection, deleteLocationConnection, updateLocationConnection } from "@/server/location-connections"
import { getLocationById, updateLocation, updateSettlement, validateLocationDepth } from "@/server/locations"
import { happensIn, startedBy } from "@/lib/real-map"
import type { ConnLink, Fac, Loc, StoryRefs } from "./real-map-panel"

const SELECT = "h-8 w-full rounded-md border bg-background px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
const TYPES: [string, string][] = [
    ["realm", "มิติ/อาณาจักรเหนือโลก"], ["country", "ประเทศ"], ["city", "เมือง"], ["village", "หมู่บ้าน"], ["building", "อาคาร"],
    ["forest", "ป่า"], ["mountain", "ภูเขา"], ["ocean", "ทะเล"], ["desert", "ทะเลทราย"], ["dungeon", "ดันเจี้ยน"], ["cave", "ถ้ำ"],
]
const SIZES: [string, string][] = [["", "ไม่ระบุ"], ["village", "หมู่บ้าน"], ["town", "เมืองเล็ก"], ["city", "เมือง"], ["metropolis", "มหานคร"]]
const UNITS: [string, string][] = [["hours", "ชั่วโมง"], ["days", "วัน"], ["weeks", "สัปดาห์"]]
const METHODS: [string, string][] = [["walk", "เดิน"], ["horse", "ม้า"], ["carriage", "รถม้า"], ["teleport", "เทเลพอร์ต"], ["custom", "อื่น ๆ"]]
const label = (list: [string, string][], k?: string | null) => list.find(([v]) => v === k)?.[1] ?? k ?? ""

type Props = {
    novelId: string
    loc?: Loc
    places: Loc[]
    factions: Fac[]
    story: StoryRefs
    era: string | null
    rank: Map<string, number>
    onPatch: (id: string, patch: Partial<Loc>) => void
    onCapitals: (locationId: string, next: StoryRefs["capitals"]) => void
    onLinks: (next: ConnLink[]) => void
}

/** ตัวแก้สถานที่ในแผงขวาของแผนที่ — แก้แล้วบันทึกทันทีลงตาราง locations ที่เดียวกับหน้าสร้างโลก */
export function PlaceEditor(p: Props) {
    const { loc, story } = p
    const [full, setFull] = useState<Location | null>(null)
    if (!loc) return <p className="text-sm font-medium">สถานที่ที่ถูกลบไปแล้ว</p>

    // ลูกหลานของสถานที่นี้ — เลือกเป็นพ่อแม่ไม่ได้ (วนลูป)
    const below = new Set<string>()
    const walk = (id: string) => p.places.filter(x => x.parentId === id).forEach(c => { if (!below.has(c.id)) { below.add(c.id); walk(c.id) } })
    walk(loc.id)
    const parents = p.places.filter(x => x.id !== loc.id && !below.has(x.id))

    async function save(patch: Partial<Loc>, server: Parameters<typeof updateLocation>[1]) {
        const r = await updateLocation(loc!.id, server)
        if (!r.success) { toast.error("บันทึกไม่สำเร็จ", { description: r.error }); return false }
        p.onPatch(loc!.id, patch)
        return true
    }

    const capitalIds = story.capitals.filter(c => c.locationId === loc.id).map(c => c.factionId)
    async function setCapitals(next: string[], size: string | null = loc!.settlementSize ?? null) {
        const r = await updateSettlement(loc!.id, { size, capitalOf: next })
        if (!r.success) { toast.error("บันทึกไม่สำเร็จ", { description: r.error }); return }
        p.onPatch(loc!.id, { settlementSize: size })
        p.onCapitals(loc!.id, next.flatMap(id => { const f = p.factions.find(x => x.id === id); return f ? [{ locationId: loc!.id, factionId: f.id, factionName: f.name }] : [] }))
    }

    async function changeParent(v: string) {
        const next = v || null
        if (next) {
            const check = await validateLocationDepth(next)
            if (!check.valid) { toast.error("ซ้อนสถานที่ลึกเกินไป", { description: check.error }); return false }
        }
        return save({ parentId: next }, { parentLocationId: next })
    }

    async function openFull() {
        const r = await getLocationById(loc!.id)
        if (r.success && r.data) setFull(r.data as Location)
        else toast.error("เปิดฟอร์มเต็มไม่ได้")
    }
    async function closeFull() {
        setFull(null)
        const r = await getLocationById(loc!.id) // ฟอร์มเต็มแก้ได้หลายช่อง — อ่านค่าล่าสุดกลับมาให้แผนที่ตรงกัน
        const d = r.success ? r.data as Location | undefined : undefined
        if (d) p.onPatch(loc!.id, { name: d.name, type: d.type, description: d.description, parentId: d.parentLocationId })
    }

    const lore = story.lore.filter(l => l.locationId === loc.id && startedBy(l.eraId, p.era, p.rank))
    const scenes = story.scenes.filter(s => s.locationId === loc.id && happensIn(s.eraId, p.era))
    const creatures = story.creatures.filter(c => c.locationId === loc.id)
    const things = story.things.filter(t => t.locationId === loc.id)

    return (
        <div className="space-y-2.5">
            <Input key={loc.id + loc.name} aria-label="ชื่อสถานที่" defaultValue={loc.name} className="h-8 font-medium"
                onBlur={e => { const v = e.currentTarget.value.trim(); if (!v) { e.currentTarget.value = loc.name; return } if (v !== loc.name) void save({ name: v }, { name: v }) }}
                onKeyDown={e => { if (e.key === "Enter") e.currentTarget.blur() }} />
            <div className="grid grid-cols-2 gap-2">
                <Field label="ประเภท">
                    <select className={SELECT} value={loc.type ?? ""} onChange={e => void save({ type: e.target.value }, { type: e.target.value })}>
                        {!TYPES.some(([k]) => k === loc.type) && <option value={loc.type ?? ""}>{loc.type || "ไม่ระบุ"}</option>}
                        {TYPES.map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                    </select>
                </Field>
                <Field label="ขนาดชุมชน">
                    <select className={SELECT} value={loc.settlementSize ?? ""} onChange={e => void setCapitals(capitalIds, e.target.value || null)}>
                        {SIZES.map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                    </select>
                </Field>
            </div>
            <Field label="อยู่ภายใต้">
                <select className={SELECT} value={loc.parentId ?? ""} onChange={e => void changeParent(e.target.value)}>
                    <option value="">— ไม่มี —</option>
                    {parents.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}
                </select>
            </Field>
            {story.eras.length > 0 && (
                <Field label="เกิดตั้งแต่ยุค">
                    <select className={SELECT} value={loc.fromEraId ?? ""} onChange={e => void save({ fromEraId: e.target.value || null }, { fromEraId: e.target.value || null })}>
                        <option value="">มีมาตั้งแต่ต้น</option>
                        {story.eras.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}
                    </select>
                </Field>
            )}
            <Field label="คำอธิบาย">
                <Textarea key={loc.id + "d"} defaultValue={loc.description ?? ""} rows={3} className="min-h-0 text-sm" placeholder="สถานที่นี้เป็นอย่างไร"
                    onBlur={e => { const v = e.currentTarget.value; if (v !== (loc.description ?? "")) void save({ description: v }, { description: v }) }} />
            </Field>

            {p.factions.length > 0 && (
                <fieldset className="space-y-1">
                    <legend className="text-xs text-muted-foreground">★ เมืองหลวงของ</legend>
                    {p.factions.map(f => (
                        <label key={f.id} className="flex min-h-7 items-center gap-2 text-sm">
                            <input type="checkbox" className="size-4" checked={capitalIds.includes(f.id)}
                                onChange={e => void setCapitals(e.target.checked ? [...capitalIds, f.id] : capitalIds.filter(x => x !== f.id))} />
                            {f.name}
                        </label>
                    ))}
                </fieldset>
            )}

            <Connections {...p} loc={loc} />

            <List label={p.era ? "ตำนาน (ถึงยุคที่เลือก)" : "ตำนานของที่นี่"} rows={lore.map(l => ({ id: l.id, text: l.title }))} />
            <List label={p.era ? "ฉากที่เกิดในยุคนี้" : "ฉากที่เกิดที่นี่"} rows={scenes.map(s => ({ id: s.id, text: s.title }))} />
            <List label="พบที่นี่" rows={creatures.map(c => ({ id: c.id, text: c.name }))} />
            <List label="สิ่งของที่นี่" rows={things.map(t => ({ id: t.id, text: t.owner ? `${t.name} (อยู่กับ ${t.owner})` : t.name }))} />

            <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-xs">
                <button type="button" className="underline-offset-2 hover:underline" onClick={() => void openFull()}>แก้ละเอียด (บรรยากาศ ความลับ ฯลฯ)</button>
                <Link href={`/dashboard/project/${p.novelId}/locations/${loc.id}`} className="underline-offset-2 hover:underline">เปิดหน้าสถานที่ →</Link>
            </div>
            {full && <EditLocationDialog location={full} open onOpenChange={o => { if (!o) void closeFull() }} />}
        </div>
    )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
    return <label className="block space-y-1"><span className="text-xs text-muted-foreground">{label}</span>{children}</label>
}

const LIST_SHOWN = 6 // ponytail: สถานที่หนึ่งมีของ/ฉากเป็นสิบ โชว์หกก่อน — ที่เหลือดูในหน้าสถานที่

function List({ label, rows }: { label: string; rows: { id: string; text: string }[] }) {
    if (!rows.length) return null
    return (
        <div>
            <p className="text-xs text-muted-foreground">{label}</p>
            <ul className="list-disc pl-5 text-sm">
                {rows.slice(0, LIST_SHOWN).map(r => <li key={r.id}>{r.text}</li>)}
                {rows.length > LIST_SHOWN && <li className="list-none text-xs text-muted-foreground">และอีก {rows.length - LIST_SHOWN} รายการ</li>}
            </ul>
        </div>
    )
}

// เส้นเชื่อมสถานที่ + เวลาเดินทาง — ทางเดียวที่แก้ได้นอกกราฟเดิมของหน้าสร้างโลก
function Connections({ novelId, loc, places, story, onLinks }: Props & { loc: Loc }) {
    const [target, setTarget] = useState("")
    const [time, setTime] = useState("")
    const [unit, setUnit] = useState("days")
    const [method, setMethod] = useState("walk")
    const [busy, setBusy] = useState(false)
    const name = (id: string) => places.find(x => x.id === id)?.name ?? "(ถูกลบ)"
    const mine = story.links.filter(l => l.source === loc.id || l.target === loc.id)
    const linked = new Set(mine.flatMap(l => [l.source, l.target]))
    const options = places.filter(x => x.id !== loc.id && !linked.has(x.id))

    async function add() {
        if (!target || busy) return
        setBusy(true)
        const r = await createLocationConnection({ sourceLocationId: loc.id, targetLocationId: target, connectionType: "path", isBidirectional: true, novelId })
        if (!r.success || !r.data) { toast.error("เชื่อมไม่สำเร็จ", { description: r.error }); setBusy(false); return }
        const t = Number(time)
        const hasTime = time.trim() !== "" && Number.isFinite(t) && t >= 0
        const travel = { travelTime: hasTime ? Math.round(t) : null, travelTimeUnit: unit, travelMethod: method }
        if (hasTime) await updateLocationConnection(r.data.id, travel, novelId)
        onLinks([...story.links, { id: r.data.id, source: loc.id, target, label: null, ...travel }])
        setTarget(""); setTime(""); setBusy(false)
    }

    async function remove(id: string) {
        const r = await deleteLocationConnection(id, novelId)
        if (!r.success) { toast.error("ลบเส้นเชื่อมไม่สำเร็จ", { description: r.error }); return }
        onLinks(story.links.filter(l => l.id !== id))
    }

    return (
        <div className="space-y-1.5">
            <p className="text-xs text-muted-foreground">เส้นเชื่อมไปสถานที่อื่น</p>
            {mine.length === 0 && <p className="text-xs text-muted-foreground">ยังไม่มี</p>}
            <ul className="space-y-1 text-sm">
                {mine.map(l => (
                    <li key={l.id} className="flex items-center gap-1">
                        <span className="min-w-0 flex-1 truncate">{name(l.source === loc.id ? l.target : l.source)}
                            {l.travelTime != null && <span className="text-muted-foreground"> · {l.travelTime} {label(UNITS, l.travelTimeUnit)} · {label(METHODS, l.travelMethod)}</span>}
                        </span>
                        <Button size="icon" variant="ghost" className="size-7" aria-label="ลบเส้นเชื่อม" onClick={() => void remove(l.id)}><Trash2 className="size-3.5" /></Button>
                    </li>
                ))}
            </ul>
            {options.length > 0 && (
                <div className="space-y-1.5 rounded-md border p-2">
                    <select className={SELECT} value={target} onChange={e => setTarget(e.target.value)} aria-label="เชื่อมไปที่">
                        <option value="">เชื่อมไปที่…</option>
                        {options.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}
                    </select>
                    {target && (
                        <div className="flex gap-1.5">
                            <Input value={time} onChange={e => setTime(e.target.value)} inputMode="numeric" aria-label="เวลาเดินทาง" placeholder="เวลา" className="h-8 w-16" />
                            <select className={SELECT} value={unit} onChange={e => setUnit(e.target.value)} aria-label="หน่วยเวลา">{UNITS.map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
                            <select className={SELECT} value={method} onChange={e => setMethod(e.target.value)} aria-label="วิธีเดินทาง">{METHODS.map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
                        </div>
                    )}
                    {target && <Button size="sm" variant="secondary" className="w-full" disabled={busy} onClick={() => void add()}>เพิ่มเส้นเชื่อม</Button>}
                </div>
            )}
        </div>
    )
}
