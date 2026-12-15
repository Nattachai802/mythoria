// MapLibre 6 หา worker จาก import.meta.url ของตัวเอง — หลัง Next bundle แล้วชี้ไป /_next/static/chunks/ ซึ่งไม่มีไฟล์นี้
// จึงคัดลอก worker ไว้ที่ public/maplibre/ ทุกครั้งก่อน build/dev (เวอร์ชันตรงกับที่ติดตั้งเสมอ) แล้ว real-map-view.tsx เรียก setWorkerUrl
import fs from "node:fs"
import path from "node:path"

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..")
const out = path.join(root, "public/maplibre")
fs.mkdirSync(out, { recursive: true })
fs.copyFileSync(path.join(root, "node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs"), path.join(out, "maplibre-gl-worker.mjs"))
console.log("maplibre worker → public/maplibre/maplibre-gl-worker.mjs")
