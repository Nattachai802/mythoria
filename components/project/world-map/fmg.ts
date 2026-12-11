// สะพานไปหา Azgaar FMG (public/fmg) ที่รันใน iframe โดเมนเดียวกัน — FMG เปิด API ไว้ที่ window.FMG
// ponytail: พิมพ์ type เฉพาะส่วนที่ใช้ ผูกกับ FMG v1.160 — อัปเดต FMG แล้วต้องเช็คชื่อ controller/layer/id/ตัวแปร CSS ซ้ำ
import {
    Castle, Church, Flag, Grid2x2, Landmark, MapPin, Mountain, NotebookPen, Route, Trees, Type, Users, Waves,
    type LucideIcon,
} from "lucide-react"

type Pole = [number, number]
type Named = { i: number; name?: string; removed?: boolean }
export type Fmg = {
    pack?: {
        cells?: unknown
        burgs?: (Named & { x: number; y: number; capital?: number | boolean })[]
        states?: (Named & { pole?: Pole; color?: string })[]
        provinces?: (Named & { pole?: Pole } | 0)[]
    }
    options: { app: { mode?: unknown } }
    Controllers: Record<string, Record<string, (...args: unknown[]) => Promise<unknown>> | undefined> // registry โหลดช้า: ทุกเมธอดคืน Promise
    Layers: { isOn(id: string): boolean; toggle(id: string): void; subscribe(fn: () => void): () => void }
    // Services เป็น registry โหลดช้า — ทุกเมธอดคืน Promise
    Services: {
        Save: { prepareMapData(): Promise<string> }
        ExportMap: { exportToPng(): Promise<void>; exportToSvg(): Promise<void>; exportToJpeg(): Promise<void> }
    }
    precreatedHeightmaps: Record<string, { id: number; name: string }>
    HeightmapGenerator: { generate: (...args: unknown[]) => unknown } & { __mythoria?: true }
    regeneratePrompt(): void
    zoomTo(x: number, y: number, z?: number, duration?: number): void
}
type FmgWindow = Window & {
    FMG?: Fmg
    options?: { generation: { template: string; geography: { mapSize: number | null; latitude: number | null; longitude: number | null } } }
}
export const fmgOf = (f: HTMLIFrameElement | null) => (f?.contentWindow as FmgWindow | null | undefined)?.FMG

// ตั้งค่า FMG ก่อนเปิด iframe (localStorage `fmg-options` ใช้ร่วมกันเพราะโดเมนเดียวกัน)
// - ภาษาไทย: FMG มีไฟล์ภาษาไทยในตัว (th-*.js) และอ่าน app.language ดิบ ๆ ตอนบูตก่อนตรวจ schema
// - onLoad = random: กันโปรเจกต์ที่ยังไม่มีแผนที่ไปเปิด "แผนที่ล่าสุดในเบราว์เซอร์" ซึ่งอาจเป็นของโปรเจกต์อื่น
// - ซ่อนผู้ช่วย AI ของ FMG (ยิง API ภายนอกด้วย key ผู้ใช้ ไม่ผ่าน AI_FEATURES)
// ponytail: FMG ตรวจ schema แล้ว "แทนทั้งก้อน" ไม่ merge — จึงแก้รายช่องเฉพาะเมื่อ FMG เคยเขียน app ทั้งก้อนไว้แล้ว
// ครั้งแรกใส่แค่ภาษา (ส่วน onLoad ค่าเริ่มต้นของ FMG คือ random อยู่แล้ว)
export function primeFmgOptions() {
    let stored: { app?: { ui?: object } & Record<string, unknown> } & Record<string, unknown> = {}
    try { stored = JSON.parse(localStorage.getItem("fmg-options") ?? "{}") ?? {} } catch { /* ค่าเสีย = เริ่มใหม่ */ }
    const app = stored.app?.ui
        ? { ...stored.app, language: "th", onLoad: "random", ui: { ...stored.app.ui, assistant: "hide" } }
        : { language: "th" }
    localStorage.setItem("fmg-options", JSON.stringify({ ...stored, app }))
}

// ซ่อน UI เดิมของ FMG ให้เหลือแต่แผนที่ — เมนูเต็มเปิดคืนได้ด้วยคลาส mythoria-full (ปุ่ม "เมนูเต็ม")
// ในเมนูเต็มก็ซ่อนของที่ไม่เกี่ยวกับงานเขียน: ผู้ช่วย/AI, Dropbox, ทัวร์สอนใช้, มุมมอง 3D
const HIDE_CSS = `
body:not(.mythoria-full) #optionsContainer,
body:not(.mythoria-full) #tooltip { display: none !important; }
#assistantBubble, #notesGenerateWithAi,
#saveToDropboxButton, #loadFromDropbox, #loadFromDropboxButtons, #dropboxConnectButton,
#startTourButton, #viewMesh, #viewGlobe { display: none !important; }
`

// ให้กล่องของ FMG ใช้สี/ขอบมุมเดียวกับแอป — อ่านค่าจริงจากหน้าแอป จึงตามโหมดมืด/สว่างไปด้วย
// FMG ตั้งตัวแปร --bg-*/--header เป็น inline style บน <html> จาก themeColor จึงต้องใช้ !important
// ponytail: ฟอนต์ Geist ของแอปมาจาก next/font โหลดในหน้าแอปเท่านั้น ใน iframe ใช้ system font ที่อ่านไทยได้แทน
function themeCss(app: Document) {
    const css = getComputedStyle(app.documentElement)
    const v = (name: string) => css.getPropertyValue(name).trim()
    const radius = v("--radius") || "0.5rem"
    return `
:root {
  --bg-main: ${v("--card")} !important; --bg-lighter: ${v("--card")} !important; --bg-light: ${v("--muted")} !important;
  --light-solid: ${v("--muted")} !important; --dark-solid: ${v("--border")} !important;
  --header: ${v("--muted")} !important; --header-active: ${v("--accent")} !important;
  --bg-disabled: ${v("--muted")} !important; --bg-dialogs: ${v("--popover")} !important;
  --sans-serif: system-ui, -apple-system, "Sukhumvit Set", "Noto Sans Thai", "Segoe UI", sans-serif !important;
}
.dialog-window {
  color: ${v("--foreground")} !important; border: 1px solid ${v("--border")} !important;
  border-radius: ${radius}; overflow: hidden; box-shadow: 0 10px 30px rgb(0 0 0 / 0.18);
}
.dialog-window a { color: inherit !important; }
.dialog-titlebar { color: ${v("--foreground")} !important; font-size: 1em !important; font-weight: 600 !important; }
.dialog-window input, .dialog-window select, .dialog-window textarea {
  background: ${v("--background")}; color: ${v("--foreground")}; border-color: ${v("--border")} !important;
  border-radius: calc(${radius} - 4px) !important;
}
`
}

function upsertStyle(doc: Document, id: string, text: string) {
    let el = doc.getElementById(id)
    if (!el) {
        el = doc.createElement("style")
        el.id = id
        doc.head.appendChild(el)
    }
    if (el.textContent !== text) el.textContent = text
}

export function injectOverrides(iframe: HTMLIFrameElement) {
    const doc = iframe.contentDocument
    if (!doc?.head) return
    upsertStyle(doc, "mythoria-hide", HIDE_CSS)
    upsertStyle(doc, "mythoria-theme", themeCss(document))
}

export const LAYERS: [id: string, label: string][] = [
    ["states", "รัฐ"], ["provinces", "จังหวัด"], ["borders", "พรมแดน"], ["cultures", "วัฒนธรรม"],
    ["religions", "ศาสนา"], ["biomes", "ชีวนิเวศ"], ["heightmap", "ความสูง"], ["relief", "ภาพนูนภูเขา"],
    ["rivers", "แม่น้ำ"], ["routes", "เส้นทาง"], ["burgIcons", "ไอคอนเมือง"], ["labels", "ป้ายชื่อ"],
    ["markers", "หมุด"], ["emblems", "ตราประจำ"], ["grid", "ตาราง"], ["coordinates", "พิกัด"],
    ["compass", "เข็มทิศ"], ["scaleBar", "มาตราส่วน"],
]

type Tool = { label: string; icon: LucideIcon; controller: string }
export type Mode = { key: string; label: string; icon: LucideIcon; layers: string[]; tools: Tool[] }

// โหมด = ชุดชั้นข้อมูล + เครื่องมือที่ใช้คู่กัน · กดโหมดแล้วเปิด/ปิดชั้นให้ตรงชุด (ปรับต่อเองได้ที่ "ชั้นข้อมูล")
export const MODES: Mode[] = [
    {
        key: "terrain", label: "ภูมิประเทศ", icon: Mountain,
        layers: ["biomes", "relief", "rivers", "labels", "scaleBar"],
        tools: [
            { label: "ความสูง", icon: Mountain, controller: "HeightmapEditor" },
            { label: "แม่น้ำ", icon: Waves, controller: "RiversOverview" },
            { label: "ชีวนิเวศ", icon: Trees, controller: "BiomesEditor" },
        ],
    },
    {
        key: "politics", label: "การเมือง", icon: Landmark,
        layers: ["states", "borders", "rivers", "routes", "burgIcons", "labels", "scaleBar"],
        tools: [
            { label: "รัฐ", icon: Flag, controller: "StatesEditor" },
            { label: "จังหวัด", icon: Grid2x2, controller: "ProvincesEditor" },
            { label: "เมือง", icon: Castle, controller: "BurgsOverview" },
            { label: "เส้นทาง", icon: Route, controller: "RoutesOverview" },
        ],
    },
    {
        key: "society", label: "สังคม", icon: Users,
        layers: ["cultures", "borders", "burgIcons", "labels"],
        tools: [
            { label: "วัฒนธรรม", icon: Users, controller: "CulturesEditor" },
            { label: "ศาสนา", icon: Church, controller: "ReligionsEditor" },
        ],
    },
    {
        key: "story", label: "จดเรื่อง", icon: NotebookPen,
        layers: ["states", "borders", "rivers", "routes", "burgIcons", "labels", "markers", "scaleBar"],
        tools: [
            { label: "หมุด", icon: MapPin, controller: "MarkersOverview" },
            { label: "ป้ายชื่อ", icon: Type, controller: "LabelsOverview" },
        ],
    },
]

export function applyModeLayers(fmg: Fmg, mode: Mode) {
    for (const [id] of LAYERS) {
        if (fmg.Layers.isOn(id) !== mode.layers.includes(id)) fmg.Layers.toggle(id)
    }
}

// สไตล์สำเร็จรูปของ FMG (style-presets-*.js: SYSTEM_PRESETS) — เปลี่ยนผ่าน StylePresetsEditor.requestChange
// ซึ่งถามยืนยันในกล่องของ FMG เอง (สไตล์ที่ปรับมือไว้จะหาย)
export const STYLE_PRESETS: [key: string, label: string][] = [
    ["default", "ค่าเริ่มต้น"], ["ancient", "ตำราโบราณ"], ["atlas", "สมุดแผนที่"], ["ink", "หมึก"],
    ["watercolor", "สีน้ำ"], ["pale", "สีจาง"], ["light", "สว่าง"], ["clean", "เรียบ"], ["monochrome", "ขาวดำ"],
    ["cinderwood", "ไม้เถ้า"], ["frostbite", "น้ำแข็ง"], ["gloom", "หม่น"], ["darkSeas", "ทะเลมืด"],
    ["night", "กลางคืน"], ["cyberpunk", "ไซเบอร์พังก์"],
]

// ภูมิศาสตร์จริงที่เพิ่มเอง — ภาพสร้างด้วย scripts/make-heightmaps.mjs (AWS Terrain Tiles) อยู่ที่ public/fmg/heightmaps/<key>.png
// FMG โหลดภาพแม่แบบจากชื่อได้เลย (heightmap-generator: ./heightmaps/<template>.png) ลงทะเบียนแค่ให้โผล่ในหน้าเลือกแบบโลก
// geo = [mapSize, latitude, longitude] % แบบเดียวกับตาราง Ky ของ FMG ให้ภูมิอากาศตรงละติจูดจริง (ค่าจากผลรันสคริปต์)
export const REAL_HEIGHTMAPS: { key: string; name: string; geo: [number, number, number] }[] = [
    { key: "my-southeast-asia", name: "เอเชียตะวันออกเฉียงใต้", geo: [22.2, 43.6, 9.9] },
    { key: "my-indochina", name: "คาบสมุทรอินโดจีน", geo: [10.6, 41, 19] },
    { key: "my-thailand", name: "ประเทศไทยและเพื่อนบ้าน", geo: [8.9, 42.1, 19.4] },
    { key: "my-malay-archipelago", name: "หมู่เกาะมลายู-ฟิลิปปินส์", geo: [17.8, 46.6, 11.1] },
    { key: "my-japan", name: "ญี่ปุ่น", geo: [9.4, 27, 8.4] },
    { key: "my-china", name: "จีน", geo: [20.6, 25.2, 14.6] },
]

// ใส่ภาพของเราในรายการแบบโลก และตั้งภูมิศาสตร์ตอนสร้างโลกจากภาพเหล่านี้
// ponytail: ตาราง Ky ของ FMG เป็นตัวแปรในโมดูล แก้ไม่ได้ จึงครอบ HeightmapGenerator.generate แล้วตั้ง
// options.generation.geography (ค่าที่ FMG ใช้แทน Ky ถ้าไม่เป็น null) และคืนเป็น null เมื่อสร้างจากแบบอื่น
// ถ้า pipeline ของ FMG เรียก generate ผ่านตัวอ้างอิงอื่น ภาพยังใช้ได้ แค่ภูมิอากาศจะไม่ตรงละติจูดจริง
export function registerRealHeightmaps(iframe: HTMLIFrameElement) {
    const win = iframe.contentWindow as FmgWindow | null
    const fmg = win?.FMG
    if (!win || !fmg) return
    REAL_HEIGHTMAPS.forEach((h, i) => { fmg.precreatedHeightmaps[h.key] ??= { id: 100 + i, name: h.name } })
    const gen = fmg.HeightmapGenerator
    if (gen.__mythoria) return
    const original = gen.generate.bind(gen)
    let ours = false
    gen.generate = (...args: unknown[]) => {
        const generation = win.options?.generation
        if (generation) {
            const template = typeof args[1] === "string" ? args[1] : generation.template
            const real = REAL_HEIGHTMAPS.find(h => h.key === template)
            const geo = generation.geography
            if (real) [geo.mapSize, geo.latitude, geo.longitude] = real.geo
            else if (ours) geo.mapSize = geo.latitude = geo.longitude = null
            ours = !!real
        }
        return original(...args)
    }
    gen.__mythoria = true
}

export type Place = { label: string; x: number; y: number; zoom: number }

// รายชื่อที่ค้นได้: เมือง รัฐ จังหวัด (ตัวที่ 0 ของแต่ละชุดคือ "ไม่มี" ของ FMG จึงข้าม)
export function listPlaces(fmg: Fmg): Place[] {
    const p = fmg.pack
    const out: Place[] = []
    for (const s of p?.states ?? []) if (s.i && !s.removed && s.name && s.pole) out.push({ label: `${s.name} · รัฐ`, x: s.pole[0], y: s.pole[1], zoom: 3 })
    for (const pr of p?.provinces ?? []) if (pr && pr.i && !pr.removed && pr.name && pr.pole) out.push({ label: `${pr.name} · จังหวัด`, x: pr.pole[0], y: pr.pole[1], zoom: 5 })
    for (const b of p?.burgs ?? []) if (b.i && !b.removed && b.name) out.push({ label: `${b.name} · เมือง`, x: b.x, y: b.y, zoom: 8 })
    return out
}

// เมือง/รัฐในรูปที่ lib/map-links ใช้ (รัฐใช้จุด pole = จุดกลางสำหรับวางป้ายชื่อ)
export type MapBurg = { i: number; name: string; x: number; y: number; capital: boolean }
export type MapState = { i: number; name: string; x: number; y: number; color?: string }
export function readMapEntities(fmg: Fmg | undefined): { burgs: MapBurg[]; states: MapState[] } {
    const p = fmg?.pack
    const burgs: MapBurg[] = []
    const states: MapState[] = []
    for (const b of p?.burgs ?? []) if (b?.i && !b.removed && b.name) burgs.push({ i: b.i, name: b.name, x: b.x, y: b.y, capital: !!b.capital })
    for (const s of p?.states ?? []) if (s?.i && !s.removed && s.name && s.pole) states.push({ i: s.i, name: s.name, x: s.pole[0], y: s.pole[1], color: s.color })
    const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name, "th")
    return { burgs: burgs.sort(byName), states: states.sort(byName) }
}
