import { toast } from "sonner"
import type { CanvasGeometry } from "@/lib/real-map"
import { pointStyles } from "../draw"
import type { CanvasTool, ToolContext } from "./types"

// หมุดสถานที่ในเรื่อง (ผูกตาราง locations) — เปิดจากแท็บสถานที่ ไม่อยู่ในแถบเครื่องมือ

function placeAt(ctx: ToolContext, id: string, locationId: string, geometry: CanvasGeometry) {
    // หมุดของสถานที่เดียวกันซ้ำ → sanitize เก็บอันล่าสุด (หมุดเดิมหายเอง)
    ctx.sync(ctx.commit(d => ({ ...d, features: [...d.features, { id, kind: "place", locationId, geometry }] })))
    ctx.setTool("select")
}

/** arg = id สถานที่ที่จะปัก/ย้ายหมุด */
export const pinTool: CanvasTool = {
    key: "pin", label: "ปักหมุด", hint: "คลิกบนแผนที่เพื่อปักหมุด",
    drawMode: "place",
    createMode: td => new td.TerraDrawPointMode({ modeName: "place", styles: pointStyles(7) }),
    onFinish: (ctx, id, geometry) => { if (ctx.arg) placeAt(ctx, id, ctx.arg, geometry) },
    hintText: ctx => `คลิกบนแผนที่เพื่อปักหมุด "${ctx.places.find(p => p.id === ctx.arg)?.name ?? ""}"`,
}

/** arg = ชื่อสถานที่ใหม่ — สร้างแถวใน locations ตรงที่คลิก */
export const newPlaceTool: CanvasTool = {
    key: "new-place", label: "สถานที่ใหม่", hint: "คลิกบนแผนที่เพื่อวาง",
    drawMode: "place", // ใช้โหมดเดียวกับ pinTool
    onFinish: async (ctx, id, geometry) => {
        const name = ctx.arg
        ctx.setTool("select")
        const loc = name ? await ctx.createPlace(name) : null
        if (!loc) { ctx.draw.removeFeatures([id]); return }
        placeAt(ctx, id, loc.id, geometry)
        toast.success(`สร้างสถานที่ "${loc.name}" แล้ว`, { description: "แก้รายละเอียดต่อได้ที่หน้าสถานที่" })
    },
    hintText: ctx => `คลิกบนแผนที่เพื่อวาง "${ctx.arg ?? ""}"`,
}
