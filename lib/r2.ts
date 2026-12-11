import { AwsClient } from "aws4fetch"

// Cloudflare R2 (S3-compatible) สำหรับไฟล์แผนที่ — ไม่มี env ครบ = ปิด แล้วระบบกลับไปเก็บใน DB
const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET } = process.env
// เพดานขนาดไฟล์ — ตัวเลขเดียวกันอยู่ใน world-map-frame.tsx (ฝั่งเบราว์เซอร์ import ไฟล์นี้ไม่ได้)
export const MAX_DB_MAP_BYTES = 4 * 1024 * 1024 // ใต้เพดาน body 4.5MB ของ Vercel
export const MAX_R2_MAP_BYTES = 30 * 1024 * 1024 // ponytail: เผื่อโลกใหญ่ จุดเยอะ — R2 เองไม่จำกัด ขยายได้

export const r2Enabled = !!(R2_ACCOUNT_ID && R2_ACCESS_KEY_ID && R2_SECRET_ACCESS_KEY && R2_BUCKET)

const client = r2Enabled
    ? new AwsClient({ accessKeyId: R2_ACCESS_KEY_ID!, secretAccessKey: R2_SECRET_ACCESS_KEY!, service: "s3", region: "auto" })
    : null

const urlOf = (key: string) => `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com/${R2_BUCKET}/${key}`

function need() {
    if (!client) throw new Error("R2 is not configured")
    return client
}

/** URL ชั่วคราวให้เบราว์เซอร์ GET/PUT ไฟล์ตรงกับ R2 (ไม่ผ่าน Vercel จึงพ้นเพดาน body 4.5MB) */
export async function presign(key: string, method: "GET" | "PUT", seconds: number) {
    const url = new URL(urlOf(key))
    url.searchParams.set("X-Amz-Expires", String(seconds))
    const req = await need().sign(url, { method, aws: { signQuery: true } })
    return req.url
}

export const r2Fetch = (key: string, init?: RequestInit) => need().fetch(urlOf(key), init)

/** ลบหลายไฟล์ — ไม่ throw เพราะไฟล์ค้างแค่กินที่ แต่ล้มกลางทางแล้วงานหลักไม่เสร็จแย่กว่า */
export async function deleteKeys(keys: (string | null | undefined)[]) {
    if (!client) return
    await Promise.all(keys.filter((k): k is string => !!k).map(k =>
        r2Fetch(k, { method: "DELETE" }).catch(e => console.error("R2 delete failed", k, e))))
}

export const mapKeyPattern = (novelId: string) => new RegExp(`^maps/${novelId.replace(/[^\w-]/g, "")}/[0-9a-f-]{36}\\.map$`)
