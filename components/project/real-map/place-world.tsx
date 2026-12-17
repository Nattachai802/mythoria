"use client"

import { useState } from "react"
import { Plus, X } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
    addCreatureToLocation, addCultureToLocation, addItemToLocation, addLoreFromMap,
    removeCreatureFromLocation, removeCultureFromLocation, removeItemFromLocation,
} from "@/server/location-world"
import { startedBy } from "@/lib/real-map"
import type { Loc, StoryRefs } from "./real-map-panel"

const SELECT = "h-8 w-full rounded-md border bg-background px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
const POP: [string, string][] = [["few", "น้อย"], ["some", "ปานกลาง"], ["many", "มาก"], ["swarm", "ฝูงใหญ่"], ["dominant", "ครอบงำพื้นที่"]]
const KIND: [string, string][] = [["language", "ภาษา"], ["culture", "วัฒนธรรม"], ["religion", "ศาสนา"]]
const kindLabel = (k: string) => KIND.find(([v]) => v === k)?.[1] ?? k
const SHOWN = 6 // ponytail: สถานที่หนึ่งมีของเป็นสิบ โชว์หกก่อน

type Props = {
    loc: Loc
    story: StoryRefs
    era: string | null
    rank: Map<string, number>
    onStory: (fn: (s: StoryRefs) => StoryRefs) => void
}

/** สิ่งมีชีวิต / ของ / lore / ภาษา-วัฒนธรรม-ศาสนา ของสถานที่ — สร้างหรือผูกได้จากแผงนี้เลย */
export function PlaceWorld({ loc, story, era, rank, onStory }: Props) {
    const creatures = story.creatures.filter(c => c.locationId === loc.id)
    const things = story.things.filter(t => t.locationId === loc.id)
    const lore = story.lore.filter(l => l.locationId === loc.id && startedBy(l.eraId, era, rank))
    const world = story.worldLore.filter(l => startedBy(l.eraId, era, rank))
    const mine = story.locCultures.filter(x => x.locationId === loc.id).flatMap(x => story.cultures.find(c => c.id === x.cultureId) ?? [])

    const fail = (r: { success: boolean; error?: string }) => { if (!r.success) toast.error("ไม่สำเร็จ", { description: r.error }); return !r.success }

    return (
        <div className="space-y-3 pt-1">
            <Section title="ภาษา / วัฒนธรรม / ศาสนา" rows={mine.map(c => ({ id: c.id, text: `${kindLabel(c.kind)}: ${c.name}`, color: c.color, title: c.description ?? undefined }))}
                onRemove={async id => {
                    const r = await removeCultureFromLocation(loc.id, id)
                    if (!fail(r)) onStory(s => ({ ...s, locCultures: s.locCultures.filter(x => !(x.locationId === loc.id && x.cultureId === id)) }))
                }}>
                <CultureAdd loc={loc} story={story} mineIds={new Set(mine.map(c => c.id))} fail={fail} onStory={onStory} />
            </Section>

            <Section title="สิ่งมีชีวิต" rows={creatures.map(c => ({ id: c.linkId, text: `${c.name}${c.population ? ` · ${POP.find(([k]) => k === c.population)?.[1] ?? c.population}` : ""}` }))}
                onRemove={async linkId => {
                    const r = await removeCreatureFromLocation(linkId)
                    if (!fail(r)) onStory(s => ({ ...s, creatures: s.creatures.filter(c => c.linkId !== linkId) }))
                }}>
                <CreatureAdd loc={loc} story={story} here={new Set(creatures.map(c => c.id))} fail={fail} onStory={onStory} />
            </Section>

            <Section title="สิ่งของที่นี่" rows={things.map(t => ({ id: t.id, text: t.owner ? `${t.name} (อยู่กับ ${t.owner})` : t.name }))}
                onRemove={async id => {
                    const r = await removeItemFromLocation(id)
                    if (!fail(r)) onStory(s => ({ ...s, things: s.things.filter(t => t.id !== id), itemOptions: s.itemOptions.map(i => i.id === id ? { ...i, locationId: null } : i) }))
                }}>
                <ItemAdd loc={loc} story={story} fail={fail} onStory={onStory} />
            </Section>

            <Section title={era ? "Lore ของที่นี่ (ถึงยุคที่เลือก)" : "Lore ของที่นี่"} rows={lore.map(l => ({ id: l.id, text: l.title }))}>
                <LoreAdd loc={loc} era={era} scope="location" fail={fail} onStory={onStory} />
            </Section>

            <Section title={era ? "Lore ของโลก (ถึงยุคที่เลือก)" : "Lore ของโลก"} rows={world.map(l => ({ id: l.id, text: l.title }))}>
                <LoreAdd loc={loc} era={era} scope="world" fail={fail} onStory={onStory} />
            </Section>
        </div>
    )
}

type Row = { id: string; text: string; color?: string; title?: string }

function Section({ title, rows, onRemove, children }: { title: string; rows: Row[]; onRemove?: (id: string) => void; children: React.ReactNode }) {
    const [open, setOpen] = useState(false)
    return (
        <div className="border-t pt-3">
            <div className="flex items-center gap-1">
                <p className="flex-1 text-sm font-medium">{title}{rows.length > 0 && <span className="ml-1.5 text-xs font-normal tabular-nums text-muted-foreground">{rows.length}</span>}</p>
                <Button size="icon" variant="ghost" className="size-7" aria-expanded={open} aria-label={`เพิ่ม ${title}`} title="เพิ่ม" onClick={() => setOpen(v => !v)}>
                    {open ? <X className="size-3.5" /> : <Plus className="size-3.5" />}
                </Button>
            </div>
            {rows.length > 0 && (
                <ul className="space-y-0.5 text-sm">
                    {rows.slice(0, SHOWN).map(r => (
                        <li key={r.id} title={r.title} className="flex items-center gap-1.5">
                            {r.color && <span aria-hidden className="size-2.5 shrink-0 rounded-full" style={{ background: r.color }} />}
                            <span className="min-w-0 flex-1 truncate">{r.text}</span>
                            {onRemove && <Button size="icon" variant="ghost" className="size-6 shrink-0" aria-label={`เอา ${r.text} ออกจากที่นี่`} title="เอาออกจากที่นี่ (ไม่ลบ)" onClick={() => onRemove(r.id)}><X className="size-3" /></Button>}
                        </li>
                    ))}
                    {rows.length > SHOWN && <li className="text-xs text-muted-foreground">และอีก {rows.length - SHOWN} รายการ</li>}
                </ul>
            )}
            {open && <div className="mt-1.5 space-y-1.5 rounded-md border p-2">{children}</div>}
        </div>
    )
}

type Fail = (r: { success: boolean; error?: string }) => boolean
type AddProps = { loc: Loc; story: StoryRefs; fail: Fail; onStory: Props["onStory"] }

function CreatureAdd({ loc, story, here, fail, onStory }: AddProps & { here: Set<string> }) {
    const [pick, setPick] = useState("")
    const [name, setName] = useState("")
    const [pop, setPop] = useState("few")
    const [busy, setBusy] = useState(false)
    const options = story.entityOptions.filter(e => !here.has(e.id))
    async function add() {
        if (busy || (!pick && !name.trim())) return
        setBusy(true)
        const r = await addCreatureToLocation({ locationId: loc.id, entityId: pick || undefined, name, population: pop })
        setBusy(false)
        if (fail(r) || !r.success) return
        const d = r.data
        onStory(s => ({
            ...s, creatures: [...s.creatures, { linkId: d.linkId, id: d.id, name: d.name, type: d.type, locationId: d.locationId, population: d.population }],
            entityOptions: s.entityOptions.some(e => e.id === d.id) ? s.entityOptions : [...s.entityOptions, { id: d.id, name: d.name, type: d.type }],
        }))
        setPick(""); setName("")
    }
    return (
        <>
            {options.length > 0 && (
                <select className={SELECT} value={pick} onChange={e => { setPick(e.target.value); if (e.target.value) setName("") }} aria-label="เลือกสิ่งมีชีวิตที่มีอยู่">
                    <option value="">ผูกตัวที่มีอยู่…</option>
                    {options.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                </select>
            )}
            {!pick && <Input value={name} onChange={e => setName(e.target.value)} aria-label="ชื่อสิ่งมีชีวิตใหม่" placeholder="หรือสร้างใหม่ (ชื่อ)" className="h-8" />}
            <select className={SELECT} value={pop} onChange={e => setPop(e.target.value)} aria-label="จำนวนที่พบ">{POP.map(([k, v]) => <option key={k} value={k}>พบ: {v}</option>)}</select>
            <Button size="sm" variant="secondary" className="w-full" disabled={busy || (!pick && !name.trim())} onClick={() => void add()}>เพิ่มสิ่งมีชีวิต</Button>
        </>
    )
}

function ItemAdd({ loc, story, fail, onStory }: AddProps) {
    const [pick, setPick] = useState("")
    const [name, setName] = useState("")
    const [busy, setBusy] = useState(false)
    const options = story.itemOptions.filter(i => i.locationId !== loc.id)
    async function add() {
        if (busy || (!pick && !name.trim())) return
        setBusy(true)
        const r = await addItemToLocation({ locationId: loc.id, itemId: pick || undefined, name })
        setBusy(false)
        if (fail(r) || !r.success) return
        const d = r.data
        onStory(s => ({
            ...s, things: [...s.things.filter(t => t.id !== d.id), { id: d.id, name: d.name, type: d.type, locationId: d.locationId, owner: null }],
            itemOptions: s.itemOptions.some(i => i.id === d.id) ? s.itemOptions.map(i => i.id === d.id ? { ...i, locationId: d.locationId } : i) : [...s.itemOptions, { id: d.id, name: d.name, locationId: d.locationId }],
        }))
        setPick(""); setName("")
    }
    return (
        <>
            {options.length > 0 && (
                <select className={SELECT} value={pick} onChange={e => { setPick(e.target.value); if (e.target.value) setName("") }} aria-label="เลือกของที่มีอยู่">
                    <option value="">ย้ายของที่มีมาไว้ที่นี่…</option>
                    {options.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
                </select>
            )}
            {!pick && <Input value={name} onChange={e => setName(e.target.value)} aria-label="ชื่อของใหม่" placeholder="หรือสร้างใหม่ (ชื่อ)" className="h-8" />}
            <Button size="sm" variant="secondary" className="w-full" disabled={busy || (!pick && !name.trim())} onClick={() => void add()}>วางของที่นี่</Button>
        </>
    )
}

function LoreAdd({ loc, era, scope, fail, onStory }: { loc: Loc; era: string | null; scope: "world" | "location"; fail: Fail; onStory: Props["onStory"] }) {
    const [title, setTitle] = useState("")
    const [content, setContent] = useState("")
    const [busy, setBusy] = useState(false)
    async function add() {
        if (busy || !title.trim()) return
        setBusy(true)
        const r = await addLoreFromMap({ locationId: loc.id, scope, title, content, eraId: era })
        setBusy(false)
        if (fail(r) || !r.success) return
        const d = r.data
        onStory(s => scope === "location" && d.locationId
            ? { ...s, lore: [...s.lore, { id: d.id, title: d.title, locationId: d.locationId, eraId: d.eraId }] }
            : { ...s, worldLore: [...s.worldLore, { id: d.id, title: d.title, eraId: d.eraId }] })
        setTitle(""); setContent("")
    }
    return (
        <>
            <Input value={title} onChange={e => setTitle(e.target.value)} aria-label="ชื่อ lore" placeholder="ชื่อ lore" className="h-8" />
            <Textarea value={content} onChange={e => setContent(e.target.value)} aria-label="เนื้อหา lore" placeholder="เนื้อหา (ไม่ใส่ก็ได้ แก้ต่อในแท็บ Lore)" rows={3} className="min-h-0 text-sm" />
            <p className="text-xs text-muted-foreground">{era ? "จะใส่ในยุคที่เลือกอยู่" : "ไม่ได้เลือกยุค — ระบบหาจาก lore ก่อนหน้า"}</p>
            <Button size="sm" variant="secondary" className="w-full" disabled={busy || !title.trim()} onClick={() => void add()}>เพิ่ม lore{scope === "world" ? "ของโลก" : "ของที่นี่"}</Button>
        </>
    )
}

function CultureAdd({ loc, story, mineIds, fail, onStory }: AddProps & { mineIds: Set<string> }) {
    const [pick, setPick] = useState("")
    const [kind, setKind] = useState("culture")
    const [name, setName] = useState("")
    const [desc, setDesc] = useState("")
    const [busy, setBusy] = useState(false)
    const options = story.cultures.filter(c => !mineIds.has(c.id))
    async function add() {
        if (busy || (!pick && !name.trim())) return
        setBusy(true)
        const r = await addCultureToLocation({ locationId: loc.id, cultureId: pick || undefined, kind, name, description: desc })
        setBusy(false)
        if (fail(r) || !r.success) return
        const c = r.data.culture
        onStory(s => ({
            ...s, cultures: s.cultures.some(x => x.id === c.id) ? s.cultures : [...s.cultures, c],
            locCultures: [...s.locCultures, { locationId: loc.id, cultureId: c.id }],
        }))
        setPick(""); setName(""); setDesc("")
    }
    return (
        <>
            {options.length > 0 && (
                <select className={SELECT} value={pick} onChange={e => { setPick(e.target.value); if (e.target.value) setName("") }} aria-label="เลือกที่มีอยู่">
                    <option value="">ผูกตัวที่มีอยู่…</option>
                    {options.map(c => <option key={c.id} value={c.id}>{kindLabel(c.kind)}: {c.name}</option>)}
                </select>
            )}
            {!pick && (
                <>
                    <select className={SELECT} value={kind} onChange={e => setKind(e.target.value)} aria-label="ชนิด">{KIND.map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
                    <Input value={name} onChange={e => setName(e.target.value)} aria-label="ชื่อใหม่" placeholder="หรือสร้างใหม่ (ชื่อ)" className="h-8" />
                    <Textarea value={desc} onChange={e => setDesc(e.target.value)} aria-label="คำอธิบาย" placeholder="คำอธิบาย (ไม่ใส่ก็ได้)" rows={2} className="min-h-0 text-sm" />
                </>
            )}
            <Button size="sm" variant="secondary" className="w-full" disabled={busy || (!pick && !name.trim())} onClick={() => void add()}>เพิ่ม</Button>
        </>
    )
}
