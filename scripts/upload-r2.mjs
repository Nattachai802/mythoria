// อัปไฟล์ในเครื่องขึ้น R2 — ใช้กับไฟล์แผนที่ฐาน (.pmtiles)
// ใช้: node --env-file=.env scripts/upload-r2.mjs <ไฟล์> <key บน R2>
import fs from "node:fs"
import { AwsClient } from "aws4fetch"

const [file, key] = process.argv.slice(2)
const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET } = process.env
if (!file || !key) { console.error("usage: node --env-file=.env scripts/upload-r2.mjs <file> <key>"); process.exit(1) }
if (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY || !R2_BUCKET) { console.error("ต้องมี env R2_* ใน .env"); process.exit(1) }

const client = new AwsClient({ accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY, service: "s3", region: "auto" })
// ponytail: อ่านทั้งไฟล์เข้าหน่วยความจำ + PUT ครั้งเดียว (R2 รับได้ถึง 5GB) — เกินนั้นค่อยเปลี่ยนเป็น multipart
const body = fs.readFileSync(file)
console.log(`อัป ${file} (${(body.length / 1e6).toFixed(1)} MB) → ${R2_BUCKET}/${key}`)
const res = await client.fetch(`https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com/${R2_BUCKET}/${key}`, {
    method: "PUT", body, headers: { "Content-Type": "application/vnd.pmtiles" },
})
if (!res.ok) { console.error("ล้มเหลว", res.status, await res.text()); process.exit(1) }
console.log("เสร็จ")
