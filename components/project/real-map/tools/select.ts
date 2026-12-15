import { MousePointer2 } from "lucide-react"
import type { FeatureKind } from "@/lib/real-map"
import { colorOf } from "../draw"
import { KINDS } from "../kinds"
import type { CanvasTool } from "./types"

// เลือก ลากย้าย แก้จุด — ลบด้วยปุ่ม Delete ของหน้าแผนที่ (ต้องลบใน state ด้วย) จึงปิดปุ่มลัดของ terra-draw
export const selectTool: CanvasTool = {
    key: "select", label: "เลือก", shortcut: "V", icon: MousePointer2,
    hint: "คลิกเพื่อเลือก ลากเพื่อย้าย ลากจุดเพื่อแก้รูปทรง",
    drawMode: "select",
    createMode: td => new td.TerraDrawSelectMode({
        keyEvents: null,
        flags: Object.fromEntries((Object.keys(KINDS) as FeatureKind[]).map(k => [k, {
            feature: { draggable: true, ...(KINDS[k].editPoints ? { coordinates: { draggable: true, midpoints: true, deletable: false } } : {}) },
        }])),
        styles: {
            selectedPointColor: colorOf, selectedPointOutlineColor: "#111827", selectedPointOutlineWidth: 3,
            selectedLineStringColor: colorOf, selectedLineStringWidth: 5,
            selectedPolygonColor: colorOf, selectedPolygonFillOpacity: 0.3, selectedPolygonOutlineColor: "#111827", selectedPolygonOutlineWidth: 2,
        },
    }),
    hintText: () => null,
}
