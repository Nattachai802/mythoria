import { Paintbrush } from "lucide-react"
import { toast } from "sonner"
import type { CanvasTool, ToolContext } from "./types"

// เครื่องมือที่คลิกเขตการปกครอง (จังหวัด/มณฑล) — terra-draw อยู่โหมด static หน้าแผนที่ส่งคลิกมาให้

const where = (ctx: ToolContext) => ctx.hoverName ? `"${ctx.hoverName}"` : ctx.adminLabel

/** arg = id ฝ่ายที่ระบาย, null = ยางลบ */
export const brushTool: CanvasTool = {
    key: "brush", label: "ระบายเขตของฝ่าย", shortcut: "B", icon: Paintbrush,
    hint: "คลิกจังหวัด/มณฑลเพื่อใส่หรือเอาออกจากฝ่าย",
    onActivate: ctx => {
        ctx.setTab("factions")
        if (!ctx.factions.length) { toast.info("ยังไม่มีฝ่ายในเรื่อง", { description: "สร้างฝ่ายได้ที่หน้าฝ่าย" }); return }
        ctx.setTool("brush", ctx.activeKey === "brush" ? ctx.arg : ctx.factions[0].id)
    },
    onMapMove: (ctx, e) => ctx.hoverArea(e),
    onMapClick: (ctx, e) => {
        const area = ctx.areaAt(e)
        if (!area) return
        const fid = ctx.arg
        ctx.commit(d => {
            const territories = { ...d.territories }
            if (fid && territories[area.code] !== fid) territories[area.code] = fid
            else delete territories[area.code]
            return { ...d, territories }
        })
    },
    hintText: ctx => ctx.arg
        ? `คลิก${where(ctx)}เพื่อใส่/เอาออกจาก "${ctx.factions.find(f => f.id === ctx.arg)?.name ?? ""}"`
        : `คลิก${where(ctx)}เพื่อลบออกจากทุกฝ่าย`,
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
