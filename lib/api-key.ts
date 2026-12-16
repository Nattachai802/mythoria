/**
 * API key ของ MCP — ฟังก์ชันล้วน ไม่แตะ DB (DB อยู่ใน server/mcp/auth.ts)
 * รูป: myth_<id 8 ตัว>_<secret 43 ตัว base62 ≈ 256 bit>
 * เก็บใน DB แค่ id + hash — ตัวจริงแสดงครั้งเดียวตอนสร้าง
 */
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

const ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const ID_LEN = 8;
const SECRET_LEN = 43;

/** base62 สุ่มแบบไม่เอนเอียง — ทิ้ง byte ≥ 248 (248 = 62×4) แทนการ mod */
function randomBase62(len: number): string {
    let out = "";
    while (out.length < len) {
        for (const b of randomBytes(len * 2)) {
            if (b < 248 && out.length < len) out += ALPHABET[b % 62];
        }
    }
    return out;
}

export function generateApiKey(): { id: string; secret: string; display: string } {
    const id = randomBase62(ID_LEN);
    const secret = randomBase62(SECRET_LEN);
    return { id, secret, display: `myth_${id}_${secret}` };
}

/** HMAC-SHA256(secret, pepper) เป็น hex — pepper = env API_KEY_PEPPER */
export function hashSecret(secret: string, pepper: string): string {
    if (!pepper || pepper.length < 32) throw new Error("[api-key] pepper ต้องยาวอย่างน้อย 32 ตัวอักษร");
    return createHmac("sha256", pepper).update(secret).digest("hex");
}

const BEARER = new RegExp(`^Bearer\\s+myth_([0-9A-Za-z]{${ID_LEN}})_([0-9A-Za-z]{${SECRET_LEN}})$`, "i");

/** อ่าน key จาก header Authorization เท่านั้น — รูปไม่ตรง = null (ผู้เรียกตอบ 401) */
export function parseBearer(header: string | null | undefined): { id: string; secret: string } | null {
    const m = header ? BEARER.exec(header.trim()) : null;
    return m ? { id: m[1], secret: m[2] } : null;
}

/** เทียบ hash แบบเวลาคงที่ — ความยาวไม่เท่ากันคืน false ไม่ throw */
export function verifyHash(a: string, b: string): boolean {
    const x = Buffer.from(a);
    const y = Buffer.from(b);
    return x.length === y.length && timingSafeEqual(x, y);
}
