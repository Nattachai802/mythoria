import { Paintbrush } from "lucide-react"
import { toast } from "sonner"
import { paintTerritory } from "@/lib/real-map"
import type { CanvasTool, ToolContext } from "./types"

// เครื่องมือที่คลิกเขตการปกครอง (จังหวัด/มณฑล) — terra-draw อยู่โหมด static หน้าแผนที่ส่งคลิกมาให้

const where = (ctx: ToolContext) => ctx.hoverName ? `"${ctx.hoverName}"` : ctx.adminLabel

/** ชื่อของสิ่งที่ระบายอยู่ (ฝ่าย หรือหมวดของชั้นที่สร้างเอง) */
const paintName = (ctx: ToolContext) => ctx.areaLayer
    ? ctx.areaLayer.categories.find(c => c.id === ctx.arg)?.name
    : ctx.factions.find(f => f.id === ctx.arg)?.name

/** ระบายเขตตามมุมมองเขตที่เปิดอยู่ — arg = id ฝ่าย/หมวดที่ระบาย, null = ยางลบ */
export const brushTool: CanvasTool = {
    key: "brush", label: "ระบายเขต", shortcut: "B", icon: Paintbrush,
    hint: "คลิกจังหวัด/มณฑลเพื่อใส่หรือเอาออก",
    onActivate: ctx => {
        ctx.setTab("areas")
        // มุมมองการทูตเป็นผลจากเขตของฝ่าย ระบายตรงไม่ได้ → กลับไปมุมมองฝ่าย
        const layer = ctx.areaView === "diplomacy" ? null : ctx.areaLayer
        if (ctx.areaView === "diplomacy") ctx.setAreaView("factions")
        const options = layer ? layer.categories : ctx.factions
        if (!options.length) {
            toast.info(layer ? `ชั้น "${layer.name}" ยังไม่มีหมวด` : "ยังไม่มีฝ่ายในเรื่อง", { description: layer ? "เพิ่มหมวดในแท็บเขตก่อน" : "สร้างฝ่ายได้ที่หน้าฝ่าย" })
            return
        }
        const keep = ctx.activeKey === "brush" && (ctx.arg === null || options.some(o => o.id === ctx.arg))
        ctx.setTool("brush", keep ? ctx.arg : options[0].id)
    },
    onMapMove: (ctx, e) => ctx.hoverArea(e),
    onMapClick: (ctx, e) => {
        const area = ctx.areaAt(e)
        if (!area || ctx.areaView === "diplomacy") return
        const id = ctx.arg, layerId = ctx.areaLayer?.id
        const toggle = (m: Record<string, string>) => {
            const next = { ...m }
            if (id && next[area.code] !== id) next[area.code] = id
            else delete next[area.code]
            return next
        }
        ctx.commit(d => layerId
            ? { ...d, areaLayers: d.areaLayers.map(l => l.id === layerId ? { ...l, assign: toggle(l.assign) } : l) }
            : paintTerritory(d, ctx.era, area.code, id ?? null))
    },
    hintText: ctx => ctx.arg
        ? `คลิก${where(ctx)}เพื่อใส่/เอาออกจาก "${paintName(ctx) ?? ""}"${ctx.era && !ctx.areaLayer ? " (เฉพาะยุคที่เลือก)" : ""}`
        : `คลิก${where(ctx)}เพื่อลบออก${ctx.areaLayer ? `จากชั้น "${ctx.areaLayer.name}"` : "จากทุกฝ่าย"}`,
}

export const renameAreaTool: CanvasTool = {
    key: "rename-area", label: "ตั้งชื่อเขต", hint: "คลิกเขตที่จะตั้งชื่อใหม่",
    onMapMove: (ctx, e) => ctx.hoverArea(e),
    onMapClick: (ctx, e) => {
        const area = ctx.areaAt(e)
        if (!area) return
        ctx.setDraft({ kind: "area", code: area.code, original: area.name })
        ctx.setTool("select")
    },
    hintText: ctx => `คลิก${where(ctx)}ที่จะตั้งชื่อใหม่`,
}
