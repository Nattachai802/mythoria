// สะพานไปหา Azgaar FMG (public/fmg) ที่รันใน iframe โดเมนเดียวกัน — FMG เปิด API ไว้ที่ window.FMG
// ponytail: พิมพ์ type เฉพาะส่วนที่ใช้ ผูกกับ FMG v1.160 — อัปเดต FMG แล้วต้องเช็คชื่อ controller/layer/id/ตัวแปร CSS ซ้ำ
import {
    BookOpen, Castle, ChartColumn, Church, Earth, Factory, Flag, Footprints, Grid2x2, Handshake, Hourglass, Landmark,
    Languages, Map as MapIcon, MapPin, Mountain, NotebookPen, Paintbrush, Route, Ruler, Scale, ScrollText, Shapes, Store,
    Swords, Thermometer, Trees, TrendingUp, Type, Users, Waves,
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

// ให้หน้าต่างของ FMG หน้าตาเหมือนแอป — อ่านสี/ขอบมุม/ฟอนต์จริงจากหน้าแอป จึงตามโหมดมืด/สว่างเอง
// FMG ตั้งตัวแปร --bg-*/--header เป็น inline style บน <html> และใส่สีตายตัว (#333, gradient) ไว้หลายที่ จึงต้องใช้ !important
// ponytail: selector ผูกกับ FMG v1.160 (index-*.css) — อัปเดต FMG แล้วต้องเปิดหน้าต่างหลัก ๆ ดูอีกรอบ
function themeCss(app: Document) {
    const css = getComputedStyle(app.documentElement)
    const v = (name: string) => css.getPropertyValue(name).trim()
    const radius = v("--radius") || "0.5rem"
    const font = `${getComputedStyle(app.body).fontFamily}, system-ui, "Sukhumvit Set", "Noto Sans Thai", sans-serif`
    const fg = v("--foreground"), muted = v("--muted"), mutedFg = v("--muted-foreground"), border = v("--border")
    const accent = v("--accent"), primary = v("--primary"), primaryFg = v("--primary-foreground")
    return `
${fontFaces(app)}
:root {
  --bg-main: ${v("--card")} !important; --bg-lighter: ${v("--card")} !important; --bg-light: ${muted} !important;
  --light-solid: ${muted} !important; --dark-solid: ${border} !important;
  --header: ${muted} !important; --header-active: ${accent} !important;
  --bg-disabled: ${muted} !important; --bg-dialogs: ${v("--popover")} !important;
  --sans-serif: ${font} !important;
}
.dialog-window {
  color: ${fg} !important; border: 1px solid ${border} !important; border-radius: ${radius}; overflow: hidden;
  box-shadow: 0 12px 32px rgb(0 0 0 / 0.16), 0 2px 6px rgb(0 0 0 / 0.08); font-size: 13px;
}
.dialog-window a, .dialog-window > .dialog-content, .dialog-buttonpane { color: ${fg} !important; }
.dialog-titlebar {
  background: ${v("--popover")} !important; color: ${fg} !important; border-bottom: 1px solid ${border} !important;
  font-size: 1em !important; font-weight: 600 !important; padding: .55em .5em .55em .9em !important;
}
.dialog-titlebar > .dialog-titlebar-button {
  color: ${mutedFg} !important; border: 0 !important; border-radius: calc(${radius} - 2px); width: 1.9em !important; height: 1.9em !important;
}
.dialog-titlebar > .dialog-titlebar-button:hover { background: ${muted} !important; color: ${fg} !important; }
.dialog-window > .dialog-content { padding: .6em .9em !important; }
.dialog-window input, .dialog-window select, .dialog-window textarea {
  background: ${v("--background")}; color: ${fg}; border: 1px solid ${border}; border-radius: calc(${radius} - 4px) !important;
}
.dialog-window input:focus, .dialog-window select:focus, .dialog-window textarea:focus { outline: 2px solid ${v("--ring")}; outline-offset: -1px; }
.dialog-window button:not(.dialog-titlebar-button):not([class^=icon-]) {
  background: ${v("--secondary")}; color: ${v("--secondary-foreground")}; border: 1px solid ${border};
  border-radius: calc(${radius} - 2px); padding: .3em .7em; transition: background .12s;
}
.dialog-window button[class^=icon-] {
  background: transparent; color: ${mutedFg}; border: 1px solid transparent; border-radius: calc(${radius} - 2px);
}
.dialog-window button:hover { background: ${accent} !important; color: ${fg} !important; }
.dialog-window button.pressed { background: ${accent} !important; border-color: ${border} !important; box-shadow: none !important; }
.dialog-buttonpane { border-top: 1px solid ${border} !important; }
.dialog-buttonpane .dialog-buttonset > button {
  background: ${v("--secondary")} !important; color: ${v("--secondary-foreground")} !important; border: 1px solid ${border} !important;
  border-radius: calc(${radius} - 2px) !important; padding: .4em 1em !important;
}
.dialog-buttonpane .dialog-buttonset > button:first-child {
  background: ${primary} !important; color: ${primaryFg} !important; border-color: ${primary} !important;
}
.dialog-buttonpane .dialog-buttonset > button:first-child:hover { background: ${primary} !important; color: ${primaryFg} !important; opacity: .9; }
.editorDialog .header { background: ${muted} !important; color: ${mutedFg} !important; border-radius: calc(${radius} - 4px); line-height: 1.8 !important; }
div.states {
  background: transparent !important; border: 1px solid transparent !important; border-bottom-color: ${border} !important;
  border-radius: calc(${radius} - 4px); color: ${fg};
}
div.states:hover, div.states.hovered, div.states.active { background: ${muted} !important; }
div.states.selected { background: ${accent} !important; border-color: ${border} !important; }
div.states > [class^=icon-], div.states > .before, div.states > .icon-arrows-cw { color: ${mutedFg} !important; }
div.states span.inactive { color: ${mutedFg} !important; opacity: .45; }
.totalLine { color: ${mutedFg} !important; }
.dialog-window input[type=range] { background: ${border} !important; height: 4px !important; border: 0 !important; border-radius: 999px; }
.dialog-window input[type=range]::-webkit-slider-thumb { background: ${primary} !important; border: 2px solid ${v("--background")} !important; border-radius: 50% !important; width: 14px; height: 14px; }
.dialog-window input[type=range]::-moz-range-thumb { background: ${primary} !important; border: 2px solid ${v("--background")} !important; border-radius: 50% !important; }
.dialog::-webkit-scrollbar-thumb, .table::-webkit-scrollbar-thumb, .dialog-message::-webkit-scrollbar-thumb, .matrix-table::-webkit-scrollbar-thumb { background-color: ${border} !important; }
`
}

// ฟอนต์ของแอปมาจาก next/font (@font-face ใน stylesheet ของหน้าแอป) — คัดลอกเข้า iframe โดเมนเดียวกันได้ เพราะ url เป็น /_next/static/…
function fontFaces(app: Document) {
    const out: string[] = []
    for (const sheet of Array.from(app.styleSheets)) {
        try {
            for (const rule of Array.from(sheet.cssRules)) if (rule instanceof CSSFontFaceRule) out.push(rule.cssText)
        } catch { /* stylesheet ข้ามโดเมนอ่านไม่ได้ — ข้าม */ }
    }
    return out.join("\n")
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

export type Mode = { key: string; label: string; icon: LucideIcon; layers: string[] }

// มุมมอง = ชุดชั้นข้อมูลสำเร็จรูป · กดแล้วเปิด/ปิดชั้นให้ตรงชุด
export const MODES: Mode[] = [
    { key: "terrain", label: "ภูมิประเทศ", icon: Mountain, layers: ["biomes", "relief", "rivers", "labels", "scaleBar"] },
    { key: "politics", label: "การเมือง", icon: Landmark, layers: ["states", "borders", "rivers", "routes", "burgIcons", "labels", "scaleBar"] },
    { key: "society", label: "สังคม", icon: Users, layers: ["cultures", "borders", "burgIcons", "labels"] },
    { key: "story", label: "เรื่องเล่า", icon: NotebookPen, layers: ["states", "borders", "rivers", "routes", "burgIcons", "labels", "markers", "scaleBar"] },
]

export type Tool = { label: string; hint: string; icon: LucideIcon; controller: string }
export type ToolGroup = { key: string; label: string; tools: Tool[] }

// หน้าต่างของ FMG ที่เปิดจากเมนูได้เลย — controller ที่ open() ไม่ต้องรับค่า (ตรวจจาก public/fmg/*-editor/overview-*.js v1.160)
// ตัวที่ต้องชี้ของก่อน (BurgEditor, RiverEditor, LakesEditor, CoastlineEditor …) เปิดจากการคลิกบนแผนที่อยู่แล้ว จึงไม่ใส่
export const TOOL_GROUPS: ToolGroup[] = [
    {
        key: "terrain", label: "ภูมิประเทศ", tools: [
            { label: "แบบโลก", hint: "สุ่มจากแม่แบบหรือภาพความสูงของภูมิภาคจริง", icon: MapIcon, controller: "HeightmapSelection" },
            { label: "ความสูงและแผ่นดิน", hint: "ปั้นภูเขา หุบเขา ทะเล ด้วยแปรง", icon: Mountain, controller: "HeightmapEditor" },
            { label: "แม่น้ำ", hint: "รายชื่อ ความยาว แก้ชื่อหรือลบ", icon: Waves, controller: "RiversOverview" },
            { label: "ทะเล เกาะ ทะเลสาบ", hint: "ภูมิประเทศเด่นทั้งหมดบนแผนที่", icon: Earth, controller: "FeaturesOverview" },
            { label: "ชีวนิเวศ", hint: "ป่า ทะเลทราย ทุ่งหญ้า และความน่าอยู่", icon: Trees, controller: "BiomesEditor" },
            { label: "ภูมิอากาศและพิกัดโลก", hint: "อุณหภูมิ ลม ฝน ตำแหน่งบนโลก", icon: Thermometer, controller: "WorldConfigurator" },
        ],
    },
    {
        key: "politics", label: "การเมือง", tools: [
            { label: "รัฐ", hint: "ชื่อ สี เมืองหลวง รูปแบบการปกครอง", icon: Flag, controller: "StatesEditor" },
            { label: "จังหวัด", hint: "เขตย่อยของแต่ละรัฐ", icon: Grid2x2, controller: "ProvincesEditor" },
            { label: "เมือง", hint: "รายชื่อเมือง ประชากร เมืองหลวง", icon: Castle, controller: "BurgsOverview" },
            { label: "การทูต", hint: "ความสัมพันธ์ระหว่างรัฐ พันธมิตร สงคราม", icon: Handshake, controller: "DiplomacyOverview" },
            { label: "กองทัพ", hint: "กำลังพลและกองกำลังของแต่ละรัฐ", icon: Swords, controller: "MilitaryOverview" },
            { label: "เส้นทาง", hint: "ถนน เส้นทางเรือ เส้นทางการค้า", icon: Route, controller: "RoutesOverview" },
            { label: "เขตพิเศษ", hint: "พื้นที่สงคราม โรคระบาด ดินแดนต้องห้าม", icon: Shapes, controller: "ZonesEditor" },
        ],
    },
    {
        key: "society", label: "สังคมและเศรษฐกิจ", tools: [
            { label: "วัฒนธรรม", hint: "กลุ่มชน ภาษาตั้งชื่อ ถิ่นที่อยู่", icon: Users, controller: "CulturesEditor" },
            { label: "ศาสนา", hint: "ความเชื่อ นิกาย เทพ", icon: Church, controller: "ReligionsEditor" },
            { label: "คลังชื่อ", hint: "แหล่งคำที่ใช้สุ่มชื่อของแต่ละวัฒนธรรม", icon: Languages, controller: "NamesbasesOverview" },
            { label: "ความเจริญ", hint: "ระดับการพัฒนาของแต่ละพื้นที่", icon: TrendingUp, controller: "DevelopmentEditor" },
            { label: "ตลาด", hint: "ตลาดและการค้าระหว่างเมือง", icon: Store, controller: "MarketsOverview" },
            { label: "การผลิต", hint: "สินค้าและห่วงโซ่การผลิต", icon: Factory, controller: "ProductionChains" },
        ],
    },
    {
        key: "story", label: "เรื่องเล่า", tools: [
            { label: "ยุคสมัย", hint: "แบ่งช่วงเวลาประวัติศาสตร์ของโลก", icon: Hourglass, controller: "ErasEditor" },
            { label: "พงศาวดาร", hint: "เหตุการณ์สำคัญที่เกิดขึ้นในโลก", icon: ScrollText, controller: "Chronicle" },
            { label: "ตำนาน", hint: "ตั้งค่าเรื่องเล่าเบื้องหลังของโลก", icon: BookOpen, controller: "LoreEditor" },
            { label: "การเดินทาง", hint: "เส้นทางการเดินทางของตัวละคร", icon: Footprints, controller: "JourneysOverview" },
            { label: "หมุด", hint: "ปักหมุดจุดสำคัญ ซากปรักหักพัง ถ้ำ", icon: MapPin, controller: "MarkersOverview" },
            { label: "บันทึก", hint: "จดโน้ตผูกกับรัฐ เมือง หรือหมุด", icon: NotebookPen, controller: "NotesEditor" },
            { label: "ป้ายชื่อ", hint: "ข้อความบนแผนที่ ตำแหน่ง ขนาด", icon: Type, controller: "LabelsOverview" },
        ],
    },
    {
        key: "view", label: "การแสดงผล", tools: [
            { label: "ปรับสไตล์ละเอียด", hint: "สี เส้น ฟอนต์ ของแต่ละชั้นข้อมูล", icon: Paintbrush, controller: "StyleEditor" },
            { label: "หน่วยวัด", hint: "ระยะทาง พื้นที่ ความสูง ประชากร", icon: Scale, controller: "UnitsEditor" },
            { label: "วัดระยะ", hint: "ไม้บรรทัดวัดระยะบนแผนที่", icon: Ruler, controller: "MeasurersEditor" },
            { label: "แผนภูมิสถิติ", hint: "กราฟเปรียบเทียบรัฐ วัฒนธรรม ศาสนา", icon: ChartColumn, controller: "ChartsOverview" },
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
