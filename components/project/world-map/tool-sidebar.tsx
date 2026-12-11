"use client"

import { forwardRef, useEffect, useState } from "react"
import { Layers, Palette, PanelLeftClose, PanelLeftOpen, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"
import { LAYERS, MODES, STYLE_PRESETS, TOOL_GROUPS, type Fmg, type Tool } from "./fmg"

const COLLAPSED_KEY = "mythoria-fmg-sidebar-collapsed"
// ชั้นข้อมูลที่ไม่ค่อยใช้ ซ่อนจากเมนูลัด (ยังเปิดได้ในเมนูเต็มของ FMG) — การสลับมุมมองยังปิดชั้นเหล่านี้ได้ตาม LAYERS เต็มชุด
const RARE_LAYERS = new Set(["emblems", "grid", "coordinates", "compass"])

type Props = {
    fmg: Fmg | undefined
    modeKey: string | null
    onPickMode: (key: string) => void
    onStyle: (key: string) => void
}

// แถบเครื่องมือของแผนที่โลกแต่ง: มุมมอง · ค้นหาเครื่องมือ (⌘K) · เครื่องมือของ FMG แยกหมวด · ชั้นข้อมูล/สไตล์
export const ToolSidebar = forwardRef<HTMLInputElement, Props>(function ToolSidebar({ fmg, modeKey, onPickMode, onStyle }, searchRef) {
    const [collapsed, setCollapsed] = useState(false)
    const [q, setQ] = useState("")
    // อ่านหลัง mount — อ่านตอน render จะไม่ตรงกับ HTML จากเซิร์ฟเวอร์
    useEffect(() => { setCollapsed(localStorage.getItem(COLLAPSED_KEY) === "1") }, []) // eslint-disable-line react-hooks/set-state-in-effect

    function toggle() {
        const next = !collapsed
        setCollapsed(next)
        localStorage.setItem(COLLAPSED_KEY, next ? "1" : "0")
    }

    const open = (t: Tool) => void fmg?.Controllers[t.controller]?.open()
    const needle = q.trim().toLowerCase()
    const groups = TOOL_GROUPS
        .map(g => ({ ...g, tools: needle ? g.tools.filter(t => `${t.label} ${t.hint}`.toLowerCase().includes(needle)) : g.tools }))
        .filter(g => g.tools.length)

    return (
        <nav aria-label="เครื่องมือแผนที่" className={cn("flex shrink-0 flex-col border-r bg-background transition-[width]", collapsed ? "w-14" : "w-64")}>
            <div className={cn("flex items-center gap-1 border-b p-2", collapsed && "flex-col")}>
                {!collapsed && (
                    <div className="relative flex-1">
                        <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input ref={searchRef} value={q} onChange={e => setQ(e.target.value)} placeholder="หาเครื่องมือ" aria-label="หาเครื่องมือ (⌘K)"
                            className="h-8 pr-9 pl-8" onKeyDown={e => { if (e.key === "Enter" && groups[0]) open(groups[0].tools[0]); if (e.key === "Escape") setQ("") }} />
                        <kbd className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-[10px] text-muted-foreground">⌘K</kbd>
                    </div>
                )}
                <button type="button" onClick={toggle} title={collapsed ? "กางแถบเครื่องมือ" : "พับแถบเครื่องมือ"}
                    className="rounded-sm p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
                    {collapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
                </button>
            </div>

            <div className={cn("border-b p-2", collapsed && "px-1")}>
                {!collapsed && <p className="mb-1.5 px-1 text-[11px] font-medium text-muted-foreground">มุมมอง</p>}
                <div role="radiogroup" aria-label="มุมมอง" className={cn("grid gap-1", collapsed ? "grid-cols-1" : "grid-cols-4")}>
                    {MODES.map(m => (
                        <button key={m.key} type="button" role="radio" aria-checked={m.key === modeKey} disabled={!fmg} title={m.label}
                            onClick={() => onPickMode(m.key)}
                            className={cn("flex flex-col items-center gap-1 rounded-sm py-1.5 text-[11px] text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-40",
                                m.key === modeKey && "bg-muted text-foreground")}>
                            <m.icon className="size-4" />
                            {!collapsed && m.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto p-2">
                {groups.map(g => (
                    <section key={g.key} className="mb-3">
                        {!collapsed ? <h3 className="mb-1 px-2 text-[11px] font-medium text-muted-foreground">{g.label}</h3> : <div className="mx-2 mb-1 border-t" />}
                        <ul>
                            {g.tools.map(t => (
                                <li key={t.controller}>
                                    <button type="button" disabled={!fmg} onClick={() => open(t)} title={collapsed ? `${t.label} — ${t.hint}` : t.hint}
                                        className={cn("flex w-full items-center gap-2.5 rounded-sm px-2 py-1.5 text-left text-sm hover:bg-muted disabled:opacity-40",
                                            collapsed && "justify-center px-0")}>
                                        <t.icon className="size-4 shrink-0 text-muted-foreground" />
                                        {!collapsed && <span className="truncate">{t.label}</span>}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
                {!groups.length && <p className="px-2 text-sm text-muted-foreground">ไม่เจอเครื่องมือ &quot;{q}&quot;</p>}
            </div>

            <div className={cn("grid gap-1 border-t p-2", collapsed ? "grid-cols-1" : "grid-cols-2")}>
                <Popover>
                    <PopoverTrigger asChild>
                        <button type="button" disabled={!fmg} title="ชั้นข้อมูล" className="flex items-center justify-center gap-2 rounded-sm py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-40">
                            <Layers className="size-4" />{!collapsed && "ชั้นข้อมูล"}
                        </button>
                    </PopoverTrigger>
                    <PopoverContent side="right" align="end" className="w-56 p-2">
                        <ul className="max-h-[60vh] overflow-y-auto">
                            {LAYERS.filter(([id]) => !RARE_LAYERS.has(id)).map(([id, label]) => (
                                <li key={id}>
                                    <label className="flex cursor-pointer items-center justify-between rounded-sm px-2 py-1.5 text-sm hover:bg-muted">
                                        {label}
                                        <Switch checked={!!fmg?.Layers.isOn(id)} onCheckedChange={() => fmg?.Layers.toggle(id)} />
                                    </label>
                                </li>
                            ))}
                        </ul>
                    </PopoverContent>
                </Popover>
                <Popover>
                    <PopoverTrigger asChild>
                        <button type="button" disabled={!fmg} title="สไตล์แผนที่" className="flex items-center justify-center gap-2 rounded-sm py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-40">
                            <Palette className="size-4" />{!collapsed && "สไตล์"}
                        </button>
                    </PopoverTrigger>
                    <PopoverContent side="right" align="end" className="w-48 p-1">
                        <ul className="max-h-[60vh] overflow-y-auto">
                            {STYLE_PRESETS.map(([key, label]) => (
                                <li key={key}>
                                    <button type="button" className="w-full rounded-sm px-2 py-1.5 text-left text-sm hover:bg-muted" onClick={() => onStyle(key)}>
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
