"use client"

import { useEffect, useReducer, useRef, useState } from "react"
import { Dices, Download, Layers, Link2, Loader2, Map as MapIcon, Menu, Palette, Save, Search, type LucideIcon } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"
import { refreshLinks, resolveLink, type MapLinks } from "@/lib/map-links"
import { saveMapLinks } from "@/server/world-maps"
import { LAYERS, MODES, STYLE_PRESETS, applyModeLayers, fmgOf, injectOverrides, listPlaces, primeFmgOptions, readMapEntities, registerRealHeightmaps, type Place } from "./fmg"
import { StoryLinksPanel, type StoryFaction, type StoryLocation } from "./story-links-panel"

const MAX_DB_BYTES = 4 * 1024 * 1024 // ตรงกับ MAX_DB_MAP_BYTES ใน lib/r2.ts (เก็บใน DB เมื่อไม่มี R2)
const MAX_R2_BYTES = 30 * 1024 * 1024 // ตรงกับ MAX_R2_MAP_BYTES ใน lib/r2.ts
const READY_TIMEOUT_MS = 60_000
const LEAVE_MESSAGE = "แผนที่ยังไม่ได้บันทึก ออกจากหน้านี้แล้วงานที่แก้จะหาย ต้องการออกหรือไม่?"
const mb = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(1)} MB`
const clock = (d: Date) => d.toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" })

type Props = {
    novelId: string
    hasMap: boolean
    initialLinks: MapLinks
    locations: StoryLocation[]
    factions: StoryFaction[]
    focus: string | null // "location:<id>" | "faction:<id>" จาก ?focus=
}

export function WorldMapFrame({ novelId, hasMap, initialLinks, locations, factions, focus }: Props) {
    const frame = useRef<HTMLIFrameElement>(null)
    const readyTimer = useRef<ReturnType<typeof setInterval>>(undefined)
    const dirtyRef = useRef(false) // อ่านใน listener ที่ผูกครั้งเดียว — state ไว้แสดงผลเท่านั้น
    const saveRef = useRef<() => void>(() => {})
    const [src, setSrc] = useState<string | null>(null)
    const [attempt, setAttempt] = useState(0)
    const [loadError, setLoadError] = useState<string | null>(null)
    const [ready, setReady] = useState(false)
    const [saving, setSaving] = useState(false)
    const [dirty, setDirty] = useState(false)
    const [savedAt, setSavedAt] = useState<Date | null>(null)
    const [fullMenu, setFullMenu] = useState(false)
    const [modeKey, setModeKey] = useState<string | null>(null) // null = ยังไม่เลือกโหมด แสดงเครื่องมือทุกตัว ไม่แตะชั้นข้อมูลที่ FMG ตั้งไว้
    const [places, setPlaces] = useState<Place[]>([])
    const [query, setQuery] = useState("")
    const [welcome, setWelcome] = useState(false)
    const [links, setLinks] = useState(initialLinks)
    const [storyLocations, setStoryLocations] = useState(locations)
    const [storyFactions, setStoryFactions] = useState(factions)
    const [linksOpen, setLinksOpen] = useState(!!focus)
    const [, rerender] = useReducer((n: number) => n + 1, 0)

    function markDirty(next: boolean) {
        dirtyRef.current = next
        setDirty(next)
    }

    // โหลดไฟล์แผนที่เองก่อน ไม่ให้ FMG โหลดจาก API ตรง ๆ — ถ้า FMG โหลดพังมันจะสุ่มโลกใหม่แทน
    // แล้วปุ่มบันทึกจะเขียนโลกสุ่มทับแผนที่จริงใน DB (load-*.js: loadMapFromURL → regenerate)
    // ponytail: ส่งเป็น blob: URL ได้เพราะ regex ตรวจลิงก์ของ FMG v1.160 ไม่ยึดต้นสตริง ("blob:http://…" ผ่าน)
    // และ iframe โดเมนเดียวกันอ่าน blob ของหน้านี้ได้ — อัปเดต FMG แล้วต้องเช็คว่ายังโหลดแผนที่ที่บันทึกไว้ได้
    useEffect(() => {
        primeFmgOptions()
        if (!hasMap) { setSrc("/fmg/index.html"); return }
        let cancelled = false
        let blobUrl: string | undefined
        fetch(`/api/maps/${novelId}`, { cache: "no-store" })
            .then(res => {
                if (!res.ok) throw new Error(res.status === 404 ? "ไม่พบไฟล์แผนที่ของโปรเจกต์นี้" : `เซิร์ฟเวอร์ตอบ ${res.status}`)
                return res.blob()
            })
            .then(blob => {
                if (cancelled) return
                blobUrl = URL.createObjectURL(blob)
                setSrc(`/fmg/index.html?maplink=${encodeURIComponent(blobUrl)}`)
            })
            .catch(e => { if (!cancelled) setLoadError(e instanceof Error ? e.message : String(e)) })
        return () => {
            cancelled = true
            if (blobUrl) URL.revokeObjectURL(blobUrl)
        }
    }, [novelId, hasMap, attempt])

    // แผนที่พร้อม: ฟังชั้นข้อมูล (รวมที่เปลี่ยนจากเมนูเต็ม) · ถือว่าแก้เมื่อคลิก/พิมพ์ใน FMG · Cmd/Ctrl+S ใน iframe
    // ponytail: นับทุกคลิก/พิมพ์ว่าแก้ — FMG ไม่มีสถานะ "มีการแก้" ให้อ่าน จึงเตือนเกินดีกว่างานหาย
    useEffect(() => {
        const iframe = frame.current
        const fmg = ready ? fmgOf(iframe) : undefined
        const doc = iframe?.contentDocument
        if (!fmg || !doc) return
        const unsubscribe = fmg.Layers.subscribe(rerender)
        const mark = () => { if (!dirtyRef.current) markDirty(true) }
        const events = ["click", "keydown", "change"] as const
        events.forEach(ev => doc.addEventListener(ev, mark, true))
        doc.addEventListener("keydown", onSaveKey, true)
        return () => {
            unsubscribe()
            events.forEach(ev => doc.removeEventListener(ev, mark, true))
            doc.removeEventListener("keydown", onSaveKey, true)
        }
    }, [ready])

    // โปรเจกต์ที่ยังไม่มีแผนที่: เปิดตัวช่วยเริ่มสร้างโลกหนึ่งครั้งหลังโลกแรกพร้อม
    useEffect(() => {
        if (ready && !hasMap && !savedAt) setWelcome(true)
        // eslint-disable-next-line react-hooks/exhaustive-deps -- เปิดครั้งแรกที่พร้อมเท่านั้น
    }, [ready])

    // ?focus=location:<id> / faction:<id> — ซูมไปที่เมือง/รัฐที่ผูกไว้ ถ้ายังไม่ผูกหรือหลุดก็บอกและเปิดแผงให้ผูก
    useEffect(() => {
        const f = ready ? fmgOf(frame.current) : undefined
        if (!f || !focus) return
        const [kind, id] = focus.split(":")
        const { burgs, states } = readMapEntities(f)
        const r = kind === "faction"
            ? resolveLink(links.factions[id], states.find(s => s.i === links.factions[id]?.state))
            : resolveLink(links.locations[id], burgs.find(b => b.i === links.locations[id]?.burg))
        if (r.status === "ok") f.zoomTo(r.link.x, r.link.y, kind === "faction" ? 3 : 8, 1200)
        else toast.info(kind === "faction" ? "ฝ่ายนี้ยังไม่ได้ผูกกับรัฐบนแผนที่" : "สถานที่นี้ยังไม่ได้ปักบนแผนที่", { description: "เลือกได้ในแผง \"เชื่อมกับเรื่อง\" ด้านขวา" })
        // eslint-disable-next-line react-hooks/exhaustive-deps -- ทำครั้งเดียวตอนแผนที่พร้อม
    }, [ready])

    // ตามโหมดมืด/สว่างของแอป: ฉีดธีมใหม่เมื่อคลาสบน <html> ของแอปเปลี่ยน
    useEffect(() => {
        const obs = new MutationObserver(() => { if (frame.current) injectOverrides(frame.current) })
        obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style", "data-theme"] })
        return () => obs.disconnect()
    }, [])

    // เตือนก่อนออกจากหน้าเมื่อยังไม่บันทึก: ปิดแท็บ/รีโหลด (beforeunload) และคลิกลิงก์ในแอป
    // (App Router ไม่ยิง beforeunload ตอนเปลี่ยนหน้าภายใน จึงดักคลิก <a> แบบ capture ก่อน <Link> ทำงาน)
    // ponytail: ปุ่มย้อนกลับของเบราว์เซอร์ระหว่างหน้าในแอปยังดักไม่ได้ — App Router ไม่มี API ให้
    useEffect(() => {
        const onBeforeUnload = (e: BeforeUnloadEvent) => {
            if (!dirtyRef.current) return
            e.preventDefault()
            e.returnValue = ""
        }
        const onClick = (e: MouseEvent) => {
            if (!dirtyRef.current || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
            const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null
            if (!a || a.target === "_blank" || a.hasAttribute("download")) return
            if (window.confirm(LEAVE_MESSAGE)) { dirtyRef.current = false; return }
            e.preventDefault()
            e.stopPropagation()
        }
        window.addEventListener("beforeunload", onBeforeUnload)
        document.addEventListener("click", onClick, true)
        window.addEventListener("keydown", onSaveKey)
        return () => {
            window.removeEventListener("beforeunload", onBeforeUnload)
            document.removeEventListener("click", onClick, true)
            window.removeEventListener("keydown", onSaveKey)
        }
    }, [])

    useEffect(() => () => clearInterval(readyTimer.current), [])

    function onSaveKey(e: KeyboardEvent) {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
            e.preventDefault()
            e.stopPropagation() // กันปุ่มลัดบันทึกลงเบราว์เซอร์ของ FMG เอง
            saveRef.current()
        }
    }

    function onLoad(iframe: HTMLIFrameElement) {
        injectOverrides(iframe)
        setReady(false)
        clearInterval(readyTimer.current)
        const started = Date.now()
        readyTimer.current = setInterval(() => {
            if (fmgOf(iframe)?.pack?.cells) {
                clearInterval(readyTimer.current)
                registerRealHeightmaps(iframe)
                setReady(true)
            } else if (Date.now() - started > READY_TIMEOUT_MS) {
                clearInterval(readyTimer.current)
                setLoadError("แผนที่โหลดไม่เสร็จภายใน 60 วินาที ไฟล์อาจเสียหรือเครือข่ายช้า")
            }
        }, 300)
    }

    function retry() {
        setLoadError(null)
        setReady(false)
        setSrc(null)
        setAttempt(n => n + 1)
    }

    function toggleFullMenu() {
        const next = !fullMenu
        frame.current?.contentDocument?.body.classList.toggle("mythoria-full", next)
        setFullMenu(next)
    }

    function pickMode(key: string) {
        const mode = MODES.find(m => m.key === key)
        const f = fmgOf(frame.current)
        if (!mode || !f) return
        setModeKey(key)
        applyModeLayers(f, mode)
    }

    function goTo(label: string) {
        setQuery(label)
        const place = places.find(p => p.label === label)
        if (place) fmgOf(frame.current)?.zoomTo(place.x, place.y, place.zoom, 1200)
    }

    async function exportAs(kind: "png" | "svg" | "jpeg") {
        const f = fmgOf(frame.current)
        if (!f) return
        try {
            const ex = f.Services.ExportMap
            await (kind === "png" ? ex.exportToPng() : kind === "svg" ? ex.exportToSvg() : ex.exportToJpeg())
        } catch (e) {
            toast.error("ส่งออกไม่สำเร็จ", { description: e instanceof Error ? e.message : String(e) })
        }
    }

    async function save() {
        const f = fmgOf(frame.current)
        if (!f || saving) return
        if (f.options.app.mode) {
            toast.error("ยังบันทึกไม่ได้", { description: "กำลังแก้อะไรอยู่ในแผนที่ ให้กดเสร็จสิ้นก่อน แล้วลองใหม่" })
            return
        }
        setSaving(true)
        try {
            const data = await f.Services.Save.prepareMapData()
            const body = await new Response(new Blob([data]).stream().pipeThrough(new CompressionStream("gzip"))).blob()
            const tooBig = (cap: number) => new Error(`แผนที่ใหญ่ ${mb(body.size)} เกินเพดาน ${mb(cap)} ลองลดขนาดโลกหรือจำนวนจุด`)
            const fail = async (res: Response, cap: number) => {
                const json = await res.json().catch(() => ({}))
                return res.status === 413 ? tooBig(cap)
                    : res.status === 401 || res.status === 403 ? new Error("ไม่มีสิทธิ์บันทึกโปรเจกต์นี้ ลองเข้าสู่ระบบใหม่")
                        : new Error(`เซิร์ฟเวอร์ตอบ ${res.status}${json.error ? ` (${json.error})` : ""}`)
            }
            if (body.size > MAX_R2_BYTES) throw tooBig(MAX_R2_BYTES)
            // R2: ขอ URL → ส่งไฟล์ขึ้น R2 ตรง → ยืนยัน · ยังไม่ตั้ง R2 (501) → PUT ลง DB แบบเดิม
            let res = await fetch(`/api/maps/${novelId}/upload`, { method: "POST", body: JSON.stringify({ size: body.size }) })
            if (res.status === 501) {
                if (body.size > MAX_DB_BYTES) throw tooBig(MAX_DB_BYTES)
                res = await fetch(`/api/maps/${novelId}`, { method: "PUT", body })
                if (!res.ok) throw await fail(res, MAX_DB_BYTES)
            } else {
                if (!res.ok) throw await fail(res, MAX_R2_BYTES)
                const { key, url } = await res.json() as { key: string; url: string }
                const up = await fetch(url, { method: "PUT", body }).catch(() => null)
                if (!up?.ok) throw new Error(up ? `ส่งไฟล์ขึ้นที่เก็บไม่สำเร็จ (${up.status})` : "ส่งไฟล์ขึ้นที่เก็บไม่สำเร็จ ตรวจเน็ตแล้วลองใหม่")
                res = await fetch(`/api/maps/${novelId}`, { method: "POST", body: JSON.stringify({ key }) })
                if (!res.ok) throw await fail(res, MAX_R2_BYTES)
            }
            const json = await res.json() as { size: number }
            markDirty(false)
            setSavedAt(new Date())
            toast.success("บันทึกแผนที่ลงโปรเจกต์แล้ว", { description: mb(json.size) })
            // ลิงก์อ้าง id เมือง/รัฐของแผนที่รอบนี้ จึงบันทึกต่อจากไฟล์แผนที่ (อัปเดตชื่อ/พิกัดของตัวที่ยังชี้ตัวเดิมก่อน)
            const { burgs, states } = readMapEntities(f)
            const fresh = refreshLinks(links, burgs, states)
            const linkRes = await saveMapLinks(novelId, fresh)
            if (linkRes.success) setLinks(fresh)
            else toast.error("บันทึกการผูกสถานที่/ฝ่ายไม่สำเร็จ", { description: linkRes.error })
        } catch (e) {
            toast.error("บันทึกไม่สำเร็จ", { description: e instanceof Error ? e.message : String(e) })
        } finally {
            setSaving(false)
        }
    }
    saveRef.current = () => void save()

    const fmg = ready ? fmgOf(frame.current) : undefined
    const mode = MODES.find(m => m.key === modeKey)
    const tools = mode ? mode.tools : MODES.flatMap(m => m.tools)
    const status = dirty ? "ยังไม่ได้บันทึก" : savedAt ? `บันทึกแล้ว ${clock(savedAt)}` : hasMap ? "ตรงกับที่บันทึกไว้" : "ยังไม่เคยบันทึก"

    return (
        <div className="flex min-h-0 flex-1 flex-col">
            <div className="flex flex-wrap items-center gap-2 border-b px-4 py-2">
                <div className="relative w-56">
                    <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input list="world-map-places" placeholder="ค้นหาเมือง รัฐ จังหวัด" aria-label="ค้นหาสถานที่บนแผนที่"
                        className="h-8 pl-8" disabled={!fmg} value={query}
                        onFocus={() => fmg && setPlaces(listPlaces(fmg))}
                        onChange={e => goTo(e.target.value)} />
                    <datalist id="world-map-places">
                        {places.map(p => <option key={p.label} value={p.label} />)}
                    </datalist>
                </div>
                <span role="status" className={cn("flex items-center gap-1.5 text-xs", dirty ? "text-amber-600 dark:text-amber-400" : "text-muted-foreground")}>
                    <span aria-hidden className={cn("size-1.5 rounded-full", dirty ? "bg-amber-500" : "bg-muted-foreground/40")} />
                    {status}
                </span>
                <div className="ml-auto flex items-center gap-1">
                    <Button size="sm" variant="ghost" onClick={() => fmg?.regeneratePrompt()} disabled={!fmg}>
                        <Dices className="h-4 w-4" /> สุ่มโลกใหม่
                    </Button>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button size="sm" variant="ghost" disabled={!fmg}><Download className="h-4 w-4" /> ส่งออกภาพ</Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onSelect={() => void exportAs("png")}>PNG (รูปภาพ)</DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => void exportAs("jpeg")}>JPEG (ไฟล์เล็ก)</DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => void exportAs("svg")}>SVG (ขยายได้ไม่แตก)</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <Button size="sm" variant={linksOpen ? "secondary" : "ghost"} onClick={() => setLinksOpen(o => !o)} aria-pressed={linksOpen}>
                        <Link2 className="h-4 w-4" /> เชื่อมกับเรื่อง
                    </Button>
                    <Button size="sm" variant={fullMenu ? "secondary" : "ghost"} onClick={toggleFullMenu} disabled={!fmg} aria-pressed={fullMenu}>
                        <Menu className="h-4 w-4" /> เมนูเต็ม
                    </Button>
                    <Button size="sm" onClick={save} disabled={saving || !fmg} title="บันทึก (⌘S / Ctrl+S)">
                        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                        บันทึกลงโปรเจกต์
                    </Button>
                </div>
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
                    <RailButton icon={MapIcon} label="แบบโลก" disabled={!fmg} onClick={() => void fmg?.Controllers.HeightmapSelection?.open()} />
                    <Popover>
                        <PopoverTrigger asChild>
                            <RailButton icon={Palette} label="สไตล์" disabled={!fmg} />
                        </PopoverTrigger>
                        <PopoverContent side="right" align="start" className="w-48 p-1">
                            <ul className="max-h-[60vh] overflow-y-auto">
                                {STYLE_PRESETS.map(([key, label]) => (
                                    <li key={key}>
                                        <button type="button" className="w-full rounded-sm px-2 py-1.5 text-left text-sm hover:bg-muted"
                                            onClick={() => { markDirty(true); void fmg?.Controllers.StylePresetsEditor?.requestChange(key) }}>
                                            {label}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </PopoverContent>
                    </Popover>
                    <div className="mx-3 my-1 border-t" />
                    <div role="radiogroup" aria-label="โหมดแผนที่" className="flex flex-col gap-0.5">
                        {MODES.map(m => (
                            <RailButton key={m.key} icon={m.icon} label={m.label} disabled={!fmg} role="radio" aria-checked={m.key === modeKey}
                                className={cn(m.key === modeKey && "bg-muted text-foreground")} onClick={() => pickMode(m.key)} />
                        ))}
                    </div>
                    <div className="mx-3 my-1 border-t" />
                    {tools.map(t => (
                        <RailButton key={t.controller} icon={t.icon} label={t.label} disabled={!fmg}
                            onClick={() => void fmg?.Controllers[t.controller]?.open()} />
                    ))}
                </nav>
                <div className="relative min-w-0 flex-1">
                    {src && !loadError && <iframe key={attempt} ref={frame} src={src} onLoad={e => onLoad(e.currentTarget)} title="แผนที่โลก" className="absolute inset-0 h-full w-full border-0" />}
                    {loadError ? (
                        <div role="alert" className="absolute inset-0 flex items-center justify-center bg-background p-6">
                            <div className="max-w-sm space-y-3 text-center">
                                <p className="font-medium">โหลดแผนที่ไม่ได้</p>
                                <p className="text-sm text-muted-foreground">{loadError}</p>
                                <p className="text-xs text-muted-foreground">แผนที่ที่บันทึกไว้ยังอยู่ครบ ระบบไม่เปิดแผนที่ใหม่มาแทนเพื่อกันการบันทึกทับ</p>
                                <Button size="sm" onClick={retry}>ลองใหม่</Button>
                            </div>
                        </div>
                    ) : !ready && (
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 bg-background/60 text-sm text-muted-foreground">
                            <Loader2 className="h-4 w-4 animate-spin" /> {hasMap ? "กำลังโหลดแผนที่ของโปรเจกต์…" : "กำลังสร้างโลก…"}
                        </div>
                    )}
                </div>
                {linksOpen && (
                    <StoryLinksPanel novelId={novelId} fmg={fmg} links={links}
                        onLinksChange={next => { setLinks(next); markDirty(true) }}
                        locations={storyLocations} factions={storyFactions}
                        onLocationCreated={l => setStoryLocations(xs => [...xs, l])}
                        onFactionCreated={x => setStoryFactions(xs => [...xs, x])}
                        onGo={(x, y, z) => fmg?.zoomTo(x, y, z, 1200)}
                        onClose={() => setLinksOpen(false)} />
                )}
            </div>
            <p className="border-t px-4 py-1 text-[11px] text-muted-foreground">
                งานในแผนที่อยู่ในเบราว์เซอร์จนกว่าจะกดบันทึก · แผนที่โดย{" "}
                <a href="https://github.com/Azgaar/Fantasy-Map-Generator" target="_blank" rel="noreferrer" className="underline">Azgaar&apos;s Fantasy Map Generator</a> (MIT)
                {" "}· ภูมิศาสตร์จริงชุดเอเชียจาก{" "}
                <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noreferrer" className="underline">AWS Terrain Tiles</a> (SRTM, GMTED2010, ETOPO1 และอื่น ๆ)
            </p>

            <Dialog open={welcome} onOpenChange={setWelcome}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>เริ่มสร้างโลกของเรื่องนี้</DialogTitle>
                        <DialogDescription>
                            ระบบสุ่มโลกตั้งต้นให้แล้ว จะใช้โลกนี้เลย สุ่มใหม่ หรือเลือกแบบโลกเองก็ได้ ทั้งแบบแฟนตาซี (ทวีป หมู่เกาะ มหาทวีป ฯลฯ)
                            และ<b>ภูมิศาสตร์จริง</b> เช่น ไทยและเพื่อนบ้าน อินโดจีน ญี่ปุ่น จีน ยุโรป ที่ได้รูปร่างแผ่นดินจริง แล้วระบบวางรัฐ เมือง และชื่อแบบแฟนตาซีทับให้
                            · กดบันทึกเมื่อพอใจ แผนที่จึงจะเก็บลงโปรเจกต์
                        </DialogDescription>
                    </DialogHeader>
                    <details className="text-sm text-muted-foreground">
                        <summary className="cursor-pointer text-foreground">อยากได้ประเทศ/ภูมิภาคที่ไม่มีในรายการ</summary>
                        <ol className="mt-2 list-decimal space-y-1 pl-5">
                            <li>เปิด <a href="https://tangrams.github.io/heightmapper" target="_blank" rel="noreferrer" className="underline">Tangrams Heightmapper</a></li>
                            <li>ปิด auto-exposure ตั้ง max elevation = 2000 และ min elevation = -500</li>
                            <li>เลื่อนไปที่พื้นที่ที่ต้องการ ให้กรอบเป็นแนวนอน (กว้างกว่าสูงราว 1.8 เท่า) แล้วกด Render และบันทึกภาพ</li>
                            <li>ที่นี่กด &quot;เลือกแบบโลก&quot; &gt; Import Heightmap เลือกภาพนั้น แล้วกดปุ่มกำหนดสีอัตโนมัติตามความสว่าง (Auto-assign colors based on luminosity) ก่อนยืนยัน</li>
                        </ol>
                    </details>
                    <p className="rounded-md border bg-muted/40 p-3 text-sm">
                        เรื่องเกิดในโลกจริง อยากได้เขตแดนและชื่อจริง?{" "}
                        <a href={`/dashboard/project/${novelId}/real-map`} className="font-medium underline">ใช้แผนที่โลกจริงแทน</a>
                        <span className="text-muted-foreground"> — ปักหมุดสถานที่ แบ่งเขตตามฝ่าย เปลี่ยนชื่อเมืองได้</span>
                    </p>
                    <DialogFooter className="gap-2 sm:justify-between">
                        <Button variant="ghost" onClick={() => { setWelcome(false); fmg?.regeneratePrompt() }}>
                            <Dices className="h-4 w-4" /> สุ่มใหม่
                        </Button>
                        <div className="flex gap-2">
                            <Button variant="outline" onClick={() => { setWelcome(false); void fmg?.Controllers.HeightmapSelection?.open() }}>
                                <MapIcon className="h-4 w-4" /> เลือกแบบโลก
                            </Button>
                            <Button onClick={() => setWelcome(false)}>ใช้โลกนี้</Button>
                        </div>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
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
