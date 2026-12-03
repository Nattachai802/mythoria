import { NextResponse } from "next/server"
import { eq } from "drizzle-orm"
import { db } from "@/db/drizzle"
import { worldMaps } from "@/db/schema"
import { guardNovel } from "@/lib/authz"

type Ctx = { params: Promise<{ novelId: string }> }

// ไฟล์ .map ของ Azgaar (gzip) — GET ให้ ?maplink= โหลด, PUT จากปุ่ม "บันทึกลงโปรเจกต์"
const MAX_BYTES = 4 * 1024 * 1024 // ponytail: ใต้เพดาน body 4.5MB ของ Vercel; ใหญ่กว่านี้ค่อยย้ายไป Blob

export async function GET(_req: Request, { params }: Ctx) {
    const { novelId } = await params
    const denied = await guardNovel(novelId)
    if (denied) return denied
    const [row] = await db.select({ data: worldMaps.data }).from(worldMaps).where(eq(worldMaps.novelId, novelId)).limit(1)
    if (!row) return NextResponse.json({ success: false, error: "No map" }, { status: 404 })
    return new NextResponse(Buffer.from(row.data, "base64"), {
        headers: { "Content-Type": "application/octet-stream", "Cache-Control": "no-store" },
    })
}

export async function PUT(req: Request, { params }: Ctx) {
    const { novelId } = await params
    const denied = await guardNovel(novelId)
    if (denied) return denied
    const buf = Buffer.from(await req.arrayBuffer())
    if (buf.length < 10) return NextResponse.json({ success: false, error: "Empty map" }, { status: 400 })
    if (buf.length > MAX_BYTES) return NextResponse.json({ success: false, error: "Map too large" }, { status: 413 })
    // gzip magic bytes — กันของแปลกเข้าตาราง
    if (buf[0] !== 0x1f || buf[1] !== 0x8b) return NextResponse.json({ success: false, error: "Not a gzip map" }, { status: 400 })
    const data = buf.toString("base64")
    await db.insert(worldMaps).values({ novelId, data })
        .onConflictDoUpdate({ target: worldMaps.novelId, set: { data, updatedAt: new Date() } })
    return NextResponse.json({ success: true, size: buf.length })
}
