// แผนที่โลกจริง: ภูมิภาคที่มีให้ และข้อมูลที่นักเขียนวางทับ (หมุด เขตของฝ่าย ชื่อที่เปลี่ยน)
// ข้อมูลแผนที่จริงข้างใต้ (OSM ผ่าน PMTiles) ไม่ถูกแก้ — ทุกอย่างที่นักเขียนเพิ่มอยู่ใน RealMapData
// ไฟล์นี้ pure (ไม่มี DB/DOM) ใช้ได้ทั้งฝั่ง server และ client — ตรวจด้วย lib/real-map.check.ts

export type LngLat = [number, number]

export const REAL_REGIONS = {
    thailand: {
        name: "ประเทศไทย",
        file: "basemaps/thailand.pmtiles", // บน R2 — สร้างด้วย scripts/make-basemaps.sh
        admin: "/real-maps/thailand-admin1.geojson", // เขตจังหวัด (Natural Earth) — scripts/make-real-admin.mjs
        adminLabel: "จังหวัด",
        bounds: [97.3, 5.6, 105.7, 20.5] as [number, number, number, number],
        // OSM name = ภาษาท้องถิ่น (ไทย) จึงมาก่อน name:en
        labels: ["name:th", "name", "name:en"],
    },
    china: {
        name: "จีน",
        file: "basemaps/china.pmtiles",
        admin: "/real-maps/china-admin1.geojson",
        adminLabel: "มณฑล",
        bounds: [73.5, 18, 135, 53.6] as [number, number, number, number],
        labels: ["name:th", "name:en", "name"], // name = ภาษาจีน — คนไทยอ่านอังกฤษง่ายกว่า
    },
} as const

export type RegionKey = keyof typeof REAL_REGIONS
export const isRegion = (v: unknown): v is RegionKey => typeof v === "string" && v in REAL_REGIONS

/** ชื่อเมือง/สถานที่บนแผนที่ฐานที่นักเขียนเปลี่ยน — ซ่อนป้ายเดิมที่ชื่อ from แล้ววางป้ายใหม่ที่ at */
export type Rename = { from: string; to: string; at: LngLat }

/** สิ่งที่นักเขียนวาดบนกระดาน: หมุดสถานที่ในเรื่อง โน้ต ข้อความ เส้นทาง เขตพิเศษ */
export type FeatureKind = "place" | "note" | "text" | "route" | "zone" | "army"
export type CanvasGeometry =
    | { type: "Point"; coordinates: LngLat }
    | { type: "LineString"; coordinates: LngLat[] }
    | { type: "Polygon"; coordinates: LngLat[][] }
export type CanvasFeature = {
    id: string
    kind: FeatureKind
    geometry: CanvasGeometry
    name?: string
    note?: string
    color?: string // #rrggbb
    locationId?: string // เฉพาะ place — ผูกกับตาราง locations
    factionId?: string // กองทัพเป็นของฝ่ายไหน (factions) — สีตามฝ่าย
    characterId?: string // เส้นทาง = การเดินทางของตัวละคร (characters)
    eraId?: string // อยู่ในยุคไหน (eras) — ไม่มี = ทุกยุค
}

/** ธีมแผนที่ฐาน (Protomaps flavor) */
export const BASEMAPS = { light: "สว่าง", dark: "มืด", white: "ขาว", grayscale: "เทา", black: "ดำ" } as const
export type Basemap = keyof typeof BASEMAPS

/**
 * ชั้นระบายที่นักเขียนสร้างเอง (เช่น วัฒนธรรม ศาสนา ภาษา) — แต่ละชั้นมีหมวดของตัวเอง แล้วระบายเขตการปกครองตามหมวด
 * ชั้นของฝ่ายไม่อยู่ในนี้ ใช้ territories (ผูกตาราง factions)
 */
export type AreaCategory = { id: string; name: string; color: string }
export type AreaLayer = { id: string; name: string; categories: AreaCategory[]; assign: Record<string, string> } // assign: รหัสเขต → id หมวด

export type RealMapData = {
    region: RegionKey
    features: CanvasFeature[]
    areaLayers: AreaLayer[]
    territories: Record<string, string> // รหัสเขต (adm1_code) → factionId — ค่าตั้งต้นของทุกยุค
    eraTerritories?: Record<string, Record<string, string>> // ยุค (eras.id) → รหัสเขต → factionId ที่ทับค่าตั้งต้นเฉพาะยุคนั้น (NO_OWNER = ไม่มีใครครองในยุคนั้น)
    areaNames: Record<string, string> // รหัสเขต → ชื่อในเรื่อง (แทนชื่อจังหวัด/มณฑลจริง)
    renames: Rename[]
    basemap?: Basemap // ไม่มี = ตามธีมของแอป
}

export const emptyRealMap = (region: RegionKey): RealMapData => ({ region, features: [], areaLayers: [], territories: {}, areaNames: {}, renames: [] })

const MAX_ITEMS = 2000 // ponytail: เพดานกันข้อมูลบวม — นิยายเรื่องเดียวไม่น่าเกิน
const MAX_POINTS = 2000 // จุดต่อรูปทรงหนึ่งชิ้น (หลังลดจุดแล้ว)
const MAX_NAME = 120
const MAX_NOTE = 2000
const MAX_LAYERS = 20
const MAX_CATEGORIES = 50
const GEOM_OF: Record<FeatureKind, CanvasGeometry["type"]> = { place: "Point", note: "Point", text: "Point", route: "LineString", zone: "Polygon", army: "Point" }
export const FEATURE_KINDS = Object.keys(GEOM_OF) as FeatureKind[]

const isLngLat = (v: unknown): v is LngLat =>
    Array.isArray(v) && v.length === 2 && v.every(n => typeof n === "number" && Number.isFinite(n))
    && Math.abs(v[0]) <= 180 && Math.abs(v[1]) <= 90

// 5 ตำแหน่ง ≈ 1 เมตร — พอสำหรับนิยาย และ JSON สั้นลง
const round = (n: number) => Math.round(n * 1e5) / 1e5
const roundPt = (p: LngLat): LngLat => [round(p[0]), round(p[1])]

const cleanName = (v: unknown, max = MAX_NAME) => typeof v === "string" ? v.trim().slice(0, max) : ""
const isColor = (v: unknown): v is string => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v)

function record<T>(raw: unknown, keep: (v: unknown) => T | undefined): Record<string, T> {
    const out: Record<string, T> = {}
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out
    for (const [k, v] of Object.entries(raw).slice(0, MAX_ITEMS)) {
        const x = keep(v)
        if (x !== undefined && k.length <= 100) out[k] = x
    }
    return out
}

/**
 * ลดจุดของเส้น (Douglas–Peucker) — เส้นที่วาดด้วยปากกามีจุดถี่มาก
 * ความคลาดเคลื่อนที่ยอมได้ = 0.2% ของด้านยาวของกรอบเส้น จึงได้ผลเท่ากันทุกระดับซูมที่วาด
 */
export function simplify(points: LngLat[], ratio = 0.002): LngLat[] {
    if (points.length <= 2) return points
    const xs = points.map(p => p[0]), ys = points.map(p => p[1])
    const tol = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) * ratio
    if (!tol) return [points[0], points[points.length - 1]]
    const keep = new Uint8Array(points.length)
    keep[0] = keep[points.length - 1] = 1
    const stack: [number, number][] = [[0, points.length - 1]]
    while (stack.length) {
        const [a, b] = stack.pop()!
        const [ax, ay] = points[a], [bx, by] = points[b]
        const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy)
        let far = -1, dist = tol
        for (let i = a + 1; i < b; i++) {
            const [px, py] = points[i]
            const d = len ? Math.abs(dy * px - dx * py + bx * ay - by * ax) / len : Math.hypot(px - ax, py - ay)
            if (d > dist) { dist = d; far = i }
        }
        if (far >= 0) { keep[far] = 1; stack.push([a, far], [far, b]) }
    }
    return points.filter((_, i) => keep[i])
}

function cleanLine(raw: unknown, min: number): LngLat[] | null {
    if (!Array.isArray(raw)) return null
    const pts = raw.filter(isLngLat).map(roundPt)
    return pts.length >= min ? simplify(pts).slice(0, MAX_POINTS) : null
}

function cleanGeometry(kind: FeatureKind, raw: unknown): CanvasGeometry | null {
    const g = raw as { type?: unknown; coordinates?: unknown } | null
    if (!g || g.type !== GEOM_OF[kind]) return null
    if (g.type === "Point") return isLngLat(g.coordinates) ? { type: "Point", coordinates: roundPt(g.coordinates) } : null
    if (g.type === "LineString") {
        const line = cleanLine(g.coordinates, 2)
        return line && line.length >= 2 ? { type: "LineString", coordinates: line } : null
    }
    // Polygon: ใช้วงนอกวงเดียว (เครื่องมือวาดไม่สร้างรู) และต้องปิดวง
    const ring = cleanLine(Array.isArray(g.coordinates) ? g.coordinates[0] : null, 4)
    if (!ring || ring.length < 4) return null
    const [f, l] = [ring[0], ring[ring.length - 1]]
    if (f[0] !== l[0] || f[1] !== l[1]) ring.push(f)
    return { type: "Polygon", coordinates: [ring] }
}

const cleanId = (v: unknown) => typeof v === "string" && v && v.length <= 100 ? v : null

function cleanFeature(raw: unknown): CanvasFeature | null {
    const o = raw as Record<string, unknown> | null
    if (!o || typeof o.id !== "string" || !o.id || o.id.length > 100) return null
    const kind = o.kind as FeatureKind
    if (!(kind in GEOM_OF)) return null
    const geometry = cleanGeometry(kind, o.geometry)
    if (!geometry) return null
    const f: CanvasFeature = { id: o.id, kind, geometry }
    if (kind === "place") {
        if (typeof o.locationId !== "string" || !o.locationId) return null
        f.locationId = o.locationId
    } else {
        const name = cleanName(o.name)
        if (name) f.name = name
        // ข้อความที่ไม่มีตัวหนังสือไม่มีความหมาย
        if (kind === "text" && !name) return null
    }
    const note = cleanName(o.note, MAX_NOTE)
    if (note) f.note = note
    if (isColor(o.color)) f.color = o.color.toLowerCase()
    for (const k of ["factionId", "characterId", "eraId"] as const) { const v = cleanId(o[k]); if (v) f[k] = v }
    if (kind !== "army") delete f.factionId
    if (kind !== "route") delete f.characterId
    return f
}


function cleanLayer(raw: unknown): AreaLayer | null {
    const o = raw as Record<string, unknown> | null
    const id = cleanId(o?.id), name = cleanName(o?.name)
    if (!o || !id || !name) return null
    const seen = new Set<string>()
    const categories = (Array.isArray(o.categories) ? o.categories : []).flatMap(c => {
        const x = c as Record<string, unknown> | null
        const cid = cleanId(x?.id), cname = cleanName(x?.name)
        if (!cid || !cname || seen.has(cid)) return []
        seen.add(cid)
        return [{ id: cid, name: cname, color: isColor(x?.color) ? x.color.toLowerCase() : "#64748b" }]
    }).slice(0, MAX_CATEGORIES)
    const known = new Set(categories.map(c => c.id))
    // เขตที่ชี้หมวดที่ถูกลบไปแล้ว ตัดทิ้ง
    return { id, name, categories, assign: record(o.assign, v => typeof v === "string" && known.has(v) ? v : undefined) }
}

/**
 * ข้อมูลจาก client/DB → รูปที่ถูกต้องเสมอ (ตัดของเสีย ไม่ throw) — null ถ้าไม่มีภูมิภาคที่รู้จัก
 * อ่านรูปเก่า (pins: locationId → พิกัด) ได้ด้วย แปลงเป็น feature ชนิด place — แถวเก่าใน DB จึงไม่ต้องแก้
 */
export function sanitizeRealMap(raw: unknown): RealMapData | null {
    if (!raw || typeof raw !== "object") return null
    const r = raw as Record<string, unknown>
    if (!isRegion(r.region)) return null
    const legacy = Object.entries(record(r.pins, v => isLngLat(v) ? v : undefined))
        .map(([locationId, at]) => ({ id: `place-${locationId}`, kind: "place", locationId, geometry: { type: "Point", coordinates: at } }))
    const seen = new Set<string>(), placed = new Set<string>()
    const features: CanvasFeature[] = []
    // ตัวท้ายชนะ: หมุดของสถานที่เดียวกันซ้ำ = เก็บอันล่าสุด
    for (const x of [...legacy, ...(Array.isArray(r.features) ? r.features : [])].reverse()) {
        const f = cleanFeature(x)
        if (!f || seen.has(f.id) || (f.locationId && placed.has(f.locationId))) continue
        seen.add(f.id)
        if (f.locationId) placed.add(f.locationId)
        features.push(f)
    }
    return {
        region: r.region,
        ...(typeof r.basemap === "string" && r.basemap in BASEMAPS ? { basemap: r.basemap as Basemap } : {}),
        features: features.reverse().slice(0, MAX_ITEMS),
        areaLayers: (Array.isArray(r.areaLayers) ? r.areaLayers : []).flatMap(x => cleanLayer(x) ?? [])
            .filter((l, i, all) => all.findIndex(y => y.id === l.id) === i).slice(0, MAX_LAYERS),
        territories: record(r.territories, v => typeof v === "string" && v ? v : undefined),
        ...cleanEraTerritories(r.eraTerritories),
        areaNames: record(r.areaNames, v => cleanName(v) || undefined),
        renames: (Array.isArray(r.renames) ? r.renames : []).slice(0, MAX_ITEMS).flatMap(x => {
            const o = x as Record<string, unknown>
            const from = cleanName(o?.from), to = cleanName(o?.to)
            return from && to && isLngLat(o.at) ? [{ from, to, at: roundPt(o.at) }] : []
        }),
    }
}

/** พิกัดอยู่ในกรอบของภูมิภาคไหม — หมุดที่ปักไว้ตอนใช้อีกภูมิภาคจะอยู่นอกกรอบ */
export function inRegion(region: RegionKey, [lng, lat]: LngLat) {
    const [w, s, e, n] = REAL_REGIONS[region].bounds
    return lng >= w && lng <= e && lat >= s && lat <= n
}

/** ชื่อป้ายตามลำดับภาษาของภูมิภาค — ใช้แทน text-field ของชั้นป้ายชื่อใน style ของ Protomaps */
export const labelExpression = (region: RegionKey) =>
    ["coalesce", ...REAL_REGIONS[region].labels.map(k => ["get", k])]

/** ค่าใน eraTerritories ที่แปลว่า "ยุคนี้ไม่มีใครครองเขตนี้" (ทั้งที่ค่าตั้งต้นมีเจ้าของ) */
export const NO_OWNER = "-"

function cleanEraTerritories(raw: unknown): { eraTerritories?: Record<string, Record<string, string>> } {
    const out: Record<string, Record<string, string>> = {}
    for (const [era, v] of Object.entries(record(raw, x => x && typeof x === "object" && !Array.isArray(x) ? x : undefined)).slice(0, MAX_LAYERS)) {
        const m = record(v, y => typeof y === "string" && y && y.length <= 100 ? y : undefined)
        if (Object.keys(m).length) out[era] = m
    }
    return Object.keys(out).length ? { eraTerritories: out } : {}
}

/** เขตที่มีเจ้าของในยุคที่ดูอยู่: ค่าตั้งต้นถูกทับด้วยของยุคนั้น (ไม่เลือกยุค = ค่าตั้งต้น) */
export function effectiveTerritories(d: Pick<RealMapData, "territories" | "eraTerritories">, era: string | null): Record<string, string> {
    const over = era ? d.eraTerritories?.[era] : undefined
    if (!over) return d.territories
    const out = { ...d.territories, ...over }
    for (const [code, v] of Object.entries(out)) if (v === NO_OWNER) delete out[code]
    return out
}

/** ระบายเขต: ไม่เลือกยุค = แก้ค่าตั้งต้น · เลือกยุค = แก้เฉพาะยุคนั้น (ค่าตั้งต้นของยุคอื่นไม่เปลี่ยน) · factionId ว่าง/ซ้ำของเดิม = เอาออก */
export function paintTerritory(d: RealMapData, era: string | null, code: string, factionId: string | null): RealMapData {
    const now = effectiveTerritories(d, era)[code]
    const set = factionId && now !== factionId ? factionId : null
    if (!era) {
        const territories = { ...d.territories }
        if (set) territories[code] = set; else delete territories[code]
        return { ...d, territories }
    }
    const mine = { ...d.eraTerritories?.[era] }
    if (set) mine[code] = set
    else if (d.territories[code]) mine[code] = NO_OWNER // ค่าตั้งต้นมีเจ้าของ → ยุคนี้ระบุว่าไม่มี
    else delete mine[code]
    return { ...d, eraTerritories: { ...d.eraTerritories, [era]: mine } }
}

/** เขตของฝ่าย: factionId → รายการรหัสเขต (สำหรับแสดงในแผง) */
export function territoriesByFaction(t: Record<string, string>) {
    const out: Record<string, string[]> = {}
    for (const [code, faction] of Object.entries(t)) (out[faction] ??= []).push(code)
    return out
}

/** ความสัมพันธ์ระหว่างฝ่าย (faction_relationships.type) → ชื่อและสีบนมุมมองการทูต */
export const RELATION_META: Record<string, { label: string; color: string }> = {
    ally: { label: "พันธมิตร", color: "#10b981" },
    subsidiary: { label: "ขึ้นตรงต่อ", color: "#818cf8" },
    splinter: { label: "แตกออกมา", color: "#a78bfa" },
    neutral: { label: "เป็นกลาง", color: "#94a3b8" },
    rival: { label: "คู่แข่ง", color: "#f59e0b" },
    enemy: { label: "ศัตรู", color: "#dc2626" },
}

/**
 * มุมมองการทูต: ฝ่ายอื่น ๆ สัมพันธ์กับฝ่ายที่เลือกแบบไหน (factionId → ชนิดความสัมพันธ์)
 * อ่านได้ทั้งสองทิศ · ความสัมพันธ์ที่ปิดช่วงไปแล้ว (มี endChapterId) ไม่นับ · ชนิดเดียวกันซ้ำ แถวหลังชนะ
 */
export function relationsOf(focus: string, rels: { source: string; target: string; type: string; ended: boolean }[]) {
    const out: Record<string, string> = {}
    for (const r of rels) {
        if (r.ended || !(r.type in RELATION_META)) continue
        if (r.source === focus && r.target !== focus) out[r.target] = r.type
        else if (r.target === focus && r.source !== focus) out[r.source] = r.type
    }
    return out
}

/** สิ่งที่วาดแสดงในยุคที่เลือกไหม — null = ทุกยุค, ชิ้นที่ไม่ผูกยุคแสดงทุกยุค */
export const inEra = (f: CanvasFeature, era: string | null) => !era || !f.eraId || f.eraId === era

// ---- เวลาในโลก: ยุคจาก /timeline เป็นเจ้าของ — แผนที่แค่ถามว่า "ณ ยุคที่ดูอยู่ สิ่งนี้มีหรือยัง" ----

/** ยุคตามลำดับเรื่อง (ที่เรียงมาจาก eras.orderIndex แล้ว) → id → ลำดับ */
export const eraRank = (eras: { id: string }[]) => new Map(eras.map((e, i) => [e.id, i]))

/**
 * เริ่มมีตั้งแต่ยุคนั้นหรือยัง: ไม่เลือกยุค/ไม่ระบุยุคเริ่ม = มี · ยุคที่ไม่รู้จัก (ถูกลบ) = มี (ไม่ซ่อนของเพราะข้อมูลยุคหาย)
 * ใช้กับสถานที่ (fromEraId) และตำนาน (eraId) — ตำนานของยุคก่อนหน้ายังเป็นประวัติของยุคนี้
 */
export function startedBy(fromEraId: string | null | undefined, era: string | null, rank: Map<string, number>): boolean {
    if (!era || !fromEraId) return true
    const a = rank.get(fromEraId), b = rank.get(era)
    return a === undefined || b === undefined || a <= b
}

/** เกิดในยุคที่ดูอยู่พอดีหรือไม่: ฉากเกิดครั้งเดียวในยุคของมัน (ไม่ระบุยุค = ทุกยุค) */
export const happensIn = (eraId: string | null | undefined, era: string | null) => !era || !eraId || eraId === era
