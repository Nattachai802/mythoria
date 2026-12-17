// สัญญาของเครื่องมือบนกระดานวาด — เครื่องมือทุกตัวทำตามนี้ หน้าแผนที่จึงสลับ/เพิ่มเครื่องมือได้โดยไม่ต้องแก้ตัวหน้า
import type { LucideIcon } from "lucide-react"
import type { Map as MlMap, MapMouseEvent } from "maplibre-gl"
import type { TerraDraw } from "terra-draw"
import type { AreaLayer, CanvasFeature, CanvasGeometry, RealMapData } from "@/lib/real-map"
import type { Draft, Fac, Loc, PanelTab } from "../real-map-panel"

export type TerraDrawModule = typeof import("terra-draw")
export type DrawMode = ConstructorParameters<TerraDrawModule["TerraDraw"]>[0]["modes"][number]

/** เขตการปกครอง (จังหวัด/มณฑล) ใต้จุดที่คลิกหรือชี้ */
export type Area = { code: string; name: string }

/** สิ่งที่หน้าแผนที่เปิดให้เครื่องมือใช้ — สร้างใหม่ทุก render จึงเห็น state ล่าสุดเสมอ */
export interface ToolContext {
    activeKey: string
    arg: string | null | undefined // ค่าที่ส่งมากับเครื่องมือ เช่น id สถานที่ที่จะปักหมุด, id ฝ่ายที่ระบาย
    era: string | null // ยุคที่ดูอยู่ — เครื่องมือระบายเขตแก้เฉพาะยุคนี้เมื่อเลือกยุค
    data: RealMapData
    map: MlMap
    draw: TerraDraw
    places: Loc[]
    factions: Fac[]
    adminLabel: string // "จังหวัด" / "มณฑล"
    /** มุมมองเขต: "factions" = ฝ่าย, "diplomacy" = การทูต (ระบายไม่ได้), อื่น ๆ = id ชั้นระบายที่สร้างเอง */
    areaView: string
    areaLayer: AreaLayer | null // ชั้นที่สร้างเองของมุมมองปัจจุบัน
    setAreaView: (v: string) => void
    hoverName: string | null
    commit: (fn: (d: RealMapData) => RealMapData) => RealMapData | null
    sync: (d?: RealMapData | null) => void
    /** เพิ่มชิ้นที่วาดเสร็จ แล้วเลือกให้ทันที (แผงขวาเปิดช่องชื่อ) */
    addAndSelect: (f: CanvasFeature) => void
    setTool: (key: string, arg?: string | null) => void
    setTab: (t: PanelTab) => void
    setDraft: (d: Draft | null) => void
    areaAt: (e: MapMouseEvent) => Area | null
    hoverArea: (e: MapMouseEvent) => void
    /** สร้างสถานที่ใหม่ในตาราง locations — null ถ้าไม่สำเร็จ (แจ้งผู้ใช้แล้ว) */
    createPlace: (name: string) => Promise<Loc | null>
}

export interface CanvasTool {
    key: string
    label: string
    hint: string
    /** มีปุ่มลัด + ไอคอน = แสดงในแถบเครื่องมือ (ไม่มี = เปิดจากแผงขวาเท่านั้น เช่น ปักหมุด) */
    shortcut?: string
    icon?: LucideIcon
    /** โหมดของ terra-draw ที่ใช้ — ไม่ใส่ = "static" (terra-draw ไม่รับคลิก เครื่องมือจัดการคลิกเอง) */
    drawMode?: string
    /** สร้างโหมดของ terra-draw — ใส่ในเครื่องมือตัวเดียวต่อชื่อโหมด */
    createMode?: (td: TerraDrawModule) => DrawMode
    /** กดปุ่มเครื่องมือ — ไม่ใส่ = เปลี่ยนไปใช้เครื่องมือนี้ทันที */
    onActivate?: (ctx: ToolContext) => void
    /** terra-draw วาดเสร็จหนึ่งชิ้น — ไม่ใส่ = ทิ้งชิ้นนั้น */
    onFinish?: (ctx: ToolContext, id: string, geometry: CanvasGeometry) => void
    onMapClick?: (ctx: ToolContext, e: MapMouseEvent) => void
    onMapMove?: (ctx: ToolContext, e: MapMouseEvent) => void
    /** ข้อความแนะนำด้านบนแผนที่ — ไม่ใส่ = ใช้ hint, คืน null = ไม่แสดง */
    hintText?: (ctx: ToolContext) => string | null
}
