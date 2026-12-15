'use server';

import { eq } from "drizzle-orm";
import { db } from "@/db/drizzle";
import { worldMaps } from "@/db/schema";
import { authErrorMessage, requireNovelAccess } from "@/lib/authz";
import { sanitizeLinks } from "@/lib/map-links";

// เรียกหลังบันทึกไฟล์แผนที่สำเร็จ (PUT /api/maps/[novelId]) — ลิงก์อ้าง id เมือง/รัฐของแผนที่ที่บันทึกรอบนั้น
// ยังไม่มีแถวแผนที่ = บันทึกลิงก์ไม่ได้ (ต้องบันทึกแผนที่ก่อน)
// ไม่ revalidatePath: หน้าแผนที่ re-render แล้ว hasMap เปลี่ยนจะโหลด iframe ใหม่กลางงาน
export async function saveMapLinks(novelId: string, raw: unknown) {
    try {
        await requireNovelAccess(novelId);
        const links = sanitizeLinks(raw);
        const updated = await db.update(worldMaps).set({ links })
            .where(eq(worldMaps.novelId, novelId))
            .returning({ id: worldMaps.id });
        if (!updated.length) return { success: false, error: "ยังไม่มีแผนที่ของโปรเจกต์นี้ ให้บันทึกแผนที่ก่อน" };
        return { success: true };
    } catch (error) {
        console.error("Error saving map links:", error);
        return { success: false, error: authErrorMessage(error, "Failed to save map links") };
    }
}
