import { MessageSquareText, PenLine, Pentagon, Route, Swords, Type, type LucideIcon } from "lucide-react"
import type { CanvasFeature, FeatureKind } from "@/lib/real-map"
import { lineStyles, pointStyles, zoneStyles } from "../draw"
import type { CanvasTool, TerraDrawModule, DrawMode } from "./types"

// เครื่องมือวาดรูปทรง: วาดเสร็จ → เก็บเป็นชิ้นชนิด kind แล้วเลือกให้ตั้งชื่อ
// ponytail: ห้าตัวต่างกันแค่ค่าตั้งต้น จึงอยู่ไฟล์เดียวผ่าน shapeTool — เครื่องมือที่มีพฤติกรรมเฉพาะแยกไฟล์ของตัวเอง
function shapeTool(t: {
    key: string; kind: FeatureKind; label: string; hint: string; shortcut: string; icon: LucideIcon
    createMode: (td: TerraDrawModule) => DrawMode
    defaults?: Partial<CanvasFeature>
}): CanvasTool {
    return {
        key: t.key, label: t.label, hint: t.hint, shortcut: t.shortcut, icon: t.icon,
        drawMode: t.key, createMode: t.createMode,
        onFinish: (ctx, id, geometry) => ctx.addAndSelect({ ...t.defaults, id, kind: t.kind, geometry }),
    }
}

export const noteTool = shapeTool({
    key: "note", kind: "note", label: "โน้ต", shortcut: "N", icon: MessageSquareText,
    hint: "ปักหมุดโน้ต เช่น ที่ซ่อน จุดนัดพบ",
    createMode: td => new td.TerraDrawPointMode({ modeName: "note", styles: pointStyles(6) }),
})

export const textTool = shapeTool({
    key: "text", kind: "text", label: "ข้อความ", shortcut: "T", icon: Type,
    hint: "ตัวหนังสือบนแผนที่ เช่น ชื่อภูมิภาคในเรื่อง",
    createMode: td => new td.TerraDrawPointMode({ modeName: "text", styles: pointStyles(4) }),
    defaults: { name: "ข้อความ" }, // ข้อความว่างถูกตัดทิ้งตอนบันทึก
})

export const routeTool = shapeTool({
    key: "route", kind: "route", label: "เส้นทาง", shortcut: "L", icon: Route,
    hint: "คลิกทีละจุด ดับเบิลคลิกเพื่อจบ",
    createMode: td => new td.TerraDrawLineStringMode({ modeName: "route", styles: lineStyles }),
})

// วาดด้วยมือ ได้ชิ้นชนิดเส้นทาง (หลังบันทึก sync กลับเป็นโหมด route จึงแก้จุดได้เหมือนเส้นทาง)
export const penTool = shapeTool({
    key: "pen", kind: "route", label: "ปากกา", shortcut: "D", icon: PenLine,
    hint: "คลิกแล้วลากมือวาดเส้น คลิกอีกครั้งเพื่อจบ",
    createMode: td => new td.TerraDrawFreehandLineStringMode({ modeName: "pen", styles: lineStyles }),
})

export const zoneTool = shapeTool({
    key: "zone", kind: "zone", label: "เขตพิเศษ", shortcut: "P", icon: Pentagon,
    hint: "คลิกทีละมุม คลิกจุดแรกเพื่อปิดรูป",
    createMode: td => new td.TerraDrawPolygonMode({ modeName: "zone", styles: zoneStyles }),
})

// กองทัพ: หมุดของฝ่าย — สีตามฝ่ายที่เลือกในแผงขวา ย้ายตามเรื่องได้ด้วยการลาก
export const armyTool = shapeTool({
    key: "army", kind: "army", label: "กองทัพ", shortcut: "A", icon: Swords,
    hint: "คลิกเพื่อวางกองทัพ แล้วเลือกฝ่ายในแผงขวา",
    createMode: td => new td.TerraDrawPointMode({ modeName: "army", styles: pointStyles(8) }),
})
