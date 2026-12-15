import { toast } from "sonner"
import type { LngLat } from "@/lib/real-map"
import type { CanvasTool } from "./types"

// เปลี่ยนชื่อเมือง/สถานที่บนแผนที่ฐาน — คลิกที่ตัวหนังสือของชั้น places_* / pois ของ Protomaps
export const renameLabelTool: CanvasTool = {
    key: "rename-label", label: "เปลี่ยนชื่อบนแผนที่", hint: "คลิกที่ชื่อเมือง/สถานที่บนแผนที่ที่จะเปลี่ยน",
    onMapClick: (ctx, e) => {
        const layers = ctx.map.getStyle().layers.filter(l => l.id.startsWith("places_") || l.id === "pois").map(l => l.id)
        const f = ctx.map.queryRenderedFeatures(e.point, { layers })[0]
        const name = f?.properties?.name as string | undefined
        if (!f || !name) { toast.info("ไม่เจอชื่อตรงนั้น", { description: "คลิกที่ตัวหนังสือชื่อเมือง/สถานที่บนแผนที่" }); return }
        const at: LngLat = f.geometry.type === "Point" ? f.geometry.coordinates as LngLat : [e.lngLat.lng, e.lngLat.lat]
        ctx.setDraft({ kind: "label", from: name, at })
        ctx.setTool("select")
    },
}
