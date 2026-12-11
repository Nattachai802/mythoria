"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import type { GeoJSONSource, LayerSpecification, Map as MlMap, MapMouseEvent, StyleSpecification } from "maplibre-gl"
import "maplibre-gl/dist/maplibre-gl.css"
import { Crosshair, Eraser, Globe2, Loader2, MapPin, Paintbrush, Plus, Trash2, Type, X } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import {
    REAL_REGIONS, emptyRealMap, labelExpression, territoriesByFaction,
    type LngLat, type RealMapData, type RegionKey,
} from "@/lib/real-map"
import { saveRealMap } from "@/server/real-maps"
import { createLocation } from "@/server/locations"

type Loc = { id: string; name: string }
type Fac = { id: string; name: string; color: string | null }

type Props = {
    novelId: string
    initial: RealMapData | null
    tileUrls: Record<RegionKey, string> | null // presigned GET ของไฟล์ .pmtiles บน R2 — null = ยังไม่ตั้ง R2
    locations: Loc[]
    factions: Fac[]
    focus: string | null // "location:<id>"
}

// คลิกบนแผนที่แล้วทำอะไร
type Mode =
    | { kind: "idle" }
    | { kind: "pin"; locationId: string }
    | { kind: "new-place"; name: string }
    | { kind: "paint"; factionId: string | null } // null = ยางลบ
    | { kind: "rename-area" }
    | { kind: "rename-label" }

type Draft = { kind: "area"; code: string; original: string } | { kind: "label"; from: string; at: LngLat }

const FALLBACK_COLORS = ["#e11d48", "#2563eb", "#16a34a", "#d97706", "#7c3aed", "#0891b2", "#db2777", "#65a30d"]
const ASSETS = "https://protomaps.github.io/basemaps-assets" // ponytail: ฟอนต์/ไอคอนของ Protomaps จาก GitHub Pages — ย้ายมา public/ ถ้าต้องการไม่พึ่งภายนอก
const SAVE_DELAY = 800

// แผนที่โลกจริง — แผนที่ฐาน OSM (PMTiles บน R2) + ชั้นของนักเขียน: หมุดสถานที่ เขตของฝ่าย ชื่อที่เปลี่ยน
// ข้อมูลของนักเขียนบันทึกอัตโนมัติลง real_maps (server/real-maps.ts) หลังแก้ 0.8 วิ
export function RealMapView({ novelId, initial, tileUrls, locations, factions, focus }: Props) {
    const [data, setData] = useState<RealMapData | null>(initial)
    const [places, setPlaces] = useState(locations)
    const [mode, setMode] = useState<Mode>({ kind: "idle" })
    const [draft, setDraft] = useState<Draft | null>(null)
    const [status, setStatus] = useState<"saved" | "saving" | "error">("saved")
    const [ready, setReady] = useState(false)
    const container = useRef<HTMLDivElement>(null)
    const map = useRef<MlMap | null>(null)
    const modeRef = useRef(mode)
    modeRef.current = mode
    const dataRef = useRef(data)
    dataRef.current = data
    const firstSave = useRef(true)

    const factionColor = (f: Fac, i: number) => f.color && /^#[0-9a-f]{6}$/i.test(f.color) ? f.color : FALLBACK_COLORS[i % FALLBACK_COLORS.length]

    function update(fn: (d: RealMapData) => RealMapData) {
        setData(d => d ? fn(d) : d)
    }

    // บันทึกอัตโนมัติ
    useEffect(() => {
        if (!data) return
        if (firstSave.current) { firstSave.current = false; if (initial) return }
        setStatus("saving")
        const t = setTimeout(async () => {
            const res = await saveRealMap(novelId, data)
            setStatus(res.success ? "saved" : "error")
            if (!res.success) toast.error("บันทึกแผนที่ไม่สำเร็จ", { description: res.error })
        }, SAVE_DELAY)
        return () => clearTimeout(t)
    }, [data, novelId, initial])

    // สร้างแผนที่เมื่อเลือกภูมิภาค (เปลี่ยนภูมิภาค = สร้างใหม่)
    const region = data?.region
    useEffect(() => {
        if (!region || !tileUrls || !container.current) return
        let cancelled = false
        let created: MlMap | null = null
        ;(async () => {
            const [maplibregl, { Protocol, PMTiles }, { layers, namedFlavor }] = await Promise.all([
                import("maplibre-gl"), import("pmtiles"), import("@protomaps/basemaps"),
            ])
            if (cancelled || !container.current) return
            // worker ต้องเสิร์ฟจาก public/ (scripts/copy-maplibre-worker.mjs) — ที่อยู่ปกติของมันหายตอน Next bundle
            maplibregl.setWorkerUrl(`/maplibre/maplibre-gl-worker.mjs?v=${maplibregl.getVersion()}`)
            const url = tileUrls[region]
            const protocol = new Protocol()
            maplibregl.addProtocol("pmtiles", protocol.tile) // เรียกซ้ำได้ — แทนตัวเดิม
            protocol.add(new PMTiles(url))
            const dark = document.documentElement.classList.contains("dark")
            const base = layers("protomaps", namedFlavor(dark ? "dark" : "light"), { lang: "en" }).map(l => withLabels(l, region))
            const r = REAL_REGIONS[region]
            const m = new maplibregl.Map({
                container: container.current,
                bounds: r.bounds,
                maxBounds: pad(r.bounds),
                attributionControl: { compact: true },
                // ไม่ให้ TS เทียบ literal ก้อนนี้กับ union ของ StyleSpecification — กิน RAM ตอน tsc หลายร้อย MB
                style: {
                    version: 8,
                    glyphs: `${ASSETS}/fonts/{fontstack}/{range}.pbf`,
                    sprite: `${ASSETS}/sprites/v4/${dark ? "dark" : "light"}`,
                    sources: {
                        protomaps: {
                            type: "vector", url: `pmtiles://${url}`,
                            attribution: '<a href="https://www.openstreetmap.org/copyright" target="_blank">© OpenStreetMap</a> · <a href="https://protomaps.com" target="_blank">Protomaps</a> · <a href="https://www.naturalearthdata.com" target="_blank">Natural Earth</a>',
                        },
                        admin: { type: "geojson", data: r.admin, promoteId: "code" },
                        pins: { type: "geojson", data: emptyFc() },
                        renames: { type: "geojson", data: emptyFc() },
                    },
                    layers: [
                        ...base,
                        { id: "admin-fill", type: "fill", source: "admin", paint: { "fill-color": "rgba(0,0,0,0)", "fill-opacity": 0.35 } },
                        { id: "admin-line", type: "line", source: "admin", paint: { "line-color": dark ? "#94a3b8" : "#64748b", "line-width": 0.6, "line-opacity": 0.5 } },
                        {
                            id: "admin-label", type: "symbol", source: "admin",
                            layout: { "text-field": "", "text-font": ["Noto Sans Medium"], "text-size": 14 },
                            paint: { "text-color": dark ? "#f8fafc" : "#0f172a", "text-halo-color": dark ? "#0f172a" : "#ffffff", "text-halo-width": 1.5 },
                        },
                        {
                            id: "renames", type: "symbol", source: "renames",
                            layout: { "text-field": ["get", "name"], "text-font": ["Noto Sans Medium"], "text-size": 13 },
                            paint: { "text-color": dark ? "#fde68a" : "#7c2d12", "text-halo-color": dark ? "#0f172a" : "#ffffff", "text-halo-width": 1.5 },
                        },
                        { id: "pins", type: "circle", source: "pins", paint: { "circle-radius": 6, "circle-color": "#f59e0b", "circle-stroke-color": "#ffffff", "circle-stroke-width": 2 } },
                        {
                            id: "pin-labels", type: "symbol", source: "pins",
                            layout: { "text-field": ["get", "name"], "text-font": ["Noto Sans Medium"], "text-size": 12, "text-offset": [0, 1.2], "text-anchor": "top" },
                            paint: { "text-color": dark ? "#fbbf24" : "#92400e", "text-halo-color": dark ? "#0f172a" : "#ffffff", "text-halo-width": 1.5 },
                        },
                    ],
                } as unknown as StyleSpecification,
            })
            created = m
            m.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right")
            m.on("click", e => onMapClick(e))
            m.on("load", () => { if (!cancelled) { map.current = m; setReady(true) } })
        })().catch(e => toast.error("โหลดแผนที่ไม่สำเร็จ", { description: e instanceof Error ? e.message : String(e) }))
        return () => { cancelled = true; setReady(false); map.current = null; created?.remove() }
        // eslint-disable-next-line react-hooks/exhaustive-deps -- สร้างใหม่เฉพาะตอนเปลี่ยนภูมิภาค
    }, [region, tileUrls])

    // วาดชั้นของนักเขียนใหม่ทุกครั้งที่ข้อมูลเปลี่ยน
    useEffect(() => {
        const m = map.current
        if (!ready || !m || !data) return
        const byId = new Map(places.map(p => [p.id, p.name]))
        ;(m.getSource("pins") as GeoJSONSource).setData(fc(Object.entries(data.pins).filter(([id]) => byId.has(id))
            .map(([id, at]) => point(at, { id, name: byId.get(id)! }))))
        ;(m.getSource("renames") as GeoJSONSource).setData(fc(data.renames.map(r => point(r.at, { name: r.to }))))
        const colorOf = new Map(factions.map((f, i) => [f.id, factionColor(f, i)]))
        const fills = Object.entries(data.territories).flatMap(([code, fid]) => colorOf.has(fid) ? [code, colorOf.get(fid)!] : [])
        m.setPaintProperty("admin-fill", "fill-color", fills.length ? ["match", ["get", "code"], ...fills, "rgba(0,0,0,0)"] as never : "rgba(0,0,0,0)")
        const names = Object.entries(data.areaNames).flat()
        m.setLayoutProperty("admin-label", "text-field", names.length ? ["match", ["get", "code"], ...names, ""] as never : "")
        // ซ่อนป้ายเดิมของชื่อที่เปลี่ยน — ponytail: ซ่อนตามชื่อ ชื่อซ้ำที่อื่นก็หายด้วย (ปักตามพิกัดต้องใช้ feature id ซึ่ง tile ไม่มีให้คงที่)
        const hidden = data.renames.map(r => r.from)
        for (const l of m.getStyle().layers) {
            const orig = (l.metadata as { orig?: unknown } | undefined)?.orig
            if (orig === undefined) continue
            const own = hidden.length ? ["!", ["in", ["get", "name"], ["literal", hidden]]] : null
            m.setFilter(l.id, (own ? (orig ? ["all", orig, own] : own) : orig ?? null) as never)
        }
    }, [ready, data, places, factions])

    // ?focus=location:<id>
    useEffect(() => {
        if (!ready || !focus?.startsWith("location:")) return
        const id = focus.slice("location:".length)
        const at = dataRef.current?.pins[id]
        if (at) map.current?.flyTo({ center: at, zoom: 12 })
        else {
            toast.info("สถานที่นี้ยังไม่ได้ปักหมุดบนแผนที่โลกจริง", { description: "คลิกบนแผนที่เพื่อปักหมุดได้เลย" })
            if (places.some(p => p.id === id)) setMode({ kind: "pin", locationId: id })
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps -- ครั้งเดียวตอนแผนที่พร้อม
    }, [ready])

    // เคอร์เซอร์บอกว่าคลิกแล้วจะเกิดอะไร
    useEffect(() => {
        const c = map.current?.getCanvas()
        if (c) c.style.cursor = mode.kind === "idle" ? "" : "crosshair"
    }, [mode, ready])

    async function onMapClick(e: MapMouseEvent) {
        const m = map.current, mo = modeRef.current
        if (!m) return
        const at: LngLat = [round(e.lngLat.lng), round(e.lngLat.lat)]
        if (mo.kind === "pin") {
            update(d => ({ ...d, pins: { ...d.pins, [mo.locationId]: at } }))
            setMode({ kind: "idle" })
        } else if (mo.kind === "new-place") {
            setMode({ kind: "idle" })
            const res = await createLocation({ novelId, name: mo.name, type: "city" })
            if (!res.success || !res.data) { toast.error("สร้างสถานที่ไม่สำเร็จ", { description: res.error }); return }
            const created = { id: res.data.id, name: res.data.name }
            setPlaces(ps => [...ps, created])
            update(d => ({ ...d, pins: { ...d.pins, [created.id]: at } }))
            toast.success(`สร้างสถานที่ "${created.name}" แล้ว`, { description: "แก้รายละเอียดต่อได้ที่หน้าสถานที่" })
        } else if (mo.kind === "paint" || mo.kind === "rename-area") {
            const f = m.queryRenderedFeatures(e.point, { layers: ["admin-fill"] })[0]
            const code = f?.properties?.code as string | undefined
            if (!code) return
            if (mo.kind === "rename-area") {
                setDraft({ kind: "area", code, original: String(f.properties.name) })
                setMode({ kind: "idle" })
                return
            }
            update(d => {
                const territories = { ...d.territories }
                if (mo.factionId && territories[code] !== mo.factionId) territories[code] = mo.factionId
                else delete territories[code]
                return { ...d, territories }
            })
        } else if (mo.kind === "rename-label") {
            const labelLayers = m.getStyle().layers.filter(l => l.id.startsWith("places_") || l.id === "pois").map(l => l.id)
            const f = m.queryRenderedFeatures(e.point, { layers: labelLayers })[0]
            const name = f?.properties?.name as string | undefined
            if (!f || !name) { toast.info("ไม่เจอชื่อตรงนั้น", { description: "คลิกที่ตัวหนังสือชื่อเมือง/สถานที่บนแผนที่" }); return }
            const g = f.geometry.type === "Point" ? f.geometry.coordinates as LngLat : at
            setDraft({ kind: "label", from: name, at: [round(g[0]), round(g[1])] })
            setMode({ kind: "idle" })
        }
    }

    function commitDraft(value: string) {
        const name = value.trim()
        if (!draft) return
        if (draft.kind === "area") {
            update(d => {
                const areaNames = { ...d.areaNames }
                if (name && name !== draft.original) areaNames[draft.code] = name
                else delete areaNames[draft.code]
                return { ...d, areaNames }
            })
        } else if (name && name !== draft.from) {
            update(d => ({ ...d, renames: [...d.renames.filter(r => r.from !== draft.from), { from: draft.from, to: name, at: draft.at }] }))
        }
        setDraft(null)
    }

    if (!tileUrls) {
        return (
            <div className="m-6 max-w-lg rounded-md border p-4 text-sm">
                <p className="font-medium">แผนที่โลกจริงยังใช้ไม่ได้</p>
                <p className="mt-1 text-muted-foreground">ระบบยังไม่ได้ตั้งที่เก็บไฟล์แผนที่ (Cloudflare R2) ติดต่อผู้ดูแลระบบ</p>
            </div>
        )
    }

    if (!data) {
        return (
            <div className="mx-auto mt-10 w-full max-w-2xl px-6">
                <h2 className="text-lg font-semibold">เลือกภูมิภาคที่เรื่องของคุณเกิดขึ้น</h2>
                <p className="mt-1 text-sm text-muted-foreground">แผนที่จริงจาก OpenStreetMap — ปักหมุดสถานที่ในเรื่อง แบ่งเขตตามฝ่าย และเปลี่ยนชื่อเมืองเป็นชื่อในเรื่องได้ ข้อมูลจริงข้างใต้ไม่ถูกแก้</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {(Object.keys(REAL_REGIONS) as RegionKey[]).map(k => (
                        <button key={k} type="button" onClick={() => setData(emptyRealMap(k))}
                            className="rounded-md border p-4 text-left outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring">
                            <Globe2 className="mb-2 size-5 text-muted-foreground" />
                            <p className="font-medium">{REAL_REGIONS[k].name}</p>
                            <p className="text-xs text-muted-foreground">แบ่งเขตตาม{REAL_REGIONS[k].adminLabel}</p>
                        </button>
                    ))}
                </div>
                <p className="mt-6 text-sm text-muted-foreground">
                    อยากสร้างโลกเอง? <Link href={`/dashboard/project/${novelId}/map?fantasy=1`} className="underline">ไปแผนที่โลกแต่ง</Link>
                </p>
            </div>
        )
    }

    const r = REAL_REGIONS[data.region]
    const byFaction = territoriesByFaction(data.territories)
    const hint = mode.kind === "pin" ? `คลิกบนแผนที่เพื่อปักหมุด "${places.find(p => p.id === mode.locationId)?.name ?? ""}"`
        : mode.kind === "new-place" ? `คลิกบนแผนที่เพื่อวาง "${mode.name}"`
            : mode.kind === "paint" ? (mode.factionId ? `คลิก${r.adminLabel}เพื่อใส่/เอาออกจาก "${factions.find(f => f.id === mode.factionId)?.name}"` : `คลิก${r.adminLabel}เพื่อลบออกจากทุกฝ่าย`)
                : mode.kind === "rename-area" ? `คลิก${r.adminLabel}ที่จะตั้งชื่อใหม่`
                    : mode.kind === "rename-label" ? "คลิกที่ชื่อเมือง/สถานที่บนแผนที่ที่จะเปลี่ยน" : null

    return (
        <div className="flex min-h-0 flex-1">
            <div className="relative min-w-0 flex-1">
                {/* MapLibre ใส่ .maplibregl-map { position: relative } ทับ absolute/inset ของ element ที่มันจับ — จึงให้ชั้นนอกยืดเต็ม ชั้นในเต็มชั้นนอก */}
                <div className="absolute inset-0"><div ref={container} className="h-full w-full" /></div>
                {!ready && <div className="absolute inset-0 grid place-items-center text-sm text-muted-foreground"><Loader2 className="size-5 animate-spin" /></div>}
                {hint && (
                    <div className="absolute left-1/2 top-3 flex -translate-x-1/2 items-center gap-2 rounded-md border bg-background/95 px-3 py-1.5 text-sm shadow">
                        {hint}
                        <Button size="icon" variant="ghost" className="size-6" aria-label="ยกเลิก" onClick={() => setMode({ kind: "idle" })}><X className="size-3.5" /></Button>
                    </div>
                )}
            </div>

            <aside aria-label="แผงแผนที่โลกจริง" className="flex w-80 shrink-0 flex-col border-l bg-background">
                <div className="flex items-center gap-2 border-b px-3 py-2">
                    <select aria-label="ภูมิภาค" className="h-8 rounded-md border bg-background px-2 text-sm" value={data.region}
                        onChange={e => update(d => ({ ...d, region: e.target.value as RegionKey }))}>
                        {(Object.keys(REAL_REGIONS) as RegionKey[]).map(k => <option key={k} value={k}>{REAL_REGIONS[k].name}</option>)}
                    </select>
                    <span className={cn("ml-auto text-xs", status === "error" ? "text-destructive" : "text-muted-foreground")}>
                        {status === "saving" ? "กำลังบันทึก…" : status === "error" ? "บันทึกไม่สำเร็จ" : "บันทึกแล้ว"}
                    </span>
                </div>

                {draft && (
                    <form className="space-y-2 border-b bg-muted/40 p-3" onSubmit={e => { e.preventDefault(); commitDraft(String(new FormData(e.currentTarget).get("name") ?? "")) }}>
                        <p className="text-sm">ตั้งชื่อใหม่ให้ <span className="font-medium">{draft.kind === "area" ? draft.original : draft.from}</span></p>
                        <Input name="name" autoFocus defaultValue={draft.kind === "area" ? data.areaNames[draft.code] ?? "" : data.renames.find(x => x.from === draft.from)?.to ?? ""}
                            placeholder="ชื่อในเรื่อง (เว้นว่าง = ใช้ชื่อจริง)" />
                        <div className="flex gap-2">
                            <Button size="sm" type="submit">ตกลง</Button>
                            <Button size="sm" type="button" variant="ghost" onClick={() => setDraft(null)}>ยกเลิก</Button>
                        </div>
                    </form>
                )}

                <Tabs defaultValue="places" className="min-h-0 flex-1 gap-0">
                    <TabsList className="mx-3 mt-2 grid grid-cols-3">
                        <TabsTrigger value="places">สถานที่</TabsTrigger>
                        <TabsTrigger value="factions">เขตของฝ่าย</TabsTrigger>
                        <TabsTrigger value="names">ชื่อ</TabsTrigger>
                    </TabsList>

                    <TabsContent value="places" className="min-h-0 space-y-3 overflow-y-auto p-3">
                        <form className="flex gap-2" onSubmit={e => {
                            e.preventDefault()
                            const name = String(new FormData(e.currentTarget).get("name") ?? "").trim()
                            if (name) { setMode({ kind: "new-place", name }); e.currentTarget.reset() }
                        }}>
                            <Input name="name" placeholder="สถานที่ใหม่ (เช่น บ้านพระเอก)" className="h-8" />
                            <Button size="sm" type="submit" variant="secondary" title="ตั้งชื่อแล้วคลิกบนแผนที่เพื่อวาง"><Plus className="size-3.5" /></Button>
                        </form>
                        {places.length === 0 && <p className="text-sm text-muted-foreground">ยังไม่มีสถานที่ในเรื่อง สร้างจากช่องด้านบนได้</p>}
                        <ul className="space-y-1.5">
                            {places.map(p => {
                                const at = data.pins[p.id]
                                return (
                                    <li key={p.id} className="flex items-center gap-1 rounded-md border px-2 py-1.5">
                                        <MapPin className={cn("size-3.5 shrink-0", at ? "text-amber-500" : "text-muted-foreground/40")} />
                                        <span className="min-w-0 flex-1 truncate text-sm">{p.name}</span>
                                        {at && <Button size="icon" variant="ghost" className="size-7" title="ไปที่หมุด" onClick={() => map.current?.flyTo({ center: at, zoom: 12 })}><Crosshair className="size-3.5" /></Button>}
                                        <Button size="sm" variant="ghost" className="h-7 px-2 text-xs" onClick={() => setMode({ kind: "pin", locationId: p.id })}>{at ? "ย้าย" : "ปักหมุด"}</Button>
                                        {at && <Button size="icon" variant="ghost" className="size-7" title="เอาหมุดออก" onClick={() => update(d => { const pins = { ...d.pins }; delete pins[p.id]; return { ...d, pins } })}><Trash2 className="size-3.5" /></Button>}
                                    </li>
                                )
                            })}
                        </ul>
                    </TabsContent>

                    <TabsContent value="factions" className="min-h-0 space-y-3 overflow-y-auto p-3">
                        <p className="text-xs text-muted-foreground">เลือกฝ่าย แล้วคลิก{r.adminLabel}บนแผนที่เพื่อใส่หรือเอาออก</p>
                        {factions.length === 0 && <p className="text-sm text-muted-foreground">ยังไม่มีฝ่ายในเรื่อง สร้างได้ที่หน้าฝ่าย</p>}
                        <ul className="space-y-1.5">
                            {factions.map((f, i) => {
                                const active = mode.kind === "paint" && mode.factionId === f.id
                                return (
                                    <li key={f.id}>
                                        <button type="button" aria-pressed={active} onClick={() => setMode(active ? { kind: "idle" } : { kind: "paint", factionId: f.id })}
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
                        {factions.length > 0 && (
                            <Button size="sm" variant={mode.kind === "paint" && !mode.factionId ? "secondary" : "ghost"} onClick={() => setMode({ kind: "paint", factionId: null })}>
                                <Eraser className="size-3.5" /> ลบเขตออกจากฝ่าย
                            </Button>
                        )}
                    </TabsContent>

                    <TabsContent value="names" className="min-h-0 space-y-4 overflow-y-auto p-3">
                        <div className="space-y-2">
                            <Button size="sm" variant="secondary" className="w-full" onClick={() => setMode({ kind: "rename-label" })}><Type className="size-3.5" /> เปลี่ยนชื่อเมือง/สถานที่บนแผนที่</Button>
                            <Button size="sm" variant="secondary" className="w-full" onClick={() => setMode({ kind: "rename-area" })}><Type className="size-3.5" /> ตั้งชื่อ{r.adminLabel}ในเรื่อง</Button>
                        </div>
                        {data.renames.length + Object.keys(data.areaNames).length === 0
                            ? <p className="text-sm text-muted-foreground">ยังไม่ได้เปลี่ยนชื่ออะไร</p>
                            : (
                                <ul className="space-y-1.5 text-sm">
                                    {data.renames.map(x => (
                                        <li key={x.from} className="flex items-center gap-1">
                                            <button type="button" className="min-w-0 flex-1 truncate rounded-sm text-left outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring" onClick={() => map.current?.flyTo({ center: x.at, zoom: 11 })}>
                                                <span className="text-muted-foreground line-through">{x.from}</span> → {x.to}
                                            </button>
                                            <Button size="icon" variant="ghost" className="size-7" title="ใช้ชื่อจริง" onClick={() => update(d => ({ ...d, renames: d.renames.filter(y => y.from !== x.from) }))}><Trash2 className="size-3.5" /></Button>
                                        </li>
                                    ))}
                                    {Object.entries(data.areaNames).map(([code, name]) => (
                                        <li key={code} className="flex items-center gap-1">
                                            <span className="min-w-0 flex-1 truncate">{r.adminLabel} → {name}</span>
                                            <Button size="icon" variant="ghost" className="size-7" title="ใช้ชื่อจริง" onClick={() => update(d => { const areaNames = { ...d.areaNames }; delete areaNames[code]; return { ...d, areaNames } })}><Trash2 className="size-3.5" /></Button>
                                        </li>
                                    ))}
                                </ul>
                            )}
                    </TabsContent>
                </Tabs>
                <p className="border-t px-3 py-2 text-xs text-muted-foreground">
                    บันทึกอัตโนมัติ · <Link href={`/dashboard/project/${novelId}/map?fantasy=1`} className="underline">แผนที่โลกแต่ง</Link>
                </p>
            </aside>
        </div>
    )
}

// ชั้นป้ายชื่อของ Protomaps: ใช้ลำดับภาษาของภูมิภาค และจำ filter เดิมไว้ (metadata.orig) เพื่อซ่อนชื่อที่ถูกเปลี่ยนภายหลัง
function withLabels(l: LayerSpecification, region: RegionKey): LayerSpecification {
    if (l.type !== "symbol" || !JSON.stringify(l.layout?.["text-field"] ?? "").includes("name")) return l
    const renamable = l.id.startsWith("places_") || l.id === "pois"
    return {
        ...l,
        layout: { ...l.layout, "text-field": labelExpression(region) as never },
        ...(renamable ? { filter: toExpression(l.filter) as never, metadata: { orig: toExpression(l.filter) } } : {}),
    }
}

// filter แบบเก่า (["==","kind","x"] / ["in","kind",...]) → expression เพื่อรวมกับ ["all", ...] ได้
function toExpression(f: unknown): unknown {
    if (!Array.isArray(f) || typeof f[1] !== "string") return f ?? null
    if (f[0] === "==") return ["==", ["get", f[1]], f[2]]
    if (f[0] === "in") return ["in", ["get", f[1]], ["literal", f.slice(2)]]
    return f
}

const round = (n: number) => Math.round(n * 1e5) / 1e5
const pad = ([w, s, e, n]: readonly number[]): [number, number, number, number] => [w - 8, s - 6, e + 8, n + 6]
const emptyFc = () => fc([])
const fc = (features: GeoJSON.Feature[]): GeoJSON.FeatureCollection => ({ type: "FeatureCollection", features })
const point = (at: LngLat, properties: Record<string, string>): GeoJSON.Feature => ({ type: "Feature", properties, geometry: { type: "Point", coordinates: at } })
