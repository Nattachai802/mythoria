#!/usr/bin/env node
// Build real-world heightmaps for Azgaar FMG from AWS Terrain Tiles (open data, terrarium encoding).
// Output: scripts/fmg-heightmaps/<id>.png (kept in git) + a copy in public/fmg/heightmaps/ (FMG loads ./heightmaps/<id>.png).
// scripts/update-fmg.sh copies them back after rebuilding FMG, so this needs to run only when regions change.
//
// Data credit (required, shown in the map page footer): https://github.com/tilezen/joerd/blob/master/docs/attribution.md
//
// Encoding follows FMG's public/fmg/heightmaps/import-rules.txt (Tangrams heightmapper, min -500 m, max 2000 m):
// gray = (elevation + 500) / 2500, so sea level lands on FMG height 20.
// Usage: node scripts/make-heightmaps.mjs [id ...]   (no ids = all regions)
import fs from "node:fs/promises"
import path from "node:path"
import sharp from "sharp" // ponytail: not a direct dependency, comes with Next.js; add it to devDependencies if Next ever drops it

// [lonW, latS, lonE, latN] — equirectangular, the projection FMG assumes
// The map's climate placement (mapSize/latitude/longitude) is printed at the end; keep REAL_HEIGHTMAPS in
// components/project/world-map/fmg.ts in step with it.
export const REGIONS = {
    "my-southeast-asia": { name: "เอเชียตะวันออกเฉียงใต้", bbox: [90, -11, 141, 29] },
    "my-indochina": { name: "คาบสมุทรอินโดจีน", bbox: [92, 5, 110, 24] },
    "my-thailand": { name: "ประเทศไทยและเพื่อนบ้าน", bbox: [96.5, 5, 106.5, 21] },
    "my-malay-archipelago": { name: "หมู่เกาะมลายู-ฟิลิปปินส์", bbox: [94, -11, 141, 21] },
    "my-japan": { name: "ญี่ปุ่น", bbox: [127, 29, 147, 46] },
    "my-china": { name: "จีน", bbox: [73, 17, 135, 54] },
}

const WIDTH = 500 // the same as most of FMG's own heightmaps; FMG resamples to the map grid anyway
const MIN_M = -500
const MAX_M = 2000
const TILE = 256
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..")
const OUT_DIRS = [path.join(ROOT, "scripts/fmg-heightmaps"), path.join(ROOT, "public/fmg/heightmaps")]
const tileUrl = (z, x, y) => `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`

const tiles = new Map()
async function tile(z, x, y) {
    const key = `${z}/${x}/${y}`
    if (!tiles.has(key)) {
        tiles.set(key, (async () => {
            for (let attempt = 1; ; attempt++) {
                try {
                    const res = await fetch(tileUrl(z, x, y))
                    if (!res.ok) throw new Error(`tile ${key}: HTTP ${res.status}`)
                    const { data } = await sharp(Buffer.from(await res.arrayBuffer())).removeAlpha().raw().toBuffer({ resolveWithObject: true })
                    return data
                } catch (e) {
                    if (attempt >= 5) throw e
                    await new Promise(r => setTimeout(r, 500 * attempt)) // S3 resets bursts of connections now and then
                }
            }
        })())
    }
    return tiles.get(key)
}

// web-mercator global pixel at zoom z
const mercX = (lon, z) => ((lon + 180) / 360) * TILE * 2 ** z
const mercY = (lat, z) => {
    const s = Math.sin((Math.max(-85, Math.min(85, lat)) * Math.PI) / 180)
    return (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * TILE * 2 ** z
}

async function elevation(lon, lat, z) {
    const px = mercX(lon, z), py = mercY(lat, z)
    const tx = Math.floor(px / TILE), ty = Math.floor(py / TILE)
    const data = await tile(z, tx, ty)
    const i = ((Math.floor(py) - ty * TILE) * TILE + (Math.floor(px) - tx * TILE)) * 3
    return data[i] * 256 + data[i + 1] + data[i + 2] / 256 - 32768
}

// FMG stretches the image over the whole map, and maps are usually landscape (its own heightmaps are ~1.7–1.9:1),
// so widen or heighten the box around its center instead of letting a tall country get squashed
const ASPECT = 1.8
function fitAspect([lonW, latS, lonE, latN]) {
    const w = lonE - lonW, h = latN - latS
    if (w / h < ASPECT) { const pad = (h * ASPECT - w) / 2; return [lonW - pad, latS, lonE + pad, latN] }
    const pad = (w / ASPECT - h) / 2
    return [lonW, latS - pad, lonE, latN + pad]
}

async function build(id, region) {
    const [lonW, latS, lonE, latN] = fitAspect(region.bbox)
    const width = WIDTH
    const height = Math.round((width * (latN - latS)) / (lonE - lonW))
    // smallest zoom whose pixels are at least as fine as the output (2x for a cleaner downsample)
    let z = 1
    while (z < 10 && (TILE * 2 ** z) / 360 < (2 * width) / (lonE - lonW)) z++
    const gray = Buffer.alloc(width * height)
    for (let y = 0; y < height; y++) {
        const lat = latN - ((y + 0.5) / height) * (latN - latS)
        const row = await Promise.all(Array.from({ length: width }, (_, x) => elevation(lonW + ((x + 0.5) / width) * (lonE - lonW), lat, z)))
        row.forEach((m, x) => { gray[y * width + x] = Math.round(Math.max(0, Math.min(1, (m - MIN_M) / (MAX_M - MIN_M))) * 255) })
    }
    const png = await sharp(gray, { raw: { width, height, channels: 1 } }).png({ compressionLevel: 9 }).toBuffer()
    for (const dir of OUT_DIRS) {
        await fs.mkdir(dir, { recursive: true })
        await fs.writeFile(path.join(dir, `${id}.png`), png)
    }
    // FMG geography (options-model: calculate): latT = mapSize% * 180, latN = 90 - (180 - latT) * latitude%,
    // lonE = 180 - (360 - lonT) * longitude% — solved for this bbox, assuming the map keeps the image's aspect
    const latT = latN - latS, lonT = lonE - lonW
    const geo = [(latT / 180) * 100, ((90 - latN) / (180 - latT)) * 100, ((180 - lonE) / (360 - lonT)) * 100].map(v => +v.toFixed(1))
    console.log(`${id}: ${width}x${height}, zoom ${z}, ${(png.length / 1024).toFixed(0)} KB, geography [${geo.join(", ")}]`)
}

const wanted = process.argv.slice(2)
for (const [id, region] of Object.entries(REGIONS)) {
    if (wanted.length && !wanted.includes(id)) continue
    await build(id, region)
}
console.log(`tiles downloaded: ${tiles.size}`)
