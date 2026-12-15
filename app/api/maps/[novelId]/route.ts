import { NextResponse } from "next/server"
import { eq } from "drizzle-orm"
import { db } from "@/db/drizzle"
import { worldMaps } from "@/db/schema"
import { guardNovel } from "@/lib/authz"
import { MAX_DB_MAP_BYTES as MAX_DB_BYTES, MAX_R2_MAP_BYTES, deleteKeys, mapKeyPattern, presign, r2Fetch, r2Enabled } from "@/lib/r2"

type Ctx = { params: Promise<{ novelId: string }> }

// ไฟล์ .map ของ Azgaar (gzip)
// GET → ไฟล์ (R2: redirect ไป URL ชั่วคราว) · POST {key} → ยืนยันไฟล์ที่อัปขึ้น R2 แล้ว · PUT → ทางสำรองเก็บใน DB เมื่อไม่มี R2

export async function GET(_req: Request, { params }: Ctx) {
    const { novelId } = await params
    const denied = await guardNovel(novelId)
    if (denied) return denied
    const [row] = await db.select({ data: worldMaps.data, storageKey: worldMaps.storageKey })
        .from(worldMaps).where(eq(worldMaps.novelId, novelId)).limit(1)
    if (row?.storageKey && r2Enabled) {
        return NextResponse.redirect(await presign(row.storageKey, "GET", 60), { status: 302, headers: { "Cache-Control": "no-store" } })
    }
    if (!row?.data) return NextResponse.json({ success: false, error: "No map" }, { status: 404 })
    return new NextResponse(Buffer.from(row.data, "base64"), {
        headers: { "Content-Type": "application/octet-stream", "Cache-Control": "no-store" },
    })
}

export async function POST(req: Request, { params }: Ctx) {
    const { novelId } = await params
    const denied = await guardNovel(novelId)
    if (denied) return denied
    if (!r2Enabled) return NextResponse.json({ success: false, error: "R2 off" }, { status: 501 })
    const { key } = await req.json().catch(() => ({})) as { key?: string }
    // key มาจากเบราว์เซอร์ — ต้องเป็นไฟล์ใต้โปรเจกต์นี้ที่ /upload ออกให้เท่านั้น กันชี้ไปไฟล์ของโปรเจกต์อื่น
    if (typeof key !== "string" || !mapKeyPattern(novelId).test(key)) {
        return NextResponse.json({ success: false, error: "Bad key" }, { status: 400 })
    }
    // อ่านแค่ 2 ไบต์แรก (gzip magic) และเอาขนาดจริงจาก Content-Range
    const head = await r2Fetch(key, { headers: { Range: "bytes=0-1" } })
    if (head.status !== 206) return NextResponse.json({ success: false, error: "Upload not found" }, { status: 400 })
    const bytes = new Uint8Array(await head.arrayBuffer())
    const size = Number(head.headers.get("content-range")?.split("/")[1])
    if (bytes[0] !== 0x1f || bytes[1] !== 0x8b || !(size >= 10) || size > MAX_R2_MAP_BYTES) {
        await deleteKeys([key])
        return NextResponse.json({ success: false, error: size > MAX_R2_MAP_BYTES ? "Map too large" : "Not a gzip map" }, { status: size > MAX_R2_MAP_BYTES ? 413 : 400 })
    }
    const [old] = await db.select({ storageKey: worldMaps.storageKey, prevKey: worldMaps.prevKey })
        .from(worldMaps).where(eq(worldMaps.novelId, novelId)).limit(1)
    // รุ่นปัจจุบันกลายเป็นรุ่นก่อน; data (base64 เดิม) ล้างเพื่อคืนที่ DB
    await db.insert(worldMaps).values({ novelId, storageKey: key, size })
        .onConflictDoUpdate({ target: worldMaps.novelId, set: { storageKey: key, prevKey: old?.storageKey ?? null, size, data: null, updatedAt: new Date() } })
    if (old?.prevKey && old.prevKey !== key) await deleteKeys([old.prevKey])
    return NextResponse.json({ success: true, size })
}

export async function PUT(req: Request, { params }: Ctx) {
    const { novelId } = await params
    const denied = await guardNovel(novelId)
    if (denied) return denied
    const buf = Buffer.from(await req.arrayBuffer())
    if (buf.length < 10) return NextResponse.json({ success: false, error: "Empty map" }, { status: 400 })
    if (buf.length > MAX_DB_BYTES) return NextResponse.json({ success: false, error: "Map too large" }, { status: 413 })
    // gzip magic bytes — กันของแปลกเข้าตาราง
    if (buf[0] !== 0x1f || buf[1] !== 0x8b) return NextResponse.json({ success: false, error: "Not a gzip map" }, { status: 400 })
    const data = buf.toString("base64")
    // ponytail: ถอด env R2 ออกแล้วบันทึก = กลับมาใช้ DB; ไฟล์บน R2 เดิมค้างไว้ (ไม่มีกุญแจจะลบ)
    await db.insert(worldMaps).values({ novelId, data, size: buf.length })
        .onConflictDoUpdate({ target: worldMaps.novelId, set: { data, size: buf.length, storageKey: null, prevKey: null, updatedAt: new Date() } })
    return NextResponse.json({ success: true, size: buf.length })
}
