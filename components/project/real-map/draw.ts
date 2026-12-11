// ตัวเชื่อม terra-draw (เครื่องมือวาดบน MapLibre) กับข้อมูลกระดานของเรา
// terra-draw ถือรูปทรงไว้แสดง/ลากแก้ — ข้อมูลจริงอยู่ที่ RealMapData.features (React state) แล้วค่อย sync เข้าไป
import type { Map as MlMap } from "maplibre-gl"
import type { GeoJSONStoreFeatures, TerraDraw } from "terra-draw"
import type { CanvasFeature, CanvasGeometry, FeatureKind } from "@/lib/real-map"
import { KINDS } from "./kinds"
import type { CanvasTool, DrawMode } from "./tools/types"

type Props = { kind?: FeatureKind; color?: string }
/** สีของชิ้น: สีที่นักเขียนเลือก หรือสีตั้งต้นของชนิด */
export const colorOf = (f: GeoJSONStoreFeatures) => {
    const p = f.properties as Props
    return (p.color ?? KINDS[p.kind ?? "note"].color) as `#${string}`
}
export const pointStyles = (width: number) => ({ pointColor: colorOf, pointWidth: width, pointOutlineColor: "#ffffff" as const, pointOutlineWidth: 2 })
export const lineStyles = { lineStringColor: colorOf, lineStringWidth: 3 }
export const zoneStyles = { fillColor: colorOf, fillOpacity: 0.18, outlineColor: colorOf, outlineWidth: 2 }

/** สร้าง terra-draw บนแผนที่ด้วยโหมดที่เครื่องมือประกาศไว้ — ชั้นที่วาดอยู่ใต้ชั้นป้ายชื่อของเรา (belowLayer) */
export async function createDraw(map: MlMap, belowLayer: string, tools: CanvasTool[]): Promise<TerraDraw> {
    const [td, { TerraDrawMapLibreGLAdapter }] = await Promise.all([import("terra-draw"), import("terra-draw-maplibre-gl-adapter")])
    const modes: DrawMode[] = tools.flatMap(t => t.createMode ? [t.createMode(td)] : [])
    const draw = new td.TerraDraw({
        adapter: new TerraDrawMapLibreGLAdapter({ map, renderBelowLayerId: belowLayer }),
        // id ของเราเอง (เช่น place-<locationId>) ไม่ใช่ UUID — ยอมรับสตริงที่ไม่ว่าง
        idStrategy: { isValidId: (id): id is string => typeof id === "string" && id.length > 0, getId: () => crypto.randomUUID() },
        modes,
    })
    draw.start()
    return draw
}

/** feature ของเรา → feature ของ terra-draw (properties.mode = ชื่อโหมดที่แก้รูปทรงนี้ได้ = ชนิด) */
export function toDraw(f: CanvasFeature): GeoJSONStoreFeatures {
    return {
        id: f.id,
        type: "Feature",
        geometry: f.geometry as GeoJSONStoreFeatures["geometry"],
        properties: { mode: f.kind, kind: f.kind, ...(f.color ? { color: f.color } : {}) },
    }
}

export const geometryOf = (f: GeoJSONStoreFeatures) => f.geometry as CanvasGeometry
