// การผูก "สถานที่ ↔ เมือง" และ "ฝ่าย ↔ รัฐ" บนแผนที่ Azgaar — เก็บใน world_maps.links
// pure (ห้าม import) ให้ lib/map-links.check.ts รันด้วย node ได้ตรง ๆ
//
// id เมือง/รัฐของ FMG คงที่ตราบที่ไม่สุ่มโลกใหม่ จึงจำชื่อและพิกัดไว้ด้วย เพื่อรู้ว่าลิงก์ยังชี้ตัวเดิมไหม:
// id เดิม + (ชื่อเดิม หรือ ตำแหน่งเกือบเดิม) = ตัวเดิม (เปลี่ยนชื่อในแผนที่ก็ยังตาม) · นอกนั้น = หลุด ให้ผู้ใช้เลือกใหม่

export type BurgLink = { burg: number; name: string; x: number; y: number }
export type StateLink = { state: number; name: string; x: number; y: number }
export type MapLinks = { locations: Record<string, BurgLink>; factions: Record<string, StateLink> }

export type MapPoint = { i: number; name?: string; removed?: boolean; x: number; y: number }
export type LinkStatus<L> = { status: "ok"; link: L } | { status: "stale"; link: L } | { status: "none" }

export const EMPTY_LINKS: MapLinks = { locations: {}, factions: {} }

// ระยะที่ถือว่า "ที่เดิม" (หน่วยพิกเซลของแผนที่ FMG ซึ่งกว้างราว 1,000–2,000) — สุ่มโลกใหม่แล้วไม่น่าตกตรงเดิม
const SAME_PLACE = 6

export function resolveLink<L extends { name: string; x: number; y: number }>(link: L | undefined, point: MapPoint | undefined): LinkStatus<L> {
    if (!link) return { status: "none" }
    if (!point || point.removed || !point.name) return { status: "stale", link }
    const same = point.name === link.name || Math.hypot(point.x - link.x, point.y - link.y) <= SAME_PLACE
    if (!same) return { status: "stale", link }
    return { status: "ok", link: { ...link, name: point.name, x: point.x, y: point.y } }
}

// อัปเดตชื่อ/พิกัดของลิงก์ที่ยังชี้ตัวเดิมให้ตรงแผนที่ปัจจุบัน (ตอนบันทึก) — ลิงก์ที่หลุดเก็บไว้ตามเดิมให้ผู้ใช้ตัดสิน
export function refreshLinks(links: MapLinks, burgs: MapPoint[], states: MapPoint[]): MapLinks {
    const out: MapLinks = { locations: {}, factions: {} }
    for (const [id, l] of Object.entries(links.locations)) {
        const r = resolveLink(l, burgs.find(b => b.i === l.burg))
        out.locations[id] = r.status === "ok" ? { ...r.link } : l
    }
    for (const [id, l] of Object.entries(links.factions)) {
        const r = resolveLink(l, states.find(s => s.i === l.state))
        out.factions[id] = r.status === "ok" ? { ...r.link } : l
    }
    return out
}

// ตรวจของที่อ่านจาก DB/ส่งมาจาก client — ทิ้งรายการที่รูปร่างผิด ไม่ throw
export function sanitizeLinks(raw: unknown): MapLinks {
    const out: MapLinks = { locations: {}, factions: {} }
    if (!raw || typeof raw !== "object") return out
    const r = raw as Record<string, unknown>
    const num = (v: unknown) => typeof v === "number" && Number.isFinite(v)
    for (const [id, v] of Object.entries((r.locations as Record<string, unknown>) ?? {})) {
        const l = v as BurgLink
        if (l && num(l.burg) && typeof l.name === "string" && num(l.x) && num(l.y)) out.locations[id] = { burg: l.burg, name: l.name.slice(0, 200), x: l.x, y: l.y }
    }
    for (const [id, v] of Object.entries((r.factions as Record<string, unknown>) ?? {})) {
        const l = v as StateLink
        if (l && num(l.state) && typeof l.name === "string" && num(l.x) && num(l.y)) out.factions[id] = { state: l.state, name: l.name.slice(0, 200), x: l.x, y: l.y }
    }
    return out
}
