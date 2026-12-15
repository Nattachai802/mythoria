// รายการเครื่องมือทั้งหมดของกระดานวาด — เพิ่มเครื่องมือใหม่: เขียนไฟล์ที่ทำตาม CanvasTool (types.ts) แล้วใส่ในรายการนี้
import { brushTool, renameAreaTool } from "./areas"
import { newPlaceTool, pinTool } from "./place"
import { renameLabelTool } from "./rename-label"
import { selectTool } from "./select"
import { armyTool, noteTool, penTool, routeTool, textTool, zoneTool } from "./shapes"
import type { CanvasTool } from "./types"

export const TOOLS: CanvasTool[] = [
    selectTool, noteTool, textTool, routeTool, penTool, zoneTool, armyTool, brushTool, // แถบเครื่องมือ (ตามลำดับนี้)
    pinTool, newPlaceTool, renameAreaTool, renameLabelTool, // เปิดจากแผงขวา
]

export const TOOLBAR = TOOLS.filter(t => t.shortcut && t.icon)
export const toolByKey = (key: string) => TOOLS.find(t => t.key === key) ?? selectTool
export type { CanvasTool, ToolContext } from "./types"
