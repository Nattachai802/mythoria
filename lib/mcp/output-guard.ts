/**
 * OutputGuard — ล้างผลลัพธ์ของทุก tool ก่อนถึง agent (กัน prompt injection / ช่องส่งข้อมูลออก)
 * ใช้ที่จุดเดียวใน McpGateway ไม่ให้ tool ใหม่ลืม
 *
 * ทำอะไร: ตัด markdown รูป/ลิงก์, URL, แท็ก HTML, อักขระควบคุม/zero-width/bidi แล้วจำกัดความยาวต่อ field
 * ไม่ทำอะไร: ไม่ตรวจ "คำสั่ง" ในประโยค (กรองด้วย blocklist ไม่ได้ผลจริง) — ชั้นนี้ลดช่องทางส่งข้อมูลออกเท่านั้น
 */

export interface GuardOptions {
    /** เพดานตัวอักษรของ string ทุก field ที่ไม่มีเพดานเฉพาะ */
    maxField?: number;
    /** เพดานเฉพาะ field ตามชื่อ key (เช่น { summary: 800 }) */
    caps?: Record<string, number>;
}

const DEFAULT_MAX = 300;

export class OutputGuard {
    private readonly maxField: number;
    private readonly caps: Record<string, number>;

    constructor(opts: GuardOptions = {}) {
        this.maxField = opts.maxField ?? DEFAULT_MAX;
        this.caps = opts.caps ?? {};
    }

    /** คืนสำเนาใหม่ ไม่แก้ของเดิม */
    clean<T>(value: T): T {
        return this.walk(value, this.maxField) as T;
    }

    /** ล้างข้อความเดี่ยว ๆ (ใช้ตอนต้องส่ง string ตรง ๆ เช่น markdown ที่ render แล้ว) */
    text(s: string, max: number = this.maxField): string {
        let t = s
            .replace(/!\[[^\]]*\]\([^)]*\)/g, "") // รูป markdown — ช่องส่งข้อมูลออกยอดนิยม
            .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // ลิงก์ markdown → เหลือข้อความ
            .replace(/<\/?[A-Za-z!][^>]*>/g, "") // แท็ก HTML (ไม่แตะ "a < b")
            .replace(/(?:https?:\/\/|ftp:\/\/|www\.)\S+/gi, "") // URL เปล่า
            .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "") // ควบคุม (เก็บ \t \n)
            .replace(/[​-‏‪-‮⁠-⁤﻿]/g, ""); // zero-width / bidi
        if (t.length > max) t = t.slice(0, max).replace(/[\uD800-\uDBFF]$/, "") + "…";
        return t;
    }

    private walk(v: unknown, cap: number): unknown {
        if (typeof v === "string") return this.text(v, cap);
        if (Array.isArray(v)) return v.map((x) => this.walk(x, cap));
        if (v && typeof v === "object") {
            const out: Record<string, unknown> = {};
            for (const [k, x] of Object.entries(v)) {
                if (k === "__proto__") continue;
                out[k] = this.walk(x, this.caps[k] ?? cap);
            }
            return out;
        }
        return v; // number / boolean / null / undefined
    }
}
