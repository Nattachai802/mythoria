"use client"

import { forwardRef, useEffect, useImperativeHandle, useReducer, useRef, useState } from "react"
import { Layers, Palette, PanelLeftClose, PanelLeftOpen, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"
import { LAYERS, MODES, STYLE_PRESETS, TOOL_GROUPS, type Fmg, type Tool } from "./fmg"

const COLLAPSED_KEY = "mythoria-fmg-sidebar-collapsed"
// ชั้นข้อมูลที่ไม่ค่อยใช้ ซ่อนจากเมนูลัด (ยังเปิดได้ในเมนูเต็มของ FMG) — การสลับมุมมองยังปิดชั้นเหล่านี้ได้ตาม LAYERS เต็มชุด
const RARE_LAYERS = new Set(["emblems", "grid", "coordinates", "compass"])
// ปุ่มดิบ (ไม่ใช่ <Button>) ต้องมีวงโฟกัสเอง ไม่งั้นใช้คีย์บอร์ดแล้วไม่รู้ว่าอยู่ตรงไหน
const ITEM = "rounded-sm outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"

export type ToolSidebarHandle = { focusSearch: () => void }

type Props = {
    fmg: Fmg | undefined
    modeKey: string | null
    onPickMode: (key: string) => void
    onStyle: (key: string) => void
}

// แถบเครื่องมือของแผนที่โลกแต่ง: มุมมอง · ค้นหาเครื่องมือ (⌘K) · เครื่องมือของ FMG แยกหมวด · ชั้นข้อมูล/สไตล์
export const ToolSidebar = forwardRef<ToolSidebarHandle, Props>(function ToolSidebar({ fmg, modeKey, onPickMode, onStyle }, ref) {
    const [collapsed, setCollapsed] = useState(false)
    const [q, setQ] = useState("")
    const [wantFocus, setWantFocus] = useState(false)
    // สถานะชั้นข้อมูลอยู่ใน FMG ไม่ใช่ state ของ React — กดสลับแล้วต้องสั่งวาดใหม่เอง ไม่งั้นสวิตช์ค้างค่าเดิม
    const [, redraw] = useReducer((n: number) => n + 1, 0)
    const input = useRef<HTMLInputElement>(null)
    // อ่านหลัง mount — อ่านตอน render จะไม่ตรงกับ HTML จากเซิร์ฟเวอร์
    useEffect(() => { setCollapsed(localStorage.getItem(COLLAPSED_KEY) === "1") }, []) // eslint-disable-line react-hooks/set-state-in-effect

    function setCollapsedSaved(next: boolean) {
        setCollapsed(next)
        localStorage.setItem(COLLAPSED_KEY, next ? "1" : "0")
    }

    // ⌘K ตอนพับแถบ: กางก่อน แล้วโฟกัสหลังช่องค้นหาถูกวาด
    useImperativeHandle(ref, () => ({
        focusSearch() {
            if (collapsed) { setCollapsedSaved(false); setWantFocus(true) }
            else input.current?.focus()
        },
    }))
    useEffect(() => {
        if (wantFocus && !collapsed) { input.current?.focus(); setWantFocus(false) } // eslint-disable-line react-hooks/set-state-in-effect
    }, [wantFocus, collapsed])

    const open = (t: Tool) => void fmg?.Controllers[t.controller]?.open()
    const needle = q.trim().toLowerCase()
    const groups = TOOL_GROUPS
        .map(g => ({ ...g, tools: needle ? g.tools.filter(t => `${t.label} ${t.hint}`.toLowerCase().includes(needle)) : g.tools }))
        .filter(g => g.tools.length)
    const first = needle ? groups[0]?.tools[0] : undefined

    return (
        <nav aria-label="เครื่องมือแผนที่" className={cn("flex shrink-0 flex-col border-r bg-background transition-[width] motion-reduce:transition-none", collapsed ? "w-14" : "w-64")}>
            <div className={cn("flex items-center gap-1 border-b p-2", collapsed && "flex-col")}>
                {!collapsed && (
                    <div className="relative flex-1">
                        <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input ref={input} value={q} onChange={e => setQ(e.target.value)} placeholder="หาเครื่องมือ" aria-label="หาเครื่องมือ (Ctrl+K)"
                            className="h-8 pr-9 pl-8" onKeyDown={e => { if (e.key === "Enter" && first) open(first); if (e.key === "Escape") setQ("") }} />
                        <kbd className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-xs text-muted-foreground">Ctrl K</kbd>
                    </div>
                )}
                <button type="button" onClick={() => setCollapsedSaved(!collapsed)} aria-expanded={!collapsed}
                    aria-label={collapsed ? "กางแถบเครื่องมือ" : "พับแถบเครื่องมือ"} title={collapsed ? "กางแถบเครื่องมือ" : "พับแถบเครื่องมือ"}
                    className={cn(ITEM, "p-2 text-muted-foreground")}>
                    {collapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
                </button>
            </div>

            <div className={cn("border-b p-2", collapsed && "px-1")}>
                {!collapsed && <p className="mb-1.5 px-1 text-xs font-medium text-muted-foreground">มุมมอง</p>}
                <div role="radiogroup" aria-label="มุมมอง" className={cn("grid gap-1", collapsed ? "grid-cols-1" : "grid-cols-2")}>
                    {MODES.map(m => (
                        <button key={m.key} type="button" role="radio" aria-checked={m.key === modeKey} aria-label={m.label} disabled={!fmg} title={m.label}
                            onClick={() => onPickMode(m.key)}
                            className={cn(ITEM, "flex items-center gap-2 px-2 py-1.5 text-sm text-muted-foreground",
                                collapsed && "justify-center px-0",
                                m.key === modeKey && "bg-muted font-medium text-foreground")}>
                            <m.icon className="size-4 shrink-0" />
                            {!collapsed && <span className="truncate">{m.label}</span>}
                        </button>
                    ))}
                </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto p-2">
                {groups.map(g => (
                    <section key={g.key} aria-label={g.label} className="mb-3">
                        {!collapsed ? <h3 className="mb-1 px-2 text-xs font-medium text-muted-foreground">{g.label}</h3> : <div className="mx-2 mb-1 border-t" />}
                        <ul>
                            {g.tools.map(t => (
                                <li key={t.controller}>
                                    <button type="button" disabled={!fmg} onClick={() => open(t)} aria-label={collapsed ? t.label : undefined}
                                        title={collapsed ? `${t.label} — ${t.hint}` : t.hint}
                                        className={cn(ITEM, "flex w-full items-center gap-2.5 px-2 py-1.5 text-left text-sm",
                                            collapsed && "justify-center px-0", t === first && "bg-muted")}>
                                        <t.icon className={cn("size-4 shrink-0 text-muted-foreground", needle && "self-start mt-0.5")} />
                                        {!collapsed && (
                                            <span className="min-w-0">
                                                <span className="block truncate">{t.label}</span>
                                                {/* ตอนค้นหาแสดงคำอธิบาย — ปกติอยู่ใน tooltip ซึ่งจอสัมผัสไม่เห็น */}
                                                {needle && <span className="block text-xs text-muted-foreground">{t.hint}</span>}
                                            </span>
                                        )}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
                {!groups.length && <p className="px-2 text-sm text-muted-foreground">ไม่เจอเครื่องมือ &quot;{q}&quot;</p>}
                {first && <p className="px-2 text-xs text-muted-foreground">Enter เปิด {first.label}</p>}
            </div>

            <div className={cn("grid gap-1 border-t p-2", collapsed ? "grid-cols-1" : "grid-cols-2")}>
                <Popover>
                    <PopoverTrigger asChild>
                        <button type="button" disabled={!fmg} aria-label="ชั้นข้อมูล" title="ชั้นข้อมูล" className={cn(ITEM, "flex items-center justify-center gap-2 py-1.5 text-sm text-muted-foreground")}>
                            <Layers className="size-4" />{!collapsed && "ชั้นข้อมูล"}
                        </button>
                    </PopoverTrigger>
                    <PopoverContent side="right" align="end" className="w-56 p-2">
                        <ul className="max-h-[60vh] overflow-y-auto">
                            {LAYERS.filter(([id]) => !RARE_LAYERS.has(id)).map(([id, label]) => (
                                <li key={id}>
                                    <label className="flex cursor-pointer items-center justify-between rounded-sm px-2 py-1.5 text-sm hover:bg-muted">
                                        {label}
                                        <Switch checked={!!fmg?.Layers.isOn(id)} onCheckedChange={() => { fmg?.Layers.toggle(id); redraw() }} />
                                    </label>
                                </li>
                            ))}
                        </ul>
                    </PopoverContent>
                </Popover>
                <Popover>
                    <PopoverTrigger asChild>
                        <button type="button" disabled={!fmg} aria-label="สไตล์แผนที่" title="สไตล์แผนที่" className={cn(ITEM, "flex items-center justify-center gap-2 py-1.5 text-sm text-muted-foreground")}>
                            <Palette className="size-4" />{!collapsed && "สไตล์"}
                        </button>
                    </PopoverTrigger>
                    <PopoverContent side="right" align="end" className="w-48 p-1">
                        <ul className="max-h-[60vh] overflow-y-auto">
                            {STYLE_PRESETS.map(([key, label]) => (
                                <li key={key}>
                                    <button type="button" className={cn(ITEM, "w-full px-2 py-1.5 text-left text-sm")} onClick={() => onStyle(key)}>
                                        {label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </PopoverContent>
                </Popover>
            </div>
        </nav>
    )
})
