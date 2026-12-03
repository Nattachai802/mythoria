"use client"

import { useEffect, useReducer, useRef, useState } from "react"
import {
    Castle, Church, Dices, Flag, Grid2x2, Layers, Loader2, MapPin, Menu, Mountain, Save, Trees, Type, Users, Waves,
    type LucideIcon,
} from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

// FMG (public/fmg) เปิด API ไว้ที่ window.FMG — โดเมนเดียวกันจึงสั่งจากหน้านี้ได้ตรง ๆ
// ponytail: พิมพ์ type เฉพาะส่วนที่ใช้ ผูกกับ FMG v1.160 — อัปเดต FMG แล้วต้องเช็คชื่อ controller/layer ซ้ำ
type Fmg = {
    pack?: { cells?: unknown }
    options: { app: { mode?: unknown } }
    Controllers: Record<string, { open: () => unknown }>
    Layers: { isOn(id: string): boolean; toggle(id: string): void; subscribe(fn: () => void): () => void }
    Services: { Save: { prepareMapData(): Promise<string> } } // Services เป็น registry โหลดช้า — ทุกเมธอดคืน Promise
    regeneratePrompt(): void
}
const fmgOf = (f: HTMLIFrameElement | null) => (f?.contentWindow as (Window & { FMG?: Fmg }) | null | undefined)?.FMG

const TOOLS: { label: string; icon: LucideIcon; controller: string }[] = [
    { label: "ภูมิประเทศ", icon: Mountain, controller: "HeightmapEditor" },
    { label: "แม่น้ำ", icon: Waves, controller: "RiversOverview" },
    { label: "ชีวนิเวศ", icon: Trees, controller: "BiomesEditor" },
    { label: "รัฐ", icon: Flag, controller: "StatesEditor" },
    { label: "จังหวัด", icon: Grid2x2, controller: "ProvincesEditor" },
    { label: "เมือง", icon: Castle, controller: "BurgsOverview" },
    { label: "วัฒนธรรม", icon: Users, controller: "CulturesEditor" },
    { label: "ศาสนา", icon: Church, controller: "ReligionsEditor" },
    { label: "หมุด", icon: MapPin, controller: "MarkersOverview" },
    { label: "ป้ายชื่อ", icon: Type, controller: "LabelsOverview" },
]

const LAYERS: [id: string, label: string][] = [
    ["states", "รัฐ"], ["provinces", "จังหวัด"], ["borders", "พรมแดน"], ["cultures", "วัฒนธรรม"],
    ["religions", "ศาสนา"], ["biomes", "ชีวนิเวศ"], ["heightmap", "ความสูง"], ["relief", "ภาพนูนภูเขา"],
    ["rivers", "แม่น้ำ"], ["routes", "เส้นทาง"], ["burgIcons", "ไอคอนเมือง"], ["labels", "ป้ายชื่อ"],
    ["markers", "หมุด"], ["emblems", "ตราประจำ"], ["grid", "ตาราง"], ["coordinates", "พิกัด"],
    ["compass", "เข็มทิศ"], ["scaleBar", "มาตราส่วน"],
]

// ซ่อน UI เดิมของ FMG ให้เหลือแต่แผนที่ — เมนูเต็มเปิดคืนได้ด้วยคลาส mythoria-full (ปุ่ม "เมนูเต็ม")
// ผู้ช่วย AI ยิง API ภายนอกด้วย key ผู้ใช้ ไม่ผ่าน AI_FEATURES จึงซ่อนเสมอ
const HIDE_CSS = `
body:not(.mythoria-full) #optionsContainer,
body:not(.mythoria-full) #tooltip { display: none !important; }
#assistantBubble, #notesGenerateWithAi { display: none !important; }
`

function injectOverrides(iframe: HTMLIFrameElement) {
    const doc = iframe.contentDocument
    if (!doc || doc.getElementById("mythoria-overrides")) return
    const style = doc.createElement("style")
    style.id = "mythoria-overrides"
    style.textContent = HIDE_CSS
    doc.head.appendChild(style)
}

export function WorldMapFrame({ novelId, hasMap }: { novelId: string; hasMap: boolean }) {
    const frame = useRef<HTMLIFrameElement>(null)
    const [src, setSrc] = useState<string | null>(null)
    const [ready, setReady] = useState(false)
    const [saving, setSaving] = useState(false)
    const [fullMenu, setFullMenu] = useState(false)
    const [, rerender] = useReducer((n: number) => n + 1, 0)

    // maplink ต้องเป็น URL เต็ม (FMG ตรวจด้วย regex http/https) จึงประกอบฝั่ง client
    useEffect(() => {
        const link = `${window.location.origin}/api/maps/${novelId}`
        setSrc(hasMap ? `/fmg/index.html?maplink=${encodeURIComponent(link)}` : "/fmg/index.html")
    }, [novelId, hasMap])

    // รอ FMG สร้าง/โหลดแผนที่เสร็จ แล้วฟังการเปิดปิดชั้นข้อมูล (รวมที่เปลี่ยนจากเมนูเต็มของ FMG)
    useEffect(() => {
        if (!ready) return
        return fmgOf(frame.current)?.Layers.subscribe(rerender)
    }, [ready])

    function onLoad(iframe: HTMLIFrameElement) {
        injectOverrides(iframe)
        setReady(false)
        const timer = setInterval(() => {
            if (!fmgOf(iframe)?.pack?.cells) return
            clearInterval(timer)
            setReady(true)
        }, 300)
    }

    function toggleFullMenu() {
        const next = !fullMenu
        frame.current?.contentDocument?.body.classList.toggle("mythoria-full", next)
        setFullMenu(next)
    }

    async function save() {
        const fmg = fmgOf(frame.current)
        if (!fmg) return
        if (fmg.options.app.mode) {
            toast.error("ยังบันทึกไม่ได้", { description: "กำลังแก้อะไรอยู่ในแผนที่ ให้กดเสร็จสิ้นก่อน แล้วลองใหม่" })
            return
        }
        setSaving(true)
        try {
            const data = await fmg.Services.Save.prepareMapData()
            const body = await new Response(new Blob([data]).stream().pipeThrough(new CompressionStream("gzip"))).blob()
            const res = await fetch(`/api/maps/${novelId}`, { method: "PUT", body })
            const json = await res.json().catch(() => ({}))
            if (!res.ok) throw new Error(json.error ?? `HTTP ${res.status}`)
            toast.success("บันทึกแผนที่ลงโปรเจกต์แล้ว", { description: `${Math.round(json.size / 1024)} KB` })
        } catch (e) {
            toast.error("บันทึกไม่สำเร็จ", { description: e instanceof Error ? e.message : String(e) })
        } finally {
            setSaving(false)
        }
    }

    const fmg = ready ? fmgOf(frame.current) : undefined

    return (
        <div className="flex min-h-0 flex-1 flex-col">
            <div className="flex items-center gap-2 border-b px-4 py-2">
                <p className="text-xs text-muted-foreground">
                    งานในแผนที่อยู่ในเบราว์เซอร์จนกว่าจะกดบันทึก · แผนที่โดย{" "}
                    <a href="https://github.com/Azgaar/Fantasy-Map-Generator" target="_blank" rel="noreferrer" className="underline">Azgaar&apos;s Fantasy Map Generator</a> (MIT)
                </p>
                <Button size="sm" variant="ghost" className="ml-auto" onClick={() => fmg?.regeneratePrompt()} disabled={!fmg}>
                    <Dices className="h-4 w-4" /> สุ่มโลกใหม่
                </Button>
                <Button size="sm" variant={fullMenu ? "secondary" : "ghost"} onClick={toggleFullMenu} disabled={!fmg} aria-pressed={fullMenu}>
                    <Menu className="h-4 w-4" /> เมนูเต็ม
                </Button>
                <Button size="sm" onClick={save} disabled={saving || !fmg}>
                    {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                    บันทึกลงโปรเจกต์
                </Button>
            </div>
            <div className="flex min-h-0 flex-1">
                <nav aria-label="เครื่องมือแผนที่" className="flex w-[72px] shrink-0 flex-col gap-0.5 overflow-y-auto border-r py-2">
                    <Popover>
                        <PopoverTrigger asChild>
                            <RailButton icon={Layers} label="ชั้นข้อมูล" disabled={!fmg} />
                        </PopoverTrigger>
                        <PopoverContent side="right" align="start" className="w-56 p-2">
                            <ul className="max-h-[60vh] overflow-y-auto">
                                {LAYERS.map(([id, label]) => (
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
                    <div className="mx-3 my-1 border-t" />
                    {TOOLS.map(t => (
                        <RailButton key={t.controller} icon={t.icon} label={t.label} disabled={!fmg}
                            onClick={() => void fmg?.Controllers[t.controller]?.open()} />
                    ))}
                </nav>
                <div className="relative min-w-0 flex-1">
                    {src && <iframe ref={frame} src={src} onLoad={e => onLoad(e.currentTarget)} title="แผนที่โลก" className="absolute inset-0 h-full w-full border-0" />}
                    {!ready && (
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 bg-background/60 text-sm text-muted-foreground">
                            <Loader2 className="h-4 w-4 animate-spin" /> {hasMap ? "กำลังโหลดแผนที่ของโปรเจกต์…" : "กำลังสร้างโลก…"}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

function RailButton({ icon: Icon, label, className, ...props }: React.ComponentProps<"button"> & { icon: LucideIcon; label: string }) {
    return (
        <button type="button" {...props}
            className={cn(
                "mx-1 flex flex-col items-center gap-1 rounded-sm px-1 py-2 text-[11px] leading-tight text-muted-foreground transition-colors",
                "hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-40",
                className,
            )}>
            <Icon className="size-4" />
            {label}
        </button>
    )
}
