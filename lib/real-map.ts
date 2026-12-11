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

export type RealMapData = {
    region: RegionKey
    pins: Record<string, LngLat> // locationId → ตำแหน่ง
    territories: Record<string, string> // รหัสเขต (adm1_code) → factionId
    areaNames: Record<string, string> // รหัสเขต → ชื่อในเรื่อง (แทนชื่อจังหวัด/มณฑลจริง)
    renames: Rename[]
}

export const emptyRealMap = (region: RegionKey): RealMapData => ({ region, pins: {}, territories: {}, areaNames: {}, renames: [] })

const MAX_ITEMS = 2000 // ponytail: เพดานกันข้อมูลบวม — นิยายเรื่องเดียวไม่น่าเกิน
const MAX_NAME = 120

const isLngLat = (v: unknown): v is LngLat =>
    Array.isArray(v) && v.length === 2 && v.every(n => typeof n === "number" && Number.isFinite(n))
    && Math.abs(v[0]) <= 180 && Math.abs(v[1]) <= 90

const cleanName = (v: unknown) => typeof v === "string" ? v.trim().slice(0, MAX_NAME) : ""

function record<T>(raw: unknown, keep: (v: unknown) => T | undefined): Record<string, T> {
    const out: Record<string, T> = {}
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out
    for (const [k, v] of Object.entries(raw).slice(0, MAX_ITEMS)) {
        const x = keep(v)
        if (x !== undefined && k.length <= 100) out[k] = x
    }
    return out
}

/** ข้อมูลจาก client/DB → รูปที่ถูกต้องเสมอ (ตัดของเสีย ไม่ throw) — null ถ้าไม่มีภูมิภาคที่รู้จัก */
export function sanitizeRealMap(raw: unknown): RealMapData | null {
    if (!raw || typeof raw !== "object") return null
    const r = raw as Record<string, unknown>
    if (!isRegion(r.region)) return null
    return {
        region: r.region,
        pins: record(r.pins, v => isLngLat(v) ? [v[0], v[1]] as LngLat : undefined),
        territories: record(r.territories, v => typeof v === "string" && v ? v : undefined),
        areaNames: record(r.areaNames, v => cleanName(v) || undefined),
        renames: (Array.isArray(r.renames) ? r.renames : []).slice(0, MAX_ITEMS).flatMap(x => {
            const o = x as Record<string, unknown>
            const from = cleanName(o?.from), to = cleanName(o?.to)
            return from && to && isLngLat(o.at) ? [{ from, to, at: [o.at[0], o.at[1]] as LngLat }] : []
        }),
    }
}

/** ชื่อป้ายตามลำดับภาษาของภูมิภาค — ใช้แทน text-field ของชั้นป้ายชื่อใน style ของ Protomaps */
export const labelExpression = (region: RegionKey) =>
    ["coalesce", ...REAL_REGIONS[region].labels.map(k => ["get", k])]

/** เขตของฝ่าย: factionId → รายการรหัสเขต (สำหรับแสดงในแผง) */
export function territoriesByFaction(t: Record<string, string>) {
    const out: Record<string, string[]> = {}
    for (const [code, faction] of Object.entries(t)) (out[faction] ??= []).push(code)
    return out
}
