/**
 * ตัวโหลดเพดาน "AI ดูถึงตอนไหน" จาก DB (ส่วน pure อยู่ที่ lib/mcp/read-window.ts)
 * ใช้ db read-only (mcp_reader) — ต้อง GRANT SELECT (external_read_mode, external_read_chapter_id) ON novels
 * ไม่มี "use server"
 */
import { and, asc, desc, eq, gt, isNull, lte, type SQL } from "drizzle-orm";
import { chapters, novels, plotThreadBeats, plotThreads, timelineEvents } from "@/db/schema";
import {
    CLOSED, narrowWindow, windowFromFacts, type Boundary, type ReadWindow,
} from "@/lib/mcp/read-window";
import { mcpDb } from "./db";

async function boundaryOf(novelId: string, where: SQL, order: "asc" | "desc" = "asc"): Promise<Boundary | null> {
    const [row] = await mcpDb()
        .select({ id: chapters.id, title: chapters.title, order: chapters.orderIndex })
        .from(chapters)
        .where(and(eq(chapters.novelId, novelId), isNull(chapters.deletedAt), where))
        .orderBy(order === "desc" ? desc(chapters.orderIndex) : asc(chapters.orderIndex))
        .limit(1);
    return row ?? null;
}

/**
 * เพดานของ novel + ที่ AI ขอแคบลง · null = บทที่ AI ขอ (upToChapterId) ไม่มีอยู่ใน novel นี้
 * novel ไม่พบ = CLOSED (ไม่เปิดโล่ง)
 */
export async function loadWindow(novelId: string, requestedChapterId: string | null): Promise<ReadWindow | null> {
    const [n] = await mcpDb()
        .select({ mode: novels.externalReadMode, chapterId: novels.externalReadChapterId })
        .from(novels)
        .where(eq(novels.id, novelId))
        .limit(1);
    if (!n) return CLOSED;

    const chapter = n.mode === "chapter" && n.chapterId ? await boundaryOf(novelId, eq(chapters.id, n.chapterId)) : null;
    // "เขียนแล้ว" = บทล่าสุดที่มีเนื้อ (จำนวนคำ > 0) — รู้แค่จำนวนคำ ไม่เคยอ่านเนื้อ
    const lastWritten = n.mode === "written" ? await boundaryOf(novelId, gt(chapters.wordCount, 0), "desc") : null;

    let w = windowFromFacts({ mode: n.mode, chapter, lastWritten });
    if (requestedChapterId) {
        const req = await boundaryOf(novelId, eq(chapters.id, requestedChapterId));
        if (!req) return null;
        w = narrowWindow(w, req);
    }
    return w;
}

/** id ของบทที่อยู่ในเพดาน (ว่างถ้า closed) — ไม่จำกัด = ทุกบทที่ยังไม่ลบ */
export async function visibleChapterIds(novelId: string, w: ReadWindow): Promise<string[]> {
    if (w.closed) return [];
    const rows = await mcpDb()
        .select({ id: chapters.id })
        .from(chapters)
        .where(and(eq(chapters.novelId, novelId), isNull(chapters.deletedAt), w.upTo ? lte(chapters.orderIndex, w.upTo.order) : undefined))
        .limit(2000);
    return rows.map((r) => r.id);
}

/** จุดสัมผัสของทุกปมใน novel พร้อมลำดับบทของฉากที่ผูก (null = ฉากไม่ผูกบท/บทถูกลบ) — ใช้ตัดสินว่าปมไหนเห็นได้ */
export async function threadTouches(novelId: string): Promise<{ threadId: string; chapterOrder: number | null }[]> {
    const rows = await mcpDb()
        .select({ threadId: plotThreadBeats.threadId, order: chapters.orderIndex, deletedAt: chapters.deletedAt })
        .from(plotThreadBeats)
        .innerJoin(plotThreads, eq(plotThreadBeats.threadId, plotThreads.id))
        .innerJoin(timelineEvents, eq(plotThreadBeats.eventId, timelineEvents.id))
        .leftJoin(chapters, eq(timelineEvents.relatedChapterId, chapters.id))
        .where(and(eq(plotThreads.novelId, novelId), eq(timelineEvents.novelId, novelId)));
    return rows.map((r) => ({ threadId: r.threadId, chapterOrder: r.deletedAt ? null : r.order }));
}
