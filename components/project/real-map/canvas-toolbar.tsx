"use client"

import { Redo2, Undo2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { TOOLBAR } from "./tools"

type Props = {
    active: string
    disabled: boolean
    canUndo: boolean
    canRedo: boolean
    onPick: (key: string) => void
    onUndo: () => void
    onRedo: () => void
}

const ITEM = "grid size-9 place-items-center rounded-md text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"

// แถบเครื่องมือลอยซ้ายของกระดาน — สร้างจากรายการเครื่องมือ (tools/index.ts) ปุ่มลัดอยู่ใน real-map-view
export function CanvasToolbar({ active, disabled, canUndo, canRedo, onPick, onUndo, onRedo }: Props) {
    return (
        <div role="toolbar" aria-label="เครื่องมือวาด" aria-orientation="vertical"
            className="absolute top-3 left-3 z-10 flex flex-col gap-0.5 rounded-lg border bg-background/95 p-1 shadow-md">
            {TOOLBAR.map(t => {
                const Icon = t.icon!
                return (
                    <button key={t.key} type="button" disabled={disabled} aria-pressed={active === t.key} aria-label={`${t.label} (${t.shortcut})`}
                        title={`${t.label} (${t.shortcut}) — ${t.hint}`} onClick={() => onPick(t.key)}
                        className={cn(ITEM, active === t.key && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground")}>
                        <Icon className="size-4" />
                    </button>
                )
            })}
            <div className="mx-1 my-0.5 border-t" />
            <button type="button" disabled={disabled || !canUndo} onClick={onUndo} aria-label="ย้อนกลับ (Ctrl+Z)" title="ย้อนกลับ (Ctrl+Z)" className={ITEM}>
                <Undo2 className="size-4" />
            </button>
            <button type="button" disabled={disabled || !canRedo} onClick={onRedo} aria-label="ทำซ้ำ (Ctrl+Shift+Z)" title="ทำซ้ำ (Ctrl+Shift+Z)" className={ITEM}>
                <Redo2 className="size-4" />
            </button>
        </div>
    )
}
