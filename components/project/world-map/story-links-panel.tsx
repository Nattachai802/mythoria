"use client"

import { useState } from "react"
import { Castle, Crosshair, Flag, Link2Off, Plus, RefreshCw, X } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import { resolveLink, type MapLinks } from "@/lib/map-links"
import { createLocation } from "@/server/locations"
import { createFaction } from "@/server/factions"
import { readMapEntities, type Fmg, type MapBurg, type MapState } from "./fmg"

export type StoryLocation = { id: string; name: string; type: string | null }
export type StoryFaction = { id: string; name: string; color: string | null }

type Props = {
    novelId: string
    fmg: Fmg | undefined
    links: MapLinks
    onLinksChange: (next: MapLinks) => void
    locations: StoryLocation[]
    factions: StoryFaction[]
    onLocationCreated: (l: StoryLocation) => void
    onFactionCreated: (f: StoryFaction) => void
    onGo: (x: number, y: number, zoom: number) => void
    onClose: () => void
}

const UNLINKED_SHOWN = 40 // ponytail: แผนที่ใหญ่มีเมืองหลายร้อย โชว์เมืองหลวงก่อนแล้วตัด — ค้นหาเพิ่มค่อยทำเมื่อมีคนต้องใช้

// แผง "เชื่อมกับเรื่อง": ผูกสถานที่ในเรื่องกับเมืองบนแผนที่ ผูกฝ่ายกับรัฐ และสร้างสถานที่/ฝ่ายจากแผนที่
// ลิงก์อยู่ในหน้าจอจนกดบันทึกแผนที่ (บันทึกพร้อมไฟล์แผนที่ เพราะ id เมือง/รัฐผูกกับแผนที่รอบนั้น)
// แต่สถานที่/ฝ่ายที่กดสร้างจะลง DB ทันที
export function StoryLinksPanel(props: Props) {
    const { fmg, onClose } = props
    const [, setTick] = useState(0) // อ่านแผนที่ใหม่หลังสุ่มโลก/แก้เมือง (pack ของ FMG ถูกแทนทั้งก้อน)
    const { burgs, states } = readMapEntities(fmg)

    return (
        <aside aria-label="เชื่อมแผนที่กับเรื่อง" className="flex w-80 shrink-0 flex-col border-l bg-background">
            <div className="flex items-center gap-1 border-b px-3 py-2">
                <p className="text-sm font-medium">เชื่อมกับเรื่อง</p>
                <Button size="icon" variant="ghost" className="ml-auto size-7" title="อ่านเมือง/รัฐจากแผนที่ใหม่" onClick={() => setTick(n => n + 1)}>
                    <RefreshCw className="size-3.5" />
                </Button>
                <Button size="icon" variant="ghost" className="size-7" aria-label="ปิดแผง" onClick={onClose}><X className="size-4" /></Button>
            </div>
            {!fmg ? (
                <p className="p-4 text-sm text-muted-foreground">รอแผนที่โหลดเสร็จ…</p>
            ) : (
                <Tabs defaultValue="locations" className="min-h-0 flex-1 gap-0">
                    <TabsList className="mx-3 mt-2 grid grid-cols-2">
                        <TabsTrigger value="locations">สถานที่ ↔ เมือง</TabsTrigger>
                        <TabsTrigger value="factions">ฝ่าย ↔ รัฐ</TabsTrigger>
                    </TabsList>
                    <TabsContent value="locations" className="min-h-0 overflow-y-auto">
                        <LocationLinks {...props} burgs={burgs} />
                    </TabsContent>
                    <TabsContent value="factions" className="min-h-0 overflow-y-auto">
                        <FactionLinks {...props} states={states} />
                    </TabsContent>
                </Tabs>
            )}
            <p className="border-t px-3 py-2 text-xs text-muted-foreground">
                การผูกจะเก็บตอนกด &quot;บันทึกลงโปรเจกต์&quot; · สุ่มโลกใหม่แล้วการผูกเดิมจะขึ้นว่าหลุด ให้เลือกใหม่
            </p>
        </aside>
    )
}

function LocationLinks({ novelId, links, onLinksChange, locations, onLocationCreated, onGo, burgs }: Props & { burgs: MapBurg[] }) {
    const [busy, setBusy] = useState<number | null>(null)
    const linkedBurgs = new Set(Object.values(links.locations).map(l => l.burg))
    const unlinked = burgs.filter(b => !linkedBurgs.has(b.i)).sort((a, b) => Number(b.capital) - Number(a.capital))

    function link(locationId: string, burg: MapBurg | undefined) {
        const next = { ...links, locations: { ...links.locations } }
        if (burg) next.locations[locationId] = { burg: burg.i, name: burg.name, x: burg.x, y: burg.y }
        else delete next.locations[locationId]
        onLinksChange(next)
    }

    async function createFrom(burg: MapBurg) {
        setBusy(burg.i)
        const res = await createLocation({ novelId, name: burg.name, type: "city" })
        setBusy(null)
        if (!res.success || !res.data) { toast.error("สร้างสถานที่ไม่สำเร็จ", { description: res.error }); return }
        onLocationCreated({ id: res.data.id, name: res.data.name, type: res.data.type })
        link(res.data.id, burg)
        toast.success(`สร้างสถานที่ "${burg.name}" แล้ว`, { description: "แก้รายละเอียดต่อได้ที่หน้าสถานที่" })
    }

    return (
        <div className="space-y-4 p-3">
            {locations.length === 0 && <p className="text-sm text-muted-foreground">ยังไม่มีสถานที่ในเรื่อง สร้างจากเมืองบนแผนที่ด้านล่างได้</p>}
            <ul className="space-y-2">
                {locations.map(loc => {
                    const r = resolveLink(links.locations[loc.id], burgs.find(b => b.i === links.locations[loc.id]?.burg))
                    return (
                        <li key={loc.id} className="rounded-md border p-2">
                            <div className="flex items-center gap-1">
                                <p className="min-w-0 flex-1 truncate text-sm font-medium">{loc.name}</p>
                                {r.status === "ok" && (
                                    <>
                                        <Button aria-label="ไปที่เมืองนี้" size="icon" variant="ghost" className="size-7" title="ไปที่เมืองนี้" onClick={() => onGo(r.link.x, r.link.y, 8)}><Crosshair className="size-3.5" /></Button>
                                        <Button aria-label="เลิกผูก" size="icon" variant="ghost" className="size-7" title="เลิกผูก" onClick={() => link(loc.id, undefined)}><Link2Off className="size-3.5" /></Button>
                                    </>
                                )}
                            </div>
                            <Status r={r} okIcon={Castle} />
                            <select aria-label={`เมืองบนแผนที่ของ ${loc.name}`} className="mt-1.5 h-8 w-full rounded-md border bg-background px-2 text-sm"
                                value={r.status === "ok" ? String(r.link.burg) : ""}
                                onChange={e => link(loc.id, burgs.find(b => b.i === Number(e.target.value)))}>
                                <option value="">{r.status === "ok" ? "— เลิกผูก —" : "เลือกเมืองบนแผนที่…"}</option>
                                {burgs.map(b => <option key={b.i} value={b.i}>{b.name}{b.capital ? " (เมืองหลวง)" : ""}</option>)}
                            </select>
                        </li>
                    )
                })}
            </ul>
            {unlinked.length > 0 && (
                <details>
                    <summary className="cursor-pointer text-sm font-medium">เมืองบนแผนที่ที่ยังไม่มีในเรื่อง ({unlinked.length})</summary>
                    <ul className="mt-2 space-y-1">
                        {unlinked.slice(0, UNLINKED_SHOWN).map(b => (
                            <li key={b.i} className="flex items-center gap-1 text-sm">
                                <button type="button" className="min-w-0 flex-1 truncate rounded-sm text-left outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring" onClick={() => onGo(b.x, b.y, 8)}>
                                    {b.name}{b.capital ? " ★" : ""}
                                </button>
                                <Button size="sm" variant="ghost" className="h-7 px-2" disabled={busy !== null} onClick={() => void createFrom(b)}>
                                    <Plus className="size-3.5" /> สถานที่
                                </Button>
                            </li>
                        ))}
                    </ul>
                    {unlinked.length > UNLINKED_SHOWN && <p className="mt-1 text-xs text-muted-foreground">แสดง {UNLINKED_SHOWN} เมืองแรก (เมืองหลวงก่อน)</p>}
                </details>
            )}
        </div>
    )
}

function FactionLinks({ novelId, links, onLinksChange, factions, onFactionCreated, onGo, states }: Props & { states: MapState[] }) {
    const [busy, setBusy] = useState<number | null>(null)
    const linkedStates = new Set(Object.values(links.factions).map(l => l.state))
    const unlinked = states.filter(s => !linkedStates.has(s.i))

    function link(factionId: string, state: MapState | undefined) {
        const next = { ...links, factions: { ...links.factions } }
        if (state) next.factions[factionId] = { state: state.i, name: state.name, x: state.x, y: state.y }
        else delete next.factions[factionId]
        onLinksChange(next)
    }

    async function createFrom(state: MapState) {
        setBusy(state.i)
        const res = await createFaction({ novelId, name: state.name, type: "รัฐ", ...(state.color?.startsWith("#") ? { color: state.color } : {}) })
        setBusy(null)
        if (!res.success || !res.data) { toast.error("สร้างฝ่ายไม่สำเร็จ", { description: res.error }); return }
        onFactionCreated({ id: res.data.id, name: res.data.name, color: res.data.color })
        link(res.data.id, state)
        toast.success(`สร้างฝ่าย "${state.name}" แล้ว`, { description: "แก้รายละเอียดต่อได้ที่หน้าฝ่าย" })
    }

    return (
        <div className="space-y-4 p-3">
            {factions.length === 0 && <p className="text-sm text-muted-foreground">ยังไม่มีฝ่ายในเรื่อง สร้างจากรัฐบนแผนที่ด้านล่างได้</p>}
            <ul className="space-y-2">
                {factions.map(f => {
                    const r = resolveLink(links.factions[f.id], states.find(s => s.i === links.factions[f.id]?.state))
                    return (
                        <li key={f.id} className="rounded-md border p-2">
                            <div className="flex items-center gap-1">
                                <span aria-hidden className="size-2.5 shrink-0 rounded-full" style={{ background: f.color ?? undefined }} />
                                <p className="min-w-0 flex-1 truncate text-sm font-medium">{f.name}</p>
                                {r.status === "ok" && (
                                    <>
                                        <Button aria-label="ไปที่รัฐนี้" size="icon" variant="ghost" className="size-7" title="ไปที่รัฐนี้" onClick={() => onGo(r.link.x, r.link.y, 3)}><Crosshair className="size-3.5" /></Button>
                                        <Button aria-label="เลิกผูก" size="icon" variant="ghost" className="size-7" title="เลิกผูก" onClick={() => link(f.id, undefined)}><Link2Off className="size-3.5" /></Button>
                                    </>
                                )}
                            </div>
                            <Status r={r} okIcon={Flag} />
                            <select aria-label={`รัฐบนแผนที่ของ ${f.name}`} className="mt-1.5 h-8 w-full rounded-md border bg-background px-2 text-sm"
                                value={r.status === "ok" ? String(r.link.state) : ""}
                                onChange={e => link(f.id, states.find(s => s.i === Number(e.target.value)))}>
                                <option value="">{r.status === "ok" ? "— เลิกผูก —" : "เลือกรัฐบนแผนที่…"}</option>
                                {states.map(s => <option key={s.i} value={s.i}>{s.name}</option>)}
                            </select>
                        </li>
                    )
                })}
            </ul>
            {unlinked.length > 0 && (
                <details>
                    <summary className="cursor-pointer text-sm font-medium">รัฐบนแผนที่ที่ยังไม่มีในเรื่อง ({unlinked.length})</summary>
                    <ul className="mt-2 space-y-1">
                        {unlinked.map(s => (
                            <li key={s.i} className="flex items-center gap-1 text-sm">
                                <span aria-hidden className="size-2.5 shrink-0 rounded-full" style={{ background: s.color }} />
                                <button type="button" className="min-w-0 flex-1 truncate rounded-sm text-left outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring" onClick={() => onGo(s.x, s.y, 3)}>{s.name}</button>
                                <Button size="sm" variant="ghost" className="h-7 px-2" disabled={busy !== null} onClick={() => void createFrom(s)}>
                                    <Plus className="size-3.5" /> ฝ่าย
                                </Button>
                            </li>
                        ))}
                    </ul>
                </details>
            )}
        </div>
    )
}

function Status({ r, okIcon: Icon }: { r: ReturnType<typeof resolveLink<{ name: string; x: number; y: number }>>; okIcon: typeof Castle }) {
    if (r.status === "none") return <p className="text-xs text-muted-foreground">ยังไม่ได้ปักบนแผนที่</p>
    return (
        <p className={cn("flex items-center gap-1 text-xs", r.status === "stale" ? "text-amber-700 dark:text-amber-400" : "text-muted-foreground")}>
            <Icon className="size-3" />
            {r.status === "ok" ? r.link.name : `"${r.link.name}" หายไปจากแผนที่ (สุ่มโลกใหม่หรือถูกลบ) เลือกใหม่ได้`}
        </p>
    )
}
