/**
 * ReadWindow — ขอบเขต "AI ดูเรื่องถึงตอนไหน" (กันสปอยล์ / ปรึกษา ณ จุดที่เขียนถึง)
 * pure module ไม่แตะ DB — ตัวโหลดข้อมูลจริงอยู่ที่ server/mcp/window.ts
 *
 * เพดานตั้งที่ novel (novels.externalReadMode / externalReadChapterId) AI ขอแคบลงเองได้ต่อคำขอ (upToChapterId)
 * แต่เกินเพดานไม่ได้ · ค่าที่ไม่รู้จัก/บทหาย = closed (ไม่เห็นอะไรเลย) ไม่เปิดโล่ง
 */

export type WindowMode = "all" | "written" | "chapter";

/** ขอบของเพดาน = บทหนึ่งบท (เห็นถึงบทนี้รวมตัวมันเอง) */
export interface Boundary {
    id: string;
    title: string;
    order: number;
}

export interface ReadWindow {
    mode: WindowMode;
    /** true = ไม่มีบทใดอยู่ในขอบเขต → ซ่อนทุกอย่าง */
    closed: boolean;
    /** null (และไม่ closed) = ไม่จำกัด */
    upTo: Boundary | null;
}

export const UNRESTRICTED: ReadWindow = { mode: "all", closed: false, upTo: null };
export const CLOSED: ReadWindow = { mode: "all", closed: true, upTo: null };

export const isRestricted = (w: ReadWindow): boolean => w.closed || w.upTo !== null;

/** จากข้อเท็จจริงใน DB → เพดานของ novel (ไม่ใช่ของคำขอ) */
export function windowFromFacts(f: { mode: string; chapter: Boundary | null; lastWritten: Boundary | null }): ReadWindow {
    switch (f.mode) {
        case "all":
            return UNRESTRICTED;
        case "chapter":
            return f.chapter ? { mode: "chapter", closed: false, upTo: f.chapter } : { mode: "chapter", closed: true, upTo: null };
        case "written":
            return f.lastWritten ? { mode: "written", closed: false, upTo: f.lastWritten } : { mode: "written", closed: true, upTo: null };
        default:
            return CLOSED; // mode แปลก ๆ = ปิดไว้ก่อน
    }
}

/** คำขอของ AI ขอแคบลงได้ ขยายเกินเพดานไม่ได้ (ได้ค่าที่แคบกว่าเสมอ) */
export function narrowWindow(w: ReadWindow, requested: Boundary | null): ReadWindow {
    if (w.closed || !requested) return w;
    if (w.upTo === null) return { ...w, upTo: requested };
    return requested.order < w.upTo.order ? { ...w, upTo: requested } : w;
}

/** บทที่มีลำดับ order อยู่ในเพดานไหม — order = null (ไม่ผูกบท/บทถูกลบ) เห็นได้เฉพาะตอนไม่จำกัด */
export function inWindow(w: ReadWindow, order: number | null): boolean {
    if (w.closed) return false;
    if (w.upTo === null) return true;
    return order !== null && order <= w.upTo.order;
}

/**
 * ปมที่เห็นได้เมื่อมีเพดาน = ปมที่มีจุดสัมผัส (หว่าน/ย้ำ/เฉลย) อย่างน้อยหนึ่งจุดอยู่ในเพดาน
 * ใช้เฉพาะตอน isRestricted — ตอนไม่จำกัดผู้เรียกไม่ต้องกรอง
 */
export function visibleThreadIds(w: ReadWindow, touches: { threadId: string; chapterOrder: number | null }[]): Set<string> {
    const out = new Set<string>();
    for (const t of touches) if (inWindow(w, t.chapterOrder)) out.add(t.threadId);
    return out;
}

/** แนบไปกับผลลัพธ์ให้ AI รู้ว่าตัวเองเห็นถึงไหน (ลดการเดาส่วนที่ซ่อน) */
export function describeWindow(w: ReadWindow): { mode: WindowMode; closed: boolean; upToChapter: Boundary | null; note: string } {
    const note = w.closed
        ? "ไม่มีบทใดอยู่ในขอบเขตที่เจ้าของนิยายเปิดให้อ่าน — ข้อมูลทั้งหมดถูกซ่อน"
        : w.upTo
            ? "คุณเห็นข้อมูลถึงบทใน upToChapter เท่านั้น เนื้อเรื่องหลังจากนั้นถูกซ่อน ห้ามเดาว่าเกิดอะไรต่อ ปมที่ไม่ปรากฏอาจยังไม่เริ่มหรือถูกซ่อนไว้ และข้อความสรุป/โน้ตระดับปมถูกซ่อนเพื่อกันสปอยล์"
            : "เห็นข้อมูลทั้งเรื่อง";
    return { mode: w.mode, closed: w.closed, upToChapter: w.upTo, note };
}
