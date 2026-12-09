import { NextResponse } from "next/server"
import { guardNovel } from "@/lib/authz"
import { MAX_R2_MAP_BYTES, presign, r2Enabled } from "@/lib/r2"

type Ctx = { params: Promise<{ novelId: string }> }

// ขั้นที่ 1 ของการบันทึกแบบ R2: ออก URL ให้เบราว์เซอร์ส่งไฟล์ขึ้น R2 ตรง ๆ แล้วค่อย POST /api/maps/:id ยืนยัน
// 501 = ยังไม่ตั้ง R2 → หน้าเว็บกลับไป PUT ลง DB แบบเดิม
export async function POST(req: Request, { params }: Ctx) {
    const { novelId } = await params
    const denied = await guardNovel(novelId)
    if (denied) return denied
    if (!r2Enabled) return NextResponse.json({ success: false, error: "R2 off" }, { status: 501 })
    const { size } = await req.json().catch(() => ({})) as { size?: number }
    if (typeof size !== "number" || size < 10) return NextResponse.json({ success: false, error: "Bad size" }, { status: 400 })
    if (size > MAX_R2_MAP_BYTES) return NextResponse.json({ success: false, error: "Map too large" }, { status: 413 })
    const key = `maps/${novelId}/${crypto.randomUUID()}.map`
    return NextResponse.json({ success: true, key, url: await presign(key, "PUT", 300) })
}
