// เขตจังหวัด/มณฑลสำหรับแผนที่โลกจริง (ระบายสีตามฝ่าย) จาก Natural Earth admin-1 (public domain)
//
// ใช้:  node scripts/make-real-admin.mjs <path>/ne_10m_admin_1_states_provinces.geojson
// ได้:  public/real-maps/<region>-admin1.geojson — properties เหลือแค่ { code, name, name_en }
//
// ดาวน์โหลด GeoJSON ได้จาก https://github.com/nvkelso/natural-earth-vector (geojson/ne_10m_admin_1_states_provinces.geojson)
import fs from "node:fs"
import path from "node:path"

const COUNTRIES = { thailand: "THA", china: "CHN" } // ตรงกับ REAL_REGIONS ใน lib/real-map.ts
const DECIMALS = 4 // ~11 ม. — ละเอียดเกินพอที่ซูมระดับจังหวัด และไฟล์เล็กลงครึ่งหนึ่ง

const src = process.argv[2]
if (!src) { console.error("usage: node scripts/make-real-admin.mjs <ne_10m_admin_1_states_provinces.geojson>"); process.exit(1) }
const all = JSON.parse(fs.readFileSync(src, "utf8")).features
const OUT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../public/real-maps")
fs.mkdirSync(OUT, { recursive: true })

const round = c => typeof c[0] === "number" ? c.map(n => Math.round(n * 10 ** DECIMALS) / 10 ** DECIMALS) : c.map(round)

// Natural Earth ไม่มีชื่อไทย — ดึงป้ายภาษาไทยจาก Wikidata ตาม wikidataid ของแต่ละเขต (ไม่มีก็ใช้ชื่ออังกฤษ)
async function thaiLabels(ids) {
    const out = {}
    for (let i = 0; i < ids.length; i += 50) {
        const url = `https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=labels&languages=th&ids=${ids.slice(i, i + 50).join("|")}`
        const res = await fetch(url, { headers: { "User-Agent": "map-data-script/1.0" } })
        if (!res.ok) throw new Error(`Wikidata ${res.status}`)
        for (const [id, e] of Object.entries((await res.json()).entities ?? {})) if (e.labels?.th) out[id] = e.labels.th.value
    }
    return out
}

for (const [region, a3] of Object.entries(COUNTRIES)) {
    const mine = all.filter(f => f.properties.adm0_a3 === a3)
    const th = await thaiLabels(mine.map(f => f.properties.wikidataid).filter(Boolean))
    const features = mine.map(f => ({
        type: "Feature",
        properties: {
            code: f.properties.adm1_code,
            name: th[f.properties.wikidataid] || f.properties.name,
            name_en: f.properties.name_en || f.properties.name,
        },
        geometry: { type: f.geometry.type, coordinates: round(f.geometry.coordinates) },
    }))
    const file = path.join(OUT, `${region}-admin1.geojson`)
    fs.writeFileSync(file, JSON.stringify({ type: "FeatureCollection", features }))
    const thai = features.filter(f => /[฀-๿]/.test(f.properties.name)).length
    console.log(`${region}: ${features.length} เขต (ชื่อไทย ${thai}) ${(fs.statSync(file).size / 1e6).toFixed(2)} MB → ${file}`)
}
