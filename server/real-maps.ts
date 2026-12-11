'use server';

import { db } from "@/db/drizzle";
import { realMaps } from "@/db/schema";
import { authErrorMessage, requireNovelAccess } from "@/lib/authz";
import { sanitizeRealMap } from "@/lib/real-map";

// บันทึกแผนที่โลกจริงทั้งก้อน (ภูมิภาค หมุด เขตของฝ่าย ชื่อที่เปลี่ยน) — หน้าแผนที่เรียกแบบหน่วงเวลาหลังแก้
// ไม่ revalidatePath: หน้าแผนที่ถือ state เองอยู่แล้ว render ใหม่จะรีเซ็ตกล้อง
export async function saveRealMap(novelId: string, raw: unknown) {
    try {
        await requireNovelAccess(novelId);
        const data = sanitizeRealMap(raw);
        if (!data) return { success: false, error: "ภูมิภาคไม่ถูกต้อง" };
        await db.insert(realMaps).values({ novelId, data })
            .onConflictDoUpdate({ target: realMaps.novelId, set: { data, updatedAt: new Date() } });
        return { success: true };
    } catch (error) {
        console.error("Error saving real map:", error);
        return { success: false, error: authErrorMessage(error, "Failed to save map") };
    }
}
