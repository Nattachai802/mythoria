"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import type { GeoJSONSource, LayerSpecification, Map as MlMap, MapMouseEvent, StyleSpecification } from "maplibre-gl"
import type { TerraDraw, TerraDrawEventListeners } from "terra-draw"
import "maplibre-gl/dist/maplibre-gl.css"
import { Download, Globe2, Loader2, X } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
    BASEMAPS, REAL_REGIONS, eraRank, happensIn, startedBy, RELATION_META, effectiveTerritories, emptyRealMap, inEra, labelExpression, relationsOf, sanitizeRealMap,
    type Basemap, type CanvasFeature, type FeatureKind, type LngLat, type RealMapData, type RegionKey,
} from "@/lib/real-map"
import { saveRealMap } from "@/server/real-maps"
import { createLocation, validateLocationDepth } from "@/server/locations"
import { CanvasToolbar } from "./canvas-toolbar"
import { createDraw, geometryOf, toDraw } from "./draw"
import { TOOLS, toolByKey, type ToolContext } from "./tools"
import { AreasTab } from "./areas-tab"
import { PlaceEditor } from "./place-editor"
import { PlaceTree } from "./place-tree"
import { RealMapPanel, type Draft, type Fac, type Loc, type PanelTab, type StoryRefs } from "./real-map-panel"

type Props = {
    novelId: string
    initial: RealMapData | null
    tileUrls: Record<RegionKey, string> | null // presigned GET ของไฟล์ .pmtiles บน R2 — null = ยังไม่ตั้ง R2
    locations: Loc[]
    factions: Fac[]
    focus: string | null // "location:<id>"
    relations: { source: string; target: string; type: string; ended: boolean }[] // faction_relationships ของเรื่อง
    story: StoryRefs // ตัวละคร ยุค ตำนาน เส้นทางระหว่างสถานที่ — อ่านอย่างเดียว
    /** หน้าสร้างโลกหน้าเดียว: ดัชนีของโลกใต้ต้นไม้ + แผงขวาของสิ่งที่ไม่ใช่สถานที่ + คำสั่งจากภายนอก (Ctrl K) */
    world?: {
        index: React.ReactNode
        detail: React.ReactNode // ไม่ null = แสดงแทนแผงแผนที่
        spotlight: string // "entity:<id>" | "item:<id>" | "culture:<id>" | ""
        onPlacePick: () => void // ผู้ใช้เลือกหมุดบนแผนที่ → เลิกเลือกของ/lore
        jump: { id: string; n: number } | null // ไปที่สถานที่นี้ (n เปลี่ยน = สั่งใหม่)
        newPlace: { name: string; n: number } | null // เริ่มวางสถานที่ใหม่
    }
}

/** เครื่องมือที่ใช้อยู่ + ค่าที่ส่งมาด้วย (id สถานที่ที่จะปักหมุด, id ฝ่ายที่ระบาย, ชื่อสถานที่ใหม่) */
type Active = { key: string; arg?: string | null }

type FinishContext = Parameters<TerraDrawEventListeners["finish"]>[1]

const FALLBACK_COLORS = ["#e11d48", "#2563eb", "#16a34a", "#d97706", "#7c3aed", "#0891b2", "#db2777", "#65a30d"]
const ASSETS = "https://protomaps.github.io/basemaps-assets" // ponytail: ฟอนต์/ไอคอนของ Protomaps จาก GitHub Pages — ย้ายมา public/ ถ้าต้องการไม่พึ่งภายนอก
const SAVE_DELAY = 800
const MAX_HISTORY = 100
const LABEL_LAYER = "canvas-label-point" // ชั้นป้ายชื่อตัวแรกของเรา — terra-draw วาดใต้ชั้นนี้

// แผนที่โลกจริงแบบกระดานวาด — แผนที่ฐาน OSM (PMTiles บน R2) อ่านอย่างเดียว + ชั้นของนักเขียน
// ข้อมูลของนักเขียนบันทึกอัตโนมัติลง real_maps (server/real-maps.ts) หลังแก้ 0.8 วิ
export function RealMapView({ novelId, initial, tileUrls, locations, factions, focus, relations, story: storyInit, world }: Props) {
    const [story, setStory] = useState(storyInit)
    const [data, setData] = useState<RealMapData | null>(initial)
    const [places, setPlaces] = useState(locations)
    const [active, setActive] = useState<Active>({ key: "select" })
    const [draft, setDraft] = useState<Draft | null>(null)
    const [status, setStatus] = useState<"saved" | "saving" | "error">("saved")
    const [ready, setReady] = useState(false)
    const [selectedId, setSelectedId] = useState<string | null>(null)
    const [hidden, setHidden] = useState<Set<FeatureKind>>(new Set())
    const [tab, setTab] = useState<PanelTab>("areas")
    const [hoverName, setHoverName] = useState<string | null>(null)
    const [adminNames, setAdminNames] = useState<Map<string, string>>(new Map())
    const [areaViewRaw, setAreaViewRaw] = useState("factions") // "factions" | "diplomacy" | id ชั้นระบาย
    const [diplomacyFocus, setDiplomacyFocus] = useState<string | null>(null)
    const [freshId, setFreshId] = useState<string | null>(null) // ชิ้นที่เพิ่งวาด — แผงขวาโฟกัสช่องชื่อให้
    const container = useRef<HTMLDivElement>(null)
    const map = useRef<MlMap | null>(null)
    const draw = useRef<TerraDraw | null>(null)
    const dataRef = useRef(data)
    dataRef.current = data
    const hiddenRef = useRef(hidden)
    hiddenRef.current = hidden
    const [era, setEra] = useState<string | null>(null) // ยุคที่ดูอยู่ (เฉพาะหน้าจอ) — null = ทุกยุค
    const eraRef = useRef(era)
    eraRef.current = era
    const rank = eraRank(story.eras)
    // ณ ยุคที่ดูอยู่ หมุดสถานที่ที่ยังไม่เกิดต้องไม่โชว์ (ชิ้นอื่นกรองด้วย eraId ของมันเอง)
    const live = useRef<(f: CanvasFeature) => boolean>(() => true)
    const hasOnly = (locationId: string | null | undefined) => {
        if (!only || !locationId) return true
        const [k, id] = only.split(":")
        return k === "entity" ? story.creatures.some(c => c.locationId === locationId && c.id === id)
            : k === "item" ? story.things.some(t => t.locationId === locationId && t.id === id)
            : story.locCultures.some(c => c.locationId === locationId && c.cultureId === id)
    }
    live.current = (f: CanvasFeature) => inEra(f, era) && (f.kind !== "place" || (startedBy(places.find(x => x.id === f.locationId)?.fromEraId, era, rank) && hasOnly(f.locationId)))
    const [only, setOnly] = useState("") // "ส่องหา": "entity:<id>" | "item:<id>" | "culture:<id>" — โชว์เฉพาะสถานที่ที่มีสิ่งนั้น
    const [showStory, setShowStory] = useState(false) // ชั้นเรื่อง: จำนวนฉาก/ตำนานของสถานที่ ณ ยุคที่ดูอยู่
    const [showLinks, setShowLinks] = useState(true) // เส้นเชื่อมสถานที่จาก location_connections
    const past = useRef<RealMapData[]>([])
    const future = useRef<RealMapData[]>([])
    const hoverCode = useRef<string | null>(null)
    const firstSave = useRef(true)
    // listener ของแผนที่/terra-draw ผูกครั้งเดียว — เรียกผ่าน ref เพื่อได้ฟังก์ชันรอบล่าสุดเสมอ (ไม่ค้าง state เก่า)
    const on = useRef<{
        finish: (id: string, ctx: FinishContext) => void
        click: (e: MapMouseEvent) => void
        move: (e: MapMouseEvent) => void
        key: (e: KeyboardEvent) => void
    }>({ finish: () => {}, click: () => {}, move: () => {}, key: () => {} })

    // ชั้นที่ถูกลบ (หรือย้อนกลับจนหาย) → กลับมุมมองฝ่าย
    const areaLayer = data?.areaLayers.find(l => l.id === areaViewRaw) ?? null
    const areaView = areaLayer || areaViewRaw === "diplomacy" ? areaViewRaw : "factions"
    function setAreaView(v: string) {
        setAreaViewRaw(v)
        setActive(a => a.key === "brush" ? { key: "select" } : a) // id ที่ระบายอยู่เป็นของมุมมองเดิม
    }
    const focusFaction = diplomacyFocus ?? factions.find(f => data && Object.values(effectiveTerritories(data, era)).includes(f.id))?.id ?? null

    const factionColor = (f: Fac, i: number) => f.color && /^#[0-9a-f]{6}$/i.test(f.color) ? f.color : FALLBACK_COLORS[i % FALLBACK_COLORS.length]
    const region = data?.region
    const basemap = data?.basemap

    // --- ข้อมูล + ย้อนกลับ/ทำซ้ำ ---
    // ทุกการแก้ผ่าน commit: เก็บรุ่นก่อนไว้ย้อน และทำความสะอาดข้อมูล (ปัดพิกัด ลดจุดเส้น) ทันที
    function commit(fn: (d: RealMapData) => RealMapData): RealMapData | null {
        const d = dataRef.current
        if (!d) return null
        const next = sanitizeRealMap(fn(d))
        if (!next) return null
        past.current.push(d)
        if (past.current.length > MAX_HISTORY) past.current.shift()
        future.current = []
        dataRef.current = next
        setData(next)
        return next
    }

    function travel(from: React.RefObject<RealMapData[]>, to: React.RefObject<RealMapData[]>) {
        const d = dataRef.current, target = from.current.pop()
        if (!d || !target) return
        to.current.push(d)
        dataRef.current = target
        setData(target)
        setSelectedId(null)
        if (target.region === d.region) sync(target) // เปลี่ยนภูมิภาค = สร้างแผนที่ใหม่ ซึ่ง sync เองตอนโหลด
    }
    const undo = () => travel(past, future)
    const redo = () => travel(future, past)

    // ข้อมูลของเรา → terra-draw (ล้างแล้วใส่ใหม่) — เรียกเมื่อข้อมูลเปลี่ยนจากนอก terra-draw
    /** กองทัพที่ไม่ได้เลือกสีเอง ใช้สีของฝ่าย */
    function withColor(f: CanvasFeature): CanvasFeature {
        if (f.color || !f.factionId) return f
        const i = factions.findIndex(x => x.id === f.factionId)
        return i < 0 ? f : { ...f, color: factionColor(factions[i], i) }
    }

    function sync(d: RealMapData | null = dataRef.current) {
        const td = draw.current
        if (!td || !d) return
        td.clear()
        td.addFeatures(d.features.filter(f => !hiddenRef.current.has(f.kind) && live.current(f)).map(f => toDraw(withColor(f))))
    }

    function select(f: CanvasFeature) {
        const td = draw.current
        if (!td || hidden.has(f.kind)) return
        setActive({ key: "select" })
        td.setMode("select")
        td.selectFeature(f.id)
        setSelectedId(f.id)
        fly(f)
    }

    function fly(f: CanvasFeature) {
        const m = map.current
        if (!m) return
        if (f.geometry.type === "Point") { m.flyTo({ center: f.geometry.coordinates, zoom: Math.max(m.getZoom(), 11) }); return }
        const pts = f.geometry.type === "LineString" ? f.geometry.coordinates : f.geometry.coordinates[0]
        const xs = pts.map(p => p[0]), ys = pts.map(p => p[1])
        m.fitBounds([Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], { padding: 80, maxZoom: MAX_ZOOM })
    }

    function remove(id: string) {
        const next = commit(d => ({ ...d, features: d.features.filter(f => f.id !== id) }))
        setSelectedId(null)
        sync(next)
    }

    function update(id: string, patch: Partial<Pick<CanvasFeature, "name" | "note" | "color" | "factionId" | "characterId" | "eraId">>) {
        const next = commit(d => ({ ...d, features: d.features.map(f => f.id === id ? { ...f, ...patch } : f) }))
        // ข้อความที่ลบตัวหนังสือจนว่างถูกตัดทิ้งตอนทำความสะอาด — เอาออกจากแผนที่ด้วย
        if (next && !next.features.some(f => f.id === id)) { setSelectedId(null); sync(next); return }
        // สี/ฝ่าย/ยุคเปลี่ยนสิ่งที่แสดง — วาดใหม่ทั้งชุด (ponytail: ทีละชิ้นถ้าช้า)
        if ("color" in patch || "factionId" in patch || "eraId" in patch) { sync(next); if (next?.features.some(f => f.id === id && inEra(f, eraRef.current))) draw.current?.selectFeature(id) }
    }

    // เปลี่ยนยุค → วาดใหม่เฉพาะชิ้นของยุคนั้น
    useEffect(() => {
        if (!ready) return
        setSelectedId(null)
        sync()
    }, [era, ready, places, only, story]) // eslint-disable-line react-hooks/exhaustive-deps

    function exportPng() {
        const m = map.current
        if (!m) return
        m.once("render", () => m.getCanvas().toBlob(b => {
            if (!b) { toast.error("ส่งออกภาพไม่สำเร็จ"); return }
            const a = document.createElement("a")
            a.href = URL.createObjectURL(b)
            a.download = `แผนที่-${data ? REAL_REGIONS[data.region].name : "โลกจริง"}.png`
            a.click()
            setTimeout(() => URL.revokeObjectURL(a.href), 1000)
        }, "image/png"))
        m.triggerRepaint()
    }

    // --- บันทึกอัตโนมัติ ---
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

    // ชื่อจริงของเขต (รหัส → ชื่อ) สำหรับแสดงในแผง — ไฟล์เดียวกับที่แผนที่โหลด เบราว์เซอร์จึงดึงจาก cache
    useEffect(() => {
        if (!region) return
        let alive = true
        fetch(REAL_REGIONS[region].admin).then(r => r.json()).then((j: GeoJSON.FeatureCollection) => {
            if (alive) setAdminNames(new Map(j.features.map(f => [String(f.properties?.code), String(f.properties?.name)])))
        }).catch(() => {})
        return () => { alive = false }
    }, [region])

    // --- สร้างแผนที่เมื่อเลือกภูมิภาค (เปลี่ยนภูมิภาค = สร้างใหม่) ---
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
            const flavor = basemap ?? (document.documentElement.classList.contains("dark") ? "dark" : "light")
            const dark = flavor === "dark" || flavor === "black"
            const base = layers("protomaps", namedFlavor(flavor), { lang: "en" }).filter(l => !NOISE.test(l.id)).map(l => withLabels(l, region))
            const r = REAL_REGIONS[region]
            const ink = dark ? "#f8fafc" : "#0f172a", halo = dark ? "#0f172a" : "#ffffff"
            const label = (id: string, filter: unknown, layout: Record<string, unknown>) => ({
                id, type: "symbol", source: "canvas", filter,
                layout: { "text-field": ["get", "name"], "text-font": ["Noto Sans Medium"], ...layout },
                paint: { "text-color": ink, "text-halo-color": halo, "text-halo-width": 1.5 },
            })
            const m = new maplibregl.Map({
                container: container.current,
                bounds: r.bounds,
                maxBounds: pad(r.bounds),
                maxZoom: MAX_ZOOM,
                attributionControl: { compact: true },
                doubleClickZoom: false, // ดับเบิลคลิกใช้จบเส้นทาง
                canvasContextAttributes: { preserveDrawingBuffer: true }, // ให้ส่งออกภาพ PNG จาก canvas ได้
                // ไม่ให้ TS เทียบ literal ก้อนนี้กับ union ของ StyleSpecification — กิน RAM ตอน tsc หลายร้อย MB
                style: {
                    version: 8,
                    glyphs: `${ASSETS}/fonts/{fontstack}/{range}.pbf`,
                    sprite: `${ASSETS}/sprites/v4/${flavor}`,
                    sources: {
                        protomaps: {
                            type: "vector", url: `pmtiles://${url}`,
                            attribution: '<a href="https://www.openstreetmap.org/copyright" target="_blank">© OpenStreetMap</a> · <a href="https://protomaps.com" target="_blank">Protomaps</a> · <a href="https://www.naturalearthdata.com" target="_blank">Natural Earth</a>',
                        },
                        admin: { type: "geojson", data: r.admin, promoteId: "code" },
                        canvas: { type: "geojson", data: emptyFc() },
                        renames: { type: "geojson", data: emptyFc() },
                        links: { type: "geojson", data: emptyFc() },
                    },
                    layers: [
                        ...base,
                        { id: "admin-fill", type: "fill", source: "admin", paint: { "fill-color": "rgba(0,0,0,0)", "fill-opacity": 0.35 } },
                        { id: "admin-line", type: "line", source: "admin", paint: { "line-color": dark ? "#94a3b8" : "#64748b", "line-width": 0.6, "line-opacity": 0.5 } },
                        // เขตใต้เมาส์ตอนระบาย/ตั้งชื่อเขต
                        { id: "admin-hover", type: "line", source: "admin", paint: { "line-color": ink, "line-width": 2.5, "line-opacity": ["case", ["boolean", ["feature-state", "hover"], false], 0.9, 0] } },
                        {
                            id: "admin-label", type: "symbol", source: "admin",
                            layout: { "text-field": "", "text-font": ["Noto Sans Medium"], "text-size": 14 },
                            paint: { "text-color": ink, "text-halo-color": halo, "text-halo-width": 1.5 },
                        },
                        {
                            id: "renames", type: "symbol", source: "renames",
                            layout: { "text-field": ["get", "name"], "text-font": ["Noto Sans Medium"], "text-size": 13 },
                            paint: { "text-color": dark ? "#fde68a" : "#7c2d12", "text-halo-color": halo, "text-halo-width": 1.5 },
                        },
                        // เส้นทางระหว่างสถานที่ในเรื่อง (location_connections) ที่ปักหมุดทั้งสองฝั่ง
                        { id: "story-links", type: "line", source: "links", paint: { "line-color": dark ? "#fbbf24" : "#b45309", "line-width": 1.5, "line-dasharray": [2, 2], "line-opacity": 0.8 } },
                        { id: "story-links-label", type: "symbol", source: "links", layout: { "text-field": ["get", "name"], "text-font": ["Noto Sans Medium"], "text-size": 11, "symbol-placement": "line-center" }, paint: { "text-color": ink, "text-halo-color": halo, "text-halo-width": 1.5 } },
                        // ป้ายชื่อของสิ่งที่วาด — terra-draw วาดรูปทรงใต้ชั้นเหล่านี้
                        label(LABEL_LAYER, ["all", ["==", ["geometry-type"], "Point"], ["!=", ["get", "kind"], "text"]], { "text-size": 12, "text-offset": [0, 1.1], "text-anchor": "top" }),
                        label("canvas-label-text", ["==", ["get", "kind"], "text"], { "text-size": 18, "text-letter-spacing": 0.08, "text-allow-overlap": true }),
                        label("canvas-label-line", ["==", ["geometry-type"], "LineString"], { "text-size": 12, "symbol-placement": "line", "text-offset": [0, -0.8] }),
                        label("canvas-label-zone", ["==", ["geometry-type"], "Polygon"], { "text-size": 13 }),
                    ],
                } as unknown as StyleSpecification,
            })
            created = m
            m.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right")
            m.on("click", e => on.current.click(e))
            m.on("mousemove", e => on.current.move(e))
            m.on("load", async () => {
                if (cancelled) return
                const td = await createDraw(m, LABEL_LAYER, TOOLS)
                if (cancelled) { td.stop(); return }
                td.on("finish", (id, ctx) => on.current.finish(String(id), ctx))
                td.on("select", id => setSelectedId(String(id)))
                td.on("deselect", () => setSelectedId(null))
                map.current = m
                draw.current = td
                sync()
                td.setMode("select")
                setReady(true)
            })
        })().catch(e => toast.error("โหลดแผนที่ไม่สำเร็จ", { description: e instanceof Error ? e.message : String(e) }))
        return () => {
            cancelled = true
            setReady(false)
            setSelectedId(null)
            try { draw.current?.stop() } catch { /* แผนที่ถูกลบไปก่อนแล้ว */ }
            draw.current = null
            map.current = null
            created?.remove()
        }
    }, [region, basemap, tileUrls]) // eslint-disable-line react-hooks/exhaustive-deps -- sync อ่าน state ผ่าน ref สร้างแผนที่ใหม่เฉพาะเมื่อภูมิภาค/ธีมเปลี่ยน

    // --- วาดชั้นป้ายชื่อ/เขต/ชื่อที่เปลี่ยน ใหม่ทุกครั้งที่ข้อมูลเปลี่ยน ---
    useEffect(() => {
        const m = map.current
        if (!ready || !m || !data) return
        const capital = new Set(story.capitals.map(c => c.locationId))
        const tally = (id: string) => {
            if (!showStory) return ""
            const sc = story.scenes.filter(x => x.locationId === id && happensIn(x.eraId, era)).length
            const lo = story.lore.filter(x => x.locationId === id && startedBy(x.eraId, era, rank)).length
            const cr = story.creatures.filter(x => x.locationId === id).length
            const th = story.things.filter(x => x.locationId === id).length
            return [sc && `ฉาก ${sc}`, lo && `ตำนาน ${lo}`, cr && `สิ่งมีชีวิต ${cr}`, th && `ของ ${th}`].filter(Boolean).map(t => `\n${t}`).join("")
        }
        const placeName = new Map(places.map(p => [p.id, (capital.has(p.id) ? `★ ${p.name}` : p.name) + tally(p.id)])) // ★ = เมืองหลวงของฝ่ายใดฝ่ายหนึ่ง
        ;(m.getSource("canvas") as GeoJSONSource).setData(fc(data.features.filter(f => !hidden.has(f.kind) && live.current(f)).flatMap(f => {
            const name = f.kind === "place" ? placeName.get(f.locationId!) : f.name
            return name ? [{ type: "Feature", properties: { kind: f.kind, name }, geometry: f.geometry } as GeoJSON.Feature] : []
        })))
        ;(m.getSource("renames") as GeoJSONSource).setData(fc(data.renames.map(r => point(r.at, { name: r.to }))))
        const pinAt = new Map(data.features.flatMap(f => f.kind === "place" ? [[f.locationId!, f.geometry.coordinates as LngLat]] : []))
        ;(m.getSource("links") as GeoJSONSource).setData(fc(!showLinks ? [] : story.links.flatMap(l => {
            const a = pinAt.get(l.source), b = pinAt.get(l.target)
            return a && b ? [{ type: "Feature", properties: { name: l.label ?? "" }, geometry: { type: "LineString", coordinates: [a, b] } } as GeoJSON.Feature] : []
        })))
        const fills = areaFills(data).flatMap(([code, color]) => [code, color])
        m.setPaintProperty("admin-fill", "fill-color", fills.length ? ["match", ["get", "code"], ...fills, "rgba(0,0,0,0)"] as never : "rgba(0,0,0,0)")
        const names = Object.entries(data.areaNames).flat()
        m.setLayoutProperty("admin-label", "text-field", names.length ? ["match", ["get", "code"], ...names, ""] as never : "")
        // ซ่อนป้ายเดิมของชื่อที่เปลี่ยน — ponytail: ซ่อนตามชื่อ ชื่อซ้ำที่อื่นก็หายด้วย (ปักตามพิกัดต้องใช้ feature id ซึ่ง tile ไม่มีให้คงที่)
        const hiddenNames = data.renames.map(r => r.from)
        for (const l of m.getStyle().layers) {
            const orig = (l.metadata as { orig?: unknown } | undefined)?.orig
            if (orig === undefined) continue
            const own = hiddenNames.length ? ["!", ["in", ["get", "name"], ["literal", hiddenNames]]] : null
            m.setFilter(l.id, (own ? (orig ? ["all", orig, own] : own) : orig ?? null) as never)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps -- areaFills อ่านจาก areaView/areaLayer/focusFaction/relations ที่อยู่ในรายการแล้ว
    }, [ready, data, places, factions, hidden, areaView, areaLayer, focusFaction, relations, era, showLinks, showStory, only, story])

    /** สีของแต่ละเขตตามมุมมองเขต: [รหัสเขต, สี][] */
    function areaFills(d: RealMapData): [string, string][] {
        const colorOf = new Map(factions.map((f, i) => [f.id, factionColor(f, i)]))
        if (areaLayer) {
            const cat = new Map(areaLayer.categories.map(c => [c.id, c.color]))
            return Object.entries(areaLayer.assign).flatMap(([code, c]) => cat.has(c) ? [[code, cat.get(c)!] as [string, string]] : [])
        }
        if (areaView === "diplomacy") {
            const rel = focusFaction ? relationsOf(focusFaction, relations) : {}
            return Object.entries(effectiveTerritories(d, era)).flatMap(([code, fid]): [string, string][] => !colorOf.has(fid) ? []
                : [[code, fid === focusFaction ? colorOf.get(fid)! : RELATION_META[rel[fid]]?.color ?? "#cbd5e1"]])
        }
        return Object.entries(effectiveTerritories(d, era)).flatMap(([code, fid]) => colorOf.has(fid) ? [[code, colorOf.get(fid)!] as [string, string]] : [])
    }

    // --- เครื่องมือ → โหมดของ terra-draw + เคอร์เซอร์ ---
    const tool = toolByKey(active.key)
    useEffect(() => {
        const td = draw.current
        if (!ready || !td) return
        const target = tool.drawMode ?? "static"
        if (td.getMode() !== target) td.setMode(target)
        const c = map.current?.getCanvas()
        if (c) c.style.cursor = target === "static" ? "crosshair" : ""
        if (!tool.onMapMove) clearHover()
    }, [tool, ready])

    // ?focus=location:<id>
    useEffect(() => {
        if (!ready || !focus?.startsWith("location:")) return
        const id = focus.slice("location:".length)
        const pin = dataRef.current?.features.find(f => f.locationId === id)
        if (pin) select(pin)
        else {
            toast.info("สถานที่นี้ยังไม่ได้ปักหมุดบนแผนที่โลกจริง", { description: "คลิกบนแผนที่เพื่อปักหมุดได้เลย" })
            if (places.some(p => p.id === id)) setActive({ key: "pin", arg: id })
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps -- ครั้งเดียวตอนแผนที่พร้อม
    }, [ready])

    // คำสั่งจากหน้าสร้างโลก: ส่องหา / ไปที่สถานที่ / เริ่มวางสถานที่ใหม่ / เลือกหมุดเอง
    useEffect(() => { if (world) setOnly(world.spotlight) }, [world?.spotlight]) // eslint-disable-line react-hooks/exhaustive-deps
    useEffect(() => { if (selectedId) world?.onPlacePick() }, [selectedId]) // eslint-disable-line react-hooks/exhaustive-deps
    useEffect(() => { if (world?.spotlight || world?.detail) setSelectedId(null) }, [!!world?.detail]) // eslint-disable-line react-hooks/exhaustive-deps
    useEffect(() => {
        const j = world?.jump
        if (!ready || !j) return
        const pin = dataRef.current?.features.find(f => f.kind === "place" && f.locationId === j.id)
        if (pin) select(pin)
        else if (places.some(p => p.id === j.id)) { toast.info("สถานที่นี้ยังไม่ได้ปักหมุด", { description: "คลิกบนแผนที่เพื่อวางหมุด" }); setActive({ key: "pin", arg: j.id }) }
        // eslint-disable-next-line react-hooks/exhaustive-deps -- สั่งใหม่เมื่อ n เปลี่ยนเท่านั้น
    }, [world?.jump?.n, ready])
    useEffect(() => {
        const n = world?.newPlace
        if (!ready || !n) return
        setDraft(null); setActive({ key: "new-place", arg: n.name })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [world?.newPlace?.n, ready])

    // ปุ่มลัด: ผูกครั้งเดียว เรียกผ่าน ref
    useEffect(() => {
        const handler = (e: KeyboardEvent) => on.current.key(e)
        window.addEventListener("keydown", handler)
        return () => window.removeEventListener("keydown", handler)
    }, [])

    function clearHover() {
        if (hoverCode.current) map.current?.setFeatureState({ source: "admin", id: hoverCode.current }, { hover: false })
        hoverCode.current = null
        setHoverName(null)
    }

    // --- สิ่งที่เครื่องมือเรียกใช้ได้ (สร้างใหม่ทุก render — listener จึงเห็น state ล่าสุด) ---
    function areaAt(e: MapMouseEvent) {
        const f = map.current?.queryRenderedFeatures(e.point, { layers: ["admin-fill"] })[0]
        const code = f?.properties?.code as string | undefined
        return code ? { code, name: String(f!.properties.name) } : null
    }

    function hoverArea(e: MapMouseEvent) {
        const area = areaAt(e)
        if ((area?.code ?? null) === hoverCode.current) return
        clearHover()
        if (!area) return
        hoverCode.current = area.code
        map.current?.setFeatureState({ source: "admin", id: area.code }, { hover: true })
        setHoverName(dataRef.current?.areaNames[area.code] ?? area.name)
    }

    async function createPlace(name: string) {
        const res = await createLocation({ novelId, name, type: "city" })
        if (!res.success || !res.data) { toast.error("สร้างสถานที่ไม่สำเร็จ", { description: res.error }); return null }
        const created = { id: res.data.id, name: res.data.name }
        setPlaces(ps => [...ps, created])
        return created
    }

    // สถานที่ย่อยจากต้นไม้ — ซ้อนใต้สถานที่ที่เลือก (ตรวจความลึกเหมือนหน้าสร้างโลก) ยังไม่ปักหมุด
    async function createChild(parentId: string, name: string) {
        const check = await validateLocationDepth(parentId)
        if (!check.valid) { toast.error("ซ้อนสถานที่ลึกเกินไป", { description: check.error }); return false }
        const res = await createLocation({ novelId, name, type: "building", parentLocationId: parentId })
        if (!res.success || !res.data) { toast.error("สร้างสถานที่ไม่สำเร็จ", { description: res.error }); return false }
        setPlaces(ps => [...ps, { id: res.data.id, name: res.data.name, type: res.data.type, parentId }])
        return true
    }

    const ctx: ToolContext | null = ready && map.current && draw.current && data ? {
        activeKey: active.key, arg: active.arg, era, data, map: map.current, draw: draw.current,
        places, factions, adminLabel: REAL_REGIONS[data.region].adminLabel, hoverName, areaView, areaLayer, setAreaView,
        commit, sync, areaAt, hoverArea, createPlace, setTab, setDraft,
        setTool: (key, arg) => setActive({ key, arg }),
        addAndSelect: f => {
            const td = draw.current!
            sync(commit(d => ({ ...d, features: [...d.features, f] }))) // ปากกา → เส้นทาง และใช้รูปทรงที่ลดจุดแล้ว
            setActive({ key: "select" })
            td.setMode("select")
            if (td.hasFeature(f.id)) td.selectFeature(f.id)
            setSelectedId(f.id)
            setFreshId(f.id)
        },
    } : null

    // --- listener ของแผนที่/terra-draw: ส่งต่อให้เครื่องมือที่ใช้อยู่ ---
    on.current.finish = (id, fin) => {
        const td = draw.current
        const snap = td?.getSnapshotFeature(id)
        if (!td || !snap || !ctx) return
        const geometry = geometryOf(snap)
        if (fin.action !== "draw") {
            // ลากย้าย/แก้จุดด้วยเครื่องมือเลือก — terra-draw มีรูปทรงใหม่อยู่แล้ว แค่เก็บลงข้อมูล
            commit(d => ({ ...d, features: d.features.map(f => f.id === id ? { ...f, geometry } : f) }))
            return
        }
        if (tool.onFinish) tool.onFinish(ctx, id, geometry)
        else td.removeFeatures([id])
    }
    on.current.click = e => { if (ctx) tool.onMapClick?.(ctx, e) }
    on.current.move = e => { if (ctx) tool.onMapMove?.(ctx, e) }

    on.current.key = e => {
        const t = e.target as HTMLElement | null
        if (t?.closest("input, textarea, select, [contenteditable=true], [role=dialog], [role=listbox], [role=menu]")) return
        const mod = e.metaKey || e.ctrlKey
        const key = e.key.toLowerCase()
        if (mod && key === "z") { e.preventDefault(); if (e.shiftKey) redo(); else undo(); return }
        if (mod && key === "y") { e.preventDefault(); redo(); return }
        if (mod || e.altKey || !ready) return
        if (e.key === "Escape") {
            if (active.key !== "select") setActive({ key: "select" })
            else if (selectedId) { draw.current?.deselectFeature(selectedId); setSelectedId(null) }
            return
        }
        if ((e.key === "Delete" || e.key === "Backspace") && selectedId) { e.preventDefault(); remove(selectedId); return }
        const hit = TOOLS.find(x => x.shortcut?.toLowerCase() === key)
        if (hit) { e.preventDefault(); pickTool(hit.key) }
    }

    function pickTool(key: string) {
        setDraft(null)
        const t = toolByKey(key)
        if (t.onActivate && ctx) t.onActivate(ctx)
        else setActive({ key })
    }

    function commitDraft(value: string) {
        const name = value.trim()
        if (!draft) return
        if (draft.kind === "area") {
            commit(d => {
                const areaNames = { ...d.areaNames }
                if (name && name !== draft.original) areaNames[draft.code] = name
                else delete areaNames[draft.code]
                return { ...d, areaNames }
            })
        } else if (name && name !== draft.from) {
            commit(d => ({ ...d, renames: [...d.renames.filter(r => r.from !== draft.from), { from: draft.from, to: name, at: draft.at }] }))
        }
        setDraft(null)
    }

    function legendOf(): { key: string; label: string; color: string; n?: number }[] {
        if (!data) return []
        const count = (m: Record<string, string>) => { const c: Record<string, number> = {}; for (const v of Object.values(m)) c[v] = (c[v] ?? 0) + 1; return c }
        if (areaLayer) {
            const n = count(areaLayer.assign)
            return areaLayer.categories.filter(c => n[c.id]).map(c => ({ key: c.id, label: c.name, color: c.color, n: n[c.id] }))
        }
        const n = count(effectiveTerritories(data, era))
        if (areaView === "diplomacy") {
            const focusF = factions.find(f => f.id === focusFaction)
            if (!focusF || !Object.keys(n).length) return []
            const rel = relationsOf(focusF.id, relations)
            const used = new Set(Object.keys(n).filter(id => id !== focusF.id).map(id => rel[id] ?? "none"))
            return [
                { key: focusF.id, label: focusF.name, color: factionColor(focusF, factions.indexOf(focusF)) },
                ...Object.entries(RELATION_META).filter(([k]) => used.has(k)).map(([k, m]) => ({ key: k, label: m.label, color: m.color })),
                ...(used.has("none") ? [{ key: "none", label: "ไม่มีความสัมพันธ์", color: "#cbd5e1" }] : []),
            ]
        }
        return factions.map((f, i) => ({ key: f.id, label: f.name, color: factionColor(f, i), n: n[f.id] })).filter(x => x.n)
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
                <p className="mt-1 text-sm text-muted-foreground">แผนที่จริงจาก OpenStreetMap — วาดเส้นทาง เขต โน้ต ปักหมุดสถานที่ในเรื่อง แบ่งเขตตามฝ่าย และเปลี่ยนชื่อเมืองเป็นชื่อในเรื่องได้ ข้อมูลจริงข้างใต้ไม่ถูกแก้</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {(Object.keys(REAL_REGIONS) as RegionKey[]).map(k => (
                        <button key={k} type="button" onClick={() => { const d = emptyRealMap(k); dataRef.current = d; setData(d) }}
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
    const selected = data.features.find(f => f.id === selectedId) ?? null
    const hint = ctx ? (tool.hintText ? tool.hintText(ctx) : tool.hint) : null
    // คำอธิบายสีบนแผนที่ตามมุมมองเขต — แสดงเมื่อมีเขตที่ระบายแล้ว
    const legend = legendOf()

    return (
        <div className="flex min-h-0 flex-1">
            <PlaceTree data={data} places={places} era={era} rank={rank} capitals={new Set(story.capitals.map(c => c.locationId))}
                selectedLocationId={selected?.locationId ?? null} onSelect={select}
                onPin={id => { setDraft(null); setActive({ key: "pin", arg: id }) }}
                onNewPlace={name => { setDraft(null); setActive({ key: "new-place", arg: name }) }} onNewChild={createChild} extra={world?.index} />
            <div className="relative min-w-0 flex-1">
                {/* MapLibre ใส่ .maplibregl-map { position: relative } ทับ absolute/inset ของ element ที่มันจับ — จึงให้ชั้นนอกยืดเต็ม ชั้นในเต็มชั้นนอก */}
                <div className="absolute inset-0"><div ref={container} className="h-full w-full" /></div>
                {!ready && <div className="absolute inset-0 grid place-items-center text-sm text-muted-foreground"><Loader2 className="size-5 animate-spin" /></div>}
                <CanvasToolbar active={active.key} disabled={!ready} canUndo={past.current.length > 0} canRedo={future.current.length > 0}
                    onPick={pickTool} onUndo={undo} onRedo={redo} />
                {hint && (
                    <div role="status" className="absolute top-3 left-1/2 z-10 flex max-w-[60%] -translate-x-1/2 items-center gap-2 rounded-md border bg-background/95 px-3 py-1.5 text-sm shadow">
                        <span className="truncate">{hint}</span>
                        <kbd className="shrink-0 text-xs text-muted-foreground">Esc</kbd>
                        <Button size="icon" variant="ghost" className="size-6 shrink-0" aria-label="เลิก" onClick={() => setActive({ key: "select" })}><X className="size-3.5" /></Button>
                    </div>
                )}
                {story.eras.length > 0 && (
                    <label className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border bg-background/95 py-1 pr-1 pl-3 text-sm shadow-md">
                        <span className="text-muted-foreground">ยุค</span>
                        <select value={era ?? ""} onChange={e => setEra(e.target.value || null)} aria-label="ยุคที่แสดง"
                            className="h-7 rounded-full border-0 bg-muted px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">
                            <option value="">ทุกยุค</option>
                            {story.eras.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}
                        </select>
                    </label>
                )}
                {legend.length > 0 && (
                    <ul aria-label="คำอธิบายสี" className="absolute bottom-8 left-3 z-10 max-w-56 space-y-1 rounded-md border bg-background/95 px-3 py-2 text-xs shadow">
                        {areaView === "diplomacy" && <li className="font-medium">การทูต</li>}
                        {areaLayer && <li className="font-medium">{areaLayer.name}</li>}
                        {legend.map(x => (
                            <li key={x.key} className="flex items-center gap-2">
                                <span aria-hidden className="size-3 shrink-0 rounded-sm" style={{ background: x.color }} />
                                <span className="min-w-0 flex-1 truncate">{x.label}</span>
                                {x.n !== undefined && <span className="text-muted-foreground">{x.n}</span>}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {world?.detail ?? <RealMapPanel novelId={novelId} data={data} status={status} places={places}
                adminNames={adminNames} selected={selected} freshId={freshId} hidden={hidden} draft={draft} tab={tab} onTab={setTab}
                story={story} factionColor={factionColor}
                placeEditor={id => <PlaceEditor novelId={novelId} loc={places.find(x => x.id === id)} places={places} factions={factions} story={story} era={era} rank={rank}
                    onPatch={(lid, patch) => setPlaces(ps => ps.map(x => x.id === lid ? { ...x, ...patch } : x))}
                    onCapitals={(lid, next) => setStory(st => ({ ...st, capitals: [...st.capitals.filter(c => c.locationId !== lid), ...next] }))}
                    onLinks={links => setStory(st => ({ ...st, links }))} onStory={setStory} />}
                layersExtra={<div className="space-y-2 border-t pt-3">
                    <label className="flex items-center gap-2 text-sm">
                        <span className="flex-1">ธีมแผนที่</span>
                        <select value={data.basemap ?? ""} aria-label="ธีมแผนที่" className="h-8 rounded-md border bg-background px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            onChange={e => { const v = e.target.value as Basemap | ""; commit(d => { const n = { ...d }; if (v) n.basemap = v; else delete n.basemap; return n }) }}>
                            <option value="">ตามธีมของแอป</option>
                            {(Object.keys(BASEMAPS) as Basemap[]).map(k => <option key={k} value={k}>{BASEMAPS[k]}</option>)}
                        </select>
                    </label>
                    <label className="block space-y-1 text-sm">
                        <span className="text-muted-foreground">ส่องหา: โชว์เฉพาะสถานที่ที่มี…</span>
                        <select value={only} onChange={e => setOnly(e.target.value)} aria-label="โชว์เฉพาะสถานที่ที่มี"
                            className="h-8 w-full rounded-md border bg-background px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">
                            <option value="">ทั้งหมด</option>
                            {story.entityOptions.length > 0 && <optgroup label="สิ่งมีชีวิต">{story.entityOptions.map(e => <option key={e.id} value={`entity:${e.id}`}>{e.name}</option>)}</optgroup>}
                            {story.itemOptions.length > 0 && <optgroup label="ของ">{story.itemOptions.map(i => <option key={i.id} value={`item:${i.id}`}>{i.name}</option>)}</optgroup>}
                            {story.cultures.length > 0 && <optgroup label="ภาษา/วัฒนธรรม/ศาสนา">{story.cultures.map(c => <option key={c.id} value={`culture:${c.id}`}>{c.name}</option>)}</optgroup>}
                        </select>
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" checked={showStory} onChange={e => setShowStory(e.target.checked)} className="size-4" />
                        <span className="flex-1">แสดงจำนวนฉาก/ตำนาน/สิ่งมีชีวิต/ของที่หมุด</span>
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" checked={showLinks} onChange={e => setShowLinks(e.target.checked)} className="size-4" />
                        <span className="flex-1">เส้นเชื่อมสถานที่จากหน้าสถานที่</span>
                        <span className="text-xs text-muted-foreground">{story.links.length}</span>
                    </label>
                    <Button size="sm" variant="outline" className="w-full" disabled={!ready} onClick={exportPng}><Download className="size-3.5" /> ส่งออกภาพ PNG</Button>
                </div>}
                areasTab={<AreasTab data={{ ...data, territories: effectiveTerritories(data, era) }} adminLabel={r.adminLabel} factions={factions} factionColor={factionColor}
                    areaView={areaView} onAreaView={setAreaView} diplomacyFocus={focusFaction} onDiplomacyFocus={setDiplomacyFocus}
                    cultures={story.cultures}
                    paintArg={active.key === "brush" ? active.arg : undefined} commit={commit}
                    // กดสิ่งที่ระบายอยู่ซ้ำ = เลิกระบาย
                    onPaint={id => setActive(a => a.key === "brush" && a.arg === id ? { key: "select" } : { key: "brush", arg: id })} />}
                onRegion={k => { if (k !== data.region) commit(d => ({ ...d, region: k })) }}
                onSelect={select} onFly={fly} onUpdate={update} onRemove={remove}
                onToggleLayer={k => {
                    const next = new Set(hidden)
                    if (next.has(k)) next.delete(k)
                    else next.add(k)
                    hiddenRef.current = next
                    setHidden(next)
                    setSelectedId(null)
                    sync()
                }}
                onRenameMode={k => { setDraft(null); setActive({ key: k === "area" ? "rename-area" : "rename-label" }) }}
                onCommitDraft={commitDraft} onCancelDraft={() => setDraft(null)}
                onRemoveRename={from => commit(d => ({ ...d, renames: d.renames.filter(y => y.from !== from) }))}
                onRemoveAreaName={code => commit(d => { const areaNames = { ...d.areaNames }; delete areaNames[code]; return { ...d, areaNames } })}
                onFlyTo={(at, zoom) => map.current?.flyTo({ center: at, zoom })} />}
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

// ชั้นของโลกจริงที่นิยายไม่ต้องใช้: อาคาร จุดสนใจ ป้ายตำบล ถนนเล็ก/อุโมงค์/สะพาน ที่ดินเฉพาะทาง ลำธาร ราง
// ponytail: ซ่อนด้วยชื่อชั้นของ Protomaps (v5) — อัปเดตแพ็กเกจแล้วชื่ออาจเปลี่ยน ชั้นใหม่จะโผล่กลับมาเอง ไม่พัง
const NOISE = /^(buildings|address_label|pois|places_subplace|roads_(oneway|shields|labels_minor|minor|other|link|pier|runway|taxiway|rail|tunnels_|bridges_(other|minor|link))|water_stream|water_waterway_label|landuse_(hospital|industrial|school|zoo|aerodrome|runway|pedestrian|pier|urban_green))/
// ซูมลึกกว่านี้เห็นระดับตรอกซอย ไม่มีประโยชน์ต่อการเล่าเรื่อง (ไทยมีไทล์ถึง z14 แต่ไม่ใช้)
const MAX_ZOOM = 11
const pad = ([w, s, e, n]: readonly number[]): [number, number, number, number] => [w - 8, s - 6, e + 8, n + 6]
const emptyFc = () => fc([])
const fc = (features: GeoJSON.Feature[]): GeoJSON.FeatureCollection => ({ type: "FeatureCollection", features })
const point = (at: LngLat, properties: Record<string, string>): GeoJSON.Feature => ({ type: "Feature", properties, geometry: { type: "Point", coordinates: at } })
