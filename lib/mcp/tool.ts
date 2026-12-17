/**
 * แกนของ MCP tool — pure module ไม่แตะ DB (เหมือน lib/plot-context.ts)
 *
 * เพิ่ม feature ใหม่ = สร้างคลาสลูกของ McpTool 1 ตัว แล้ว gateway.register(...) 1 บรรทัด
 * (ไฟล์ tool จริงอยู่ที่ server/mcp/tools/ เพราะต้องแตะ DB)
 */
import type { z } from "zod";
import type { ReadWindow } from "./read-window.ts";

/**
 * ชนิดของข้อมูลที่ tool ส่งออก:
 *  - plot  = ปม/ไทม์ไลน์/อาร์ค/การ์ดกระดานพล็อต
 *  - world = ตัวละคร/lore/สถานที่ (ข้อความสั้น)
 *  - prose = เนื้อบท/โน้ตยาว — ลีลาการเขียนลอกได้ จึง **ไม่อนุญาตโดยค่าเริ่มต้น** (ดู McpGateway.allowed)
 */
export type DataClass = "plot" | "world" | "prose";

/** ผลการยืนยันตัวตนของ key — มาจาก server/mcp/auth.ts */
export interface McpCtx {
    userId: string;
    keyId: string;
    novelIds: string[];
    scopes: string[];
}

export abstract class McpTool<A = unknown, R = unknown> {
    abstract readonly key: string;
    /** ตายตัวในโค้ด ห้ามดึงจาก DB/ผู้ใช้ (กัน tool poisoning) */
    abstract readonly description: string;
    abstract readonly scope: string;
    abstract readonly dataClass: DataClass;
    /** หน่วยต้นทุนต่อครั้ง — ตอนนี้แค่นับ ยังไม่จำกัดโควตา */
    readonly costUnits: number = 0;

    /** schema ของ args — ใช้ทั้งประกาศให้ agent เห็น (tools/list) และตรวจตอนเรียก */
    abstract readonly input: z.ZodType<A>;
    /** ตรวจ args ที่ agent ส่งมา — ไม่ผ่านให้ throw (gateway ตอบ 400) */
    parse(raw: unknown): A {
        return this.input.parse(raw ?? {});
    }
    /** novel ที่ tool นี้จะอ่าน — null = ไม่ผูก novel (เช่น list_novels) */
    novelId(_args: A): string | null {
        return null;
    }
    /**
     * ต้องประกาศทุก tool: true = ข้อมูลที่คืนเรียงตามเนื้อเรื่อง ต้องเคารพ ReadWindow (กันสปอยล์) · false = ไม่เกี่ยว (เช่น list_novels)
     * abstract เพื่อบังคับให้ผู้เขียน tool ใหม่ "ตัดสินใจ" ไม่ใช่ลืม — tool ที่ windowed ต้องผูก novelId ด้วย ไม่งั้นได้เพดานปิด
     */
    abstract readonly windowed: boolean;
    /** บทที่ AI ขอให้เห็นแคบลงถึง (ถ้า tool รองรับ) — null = ไม่ขอ */
    upToChapterId(_args: A): string | null {
        return null;
    }
    /** ต้องเป็นการอ่านล้วน — ห้ามเขียน DB · window คือเพดานที่ gateway คำนวณให้แล้ว (UNRESTRICTED ถ้าไม่ windowed) */
    abstract run(ctx: McpCtx, args: A, window: ReadWindow): Promise<R>;
}
