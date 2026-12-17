/**
 * Tool ชุดแรกของ MCP — "ปรึกษาพล็อต" เท่านั้น ไม่มีเนื้อบท (chapters.content / plain_text ไม่อยู่ใน query
 * และ role mcp_reader ก็อ่านไม่ได้ — ดู scripts/mcp-role-check.ts)
 *
 * ทุก tool: อ่านอย่างเดียว · ระบุ column ทุก query · ไม่มี "use server"
 * tool ที่ข้อมูลเรียงตามเนื้อเรื่องต้องเคารพ ReadWindow (กันสปอยล์ "AI ดูถึงตอนไหน") —
 * ประกาศ windowed = true แล้วใช้ window ที่ gateway ส่งให้ ห้ามคำนวณเพดานเอง
 *
 * กฎเมื่อมีเพดาน (isRestricted): บท/ฉากเฉพาะที่ผูกบทภายในเพดาน · ปมเห็นเฉพาะที่มีจุดสัมผัสภายในเพดาน
 * และ "ซ่อนข้อความอิสระระดับปม" (summary/note/ประเด็น/pointId) เพราะอาจเขียนเฉลยไว้ · อาร์คเห็นเฉพาะที่เริ่มภายในเพดาน
 *
 * เพิ่ม tool ใหม่ = คลาสลูกของ McpTool แล้วเพิ่มใน MCP_TOOLS ท้ายไฟล์
 */
import { and, asc, eq, inArray, isNull, lte, or } from "drizzle-orm";
import { z } from "zod";
import {
    chapters, novels, plotThreadBeats, plotThreadLinks, plotThreadPoints, plotThreads, storyArcs, timelineEvents,
} from "@/db/schema";
import { McpTool, type DataClass, type McpCtx } from "@/lib/mcp/tool";
import { describeWindow, inWindow, isRestricted, visibleThreadIds, type ReadWindow } from "@/lib/mcp/read-window";
import { mcpDb } from "./db";
import { loadWindow, threadTouches, visibleChapterIds } from "./window";

const SCOPE = "plot:read";
const MAX_ROWS = 200;
const novelArg = z.object({ novelId: z.string().min(1).describe("id ของ novel (ได้จาก list_novels)") });
const windowArg = novelArg.extend({
    upToChapterId: z.string().optional().describe("ขอให้เห็นแคบลงถึงบทนี้ (ได้จาก list_chapters) — เกินขอบเขตที่เจ้าของนิยายเปิดไว้ไม่ได้"),
});
type NovelArgs = { novelId: string; upToChapterId?: string };

abstract class PlotTool<A> extends McpTool<A, unknown> {
    readonly scope = SCOPE;
    readonly dataClass: DataClass = "plot";
}

abstract class NovelTool<A extends NovelArgs> extends PlotTool<A> {
    readonly windowed: boolean = true;
    override novelId(a: A) {
        return a.novelId;
    }
    override upToChapterId(a: A) {
        return a.upToChapterId ?? null;
    }
}

class ListNovels extends PlotTool<Record<string, never>> {
    readonly key = "list_novels";
    readonly description = "รายการ novel ที่เปิดให้ AI ภายนอกอ่านได้และอยู่ใน key นี้ พร้อมขอบเขตที่เปิดให้เห็น (ดูถึงตอนไหน) — เรียกอันนี้ก่อนเสมอเพื่อเอา id ไปใช้กับ tool อื่น";
    readonly windowed: boolean = false;
    readonly input = z.object({}) as unknown as z.ZodType<Record<string, never>>;
    async run(ctx: McpCtx) {
        if (!ctx.novelIds.length) return { novels: [] };
        const rows = await mcpDb()
            .select({ id: novels.id, title: novels.title })
            .from(novels)
            .where(and(inArray(novels.id, ctx.novelIds), eq(novels.userId, ctx.userId), eq(novels.externalReadEnabled, true), isNull(novels.deletedAt)));
        const out = [];
        for (const n of rows) out.push({ ...n, window: describeWindow((await loadWindow(n.id, null)) ?? { mode: "all", closed: true, upTo: null }) });
        return { novels: out };
    }
}

class ListChapters extends NovelTool<z.infer<typeof windowArg>> {
    readonly key = "list_chapters";
    readonly description = "ลำดับบทพร้อมชื่อและสรุปสั้น ๆ ของ novel (ไม่มีเนื้อบท) ตามขอบเขตที่เปิดให้เห็น";
    readonly input = windowArg;
    async run(_ctx: McpCtx, a: z.infer<typeof windowArg>, w: ReadWindow) {
        if (w.closed) return { chapters: [], truncated: false };
        const rows = await mcpDb()
            .select({ id: chapters.id, order: chapters.orderIndex, title: chapters.title, summary: chapters.summary, wordCount: chapters.wordCount, status: chapters.status })
            .from(chapters)
            .where(and(eq(chapters.novelId, a.novelId), isNull(chapters.deletedAt), w.upTo ? lte(chapters.orderIndex, w.upTo.order) : undefined))
            .orderBy(asc(chapters.orderIndex))
            .limit(MAX_ROWS);
        return { chapters: rows, truncated: rows.length === MAX_ROWS };
    }
}

class ListPlotlines extends NovelTool<z.infer<typeof windowArg>> {
    readonly key = "list_plotlines";
    readonly description = "ปม/เส้นเรื่อง (plot threads) ของ novel พร้อมชนิด สถานะ ความสำคัญ — ใช้ get_plotline เพื่อดูจุดหว่าน/ย้ำ/เฉลยของปมเดียว (ถ้ามีการจำกัดขอบเขต จะเห็นเฉพาะปมที่เริ่มแล้วและไม่มีคำอธิบายปม)";
    readonly input = windowArg;
    async run(_ctx: McpCtx, a: z.infer<typeof windowArg>, w: ReadWindow) {
        if (w.closed) return { plotlines: [], truncated: false };
        const db = mcpDb();

        if (isRestricted(w)) {
            const visible = visibleThreadIds(w, await threadTouches(a.novelId));
            if (!visible.size) return { plotlines: [], truncated: false };
            const threads = await db
                .select({ id: plotThreads.id, title: plotThreads.title, type: plotThreads.type, status: plotThreads.status, importance: plotThreads.importance, parentThreadId: plotThreads.parentThreadId })
                .from(plotThreads)
                .where(and(eq(plotThreads.novelId, a.novelId), inArray(plotThreads.id, [...visible])))
                .orderBy(asc(plotThreads.createdAt))
                .limit(MAX_ROWS);
            return {
                plotlines: threads.map((t) => ({ ...t, parentThreadId: t.parentThreadId && visible.has(t.parentThreadId) ? t.parentThreadId : null })),
                truncated: threads.length === MAX_ROWS,
            };
        }

        const threads = await db
            .select({
                id: plotThreads.id, title: plotThreads.title, type: plotThreads.type, status: plotThreads.status,
                importance: plotThreads.importance, summary: plotThreads.summary, note: plotThreads.note,
                parentThreadId: plotThreads.parentThreadId, targetChapterId: plotThreads.targetChapterId,
            })
            .from(plotThreads)
            .where(eq(plotThreads.novelId, a.novelId))
            .orderBy(asc(plotThreads.createdAt))
            .limit(MAX_ROWS);
        const ids = threads.map((t) => t.id);
        const points = ids.length
            ? await db
                .select({ threadId: plotThreadPoints.threadId, text: plotThreadPoints.text, status: plotThreadPoints.status })
                .from(plotThreadPoints)
                .where(inArray(plotThreadPoints.threadId, ids))
                .orderBy(asc(plotThreadPoints.orderIndex))
            : [];
        return {
            plotlines: threads.map((t) => ({ ...t, points: points.filter((p) => p.threadId === t.id).map(({ text, status }) => ({ text, status })) })),
            truncated: threads.length === MAX_ROWS,
        };
    }
}

class GetPlotline extends NovelTool<z.infer<typeof windowArg> & { threadId: string }> {
    readonly key = "get_plotline";
    readonly description = "ปมเดียวแบบละเอียด: จุดสัมผัสกับฉาก (หว่าน seed / ย้ำ reinforce / เฉลย payoff) พร้อมความตึง และปมที่เกี่ยวข้อง (ถ้ามีการจำกัดขอบเขต จะเห็นเฉพาะจุดสัมผัสภายในขอบเขตและไม่มีคำอธิบายปม)";
    readonly input = windowArg.extend({ threadId: z.string().min(1).describe("id ของปม (ได้จาก list_plotlines)") });
    async run(_ctx: McpCtx, a: z.infer<typeof windowArg> & { threadId: string }, w: ReadWindow) {
        if (w.closed) throw new Error("not found");
        const db = mcpDb();
        const restricted = isRestricted(w);

        const [thread] = await db
            .select({ id: plotThreads.id, title: plotThreads.title, type: plotThreads.type, status: plotThreads.status, importance: plotThreads.importance, summary: plotThreads.summary, note: plotThreads.note })
            .from(plotThreads)
            .where(and(eq(plotThreads.id, a.threadId), eq(plotThreads.novelId, a.novelId)))
            .limit(1);
        if (!thread) throw new Error("not found");

        const [points, allBeats, links] = await Promise.all([
            restricted
                ? Promise.resolve([] as { id: string; text: string; status: string }[])
                : db.select({ id: plotThreadPoints.id, text: plotThreadPoints.text, status: plotThreadPoints.status })
                    .from(plotThreadPoints).where(eq(plotThreadPoints.threadId, thread.id)).orderBy(asc(plotThreadPoints.orderIndex)),
            db.select({
                role: plotThreadBeats.role, tension: plotThreadBeats.tension, note: plotThreadBeats.note, pointId: plotThreadBeats.pointId,
                sceneId: timelineEvents.id, sceneTitle: timelineEvents.title, sceneOrder: timelineEvents.orderIndex, chapterId: timelineEvents.relatedChapterId,
                chapterOrder: chapters.orderIndex, chapterDeletedAt: chapters.deletedAt,
            })
                .from(plotThreadBeats)
                .innerJoin(timelineEvents, eq(plotThreadBeats.eventId, timelineEvents.id))
                .leftJoin(chapters, eq(timelineEvents.relatedChapterId, chapters.id))
                .where(and(eq(plotThreadBeats.threadId, thread.id), eq(timelineEvents.novelId, a.novelId)))
                .orderBy(asc(timelineEvents.orderIndex), asc(plotThreadBeats.orderIndex)).limit(MAX_ROWS),
            db.select({ from: plotThreadLinks.fromThreadId, to: plotThreadLinks.toThreadId, kind: plotThreadLinks.kind })
                .from(plotThreadLinks).where(or(eq(plotThreadLinks.fromThreadId, thread.id), eq(plotThreadLinks.toThreadId, thread.id))),
        ]);

        const beats = allBeats.filter((b) => inWindow(w, b.chapterDeletedAt ? null : b.chapterOrder));
        if (restricted && !beats.length) throw new Error("not found"); // ปมนี้ยังไม่เริ่มในขอบเขตที่เห็น

        // ปมที่ผูกกัน: เมื่อมีเพดาน เห็นเฉพาะปมที่เริ่มแล้วในขอบเขต
        const visible = restricted ? visibleThreadIds(w, await threadTouches(a.novelId)) : null;
        const otherIds = [...new Set(links.flatMap((l) => [l.from, l.to]).filter((id) => id !== thread.id && (!visible || visible.has(id))))];
        const others = otherIds.length
            ? await db.select({ id: plotThreads.id, title: plotThreads.title }).from(plotThreads).where(and(inArray(plotThreads.id, otherIds), eq(plotThreads.novelId, a.novelId)))
            : [];
        const title = (id: string) => others.find((o) => o.id === id)?.title ?? null;

        return {
            plotline: restricted
                ? { id: thread.id, title: thread.title, type: thread.type, status: thread.status, importance: thread.importance }
                : thread,
            ...(restricted ? {} : { points }),
            touches: beats.map(({ chapterOrder: _o, chapterDeletedAt: _d, pointId, ...b }) => (restricted ? b : { ...b, pointId })),
            links: links
                .filter((l) => !visible || visible.has(l.from === thread.id ? l.to : l.from))
                .map((l) => {
                    const other = l.from === thread.id ? l.to : l.from;
                    return { kind: l.kind, direction: l.from === thread.id ? "ปมนี้ → ปมอื่น" : "ปมอื่น → ปมนี้", otherId: other, otherTitle: title(other) };
                }),
        };
    }
}

class GetTimeline extends NovelTool<z.infer<typeof windowArg> & { chapterId?: string; offset: number }> {
    readonly key = "get_timeline";
    readonly description = `ฉากตามลำดับ: ชื่อ ประเภท โทน เป้าหมาย/อุปสรรค/ผล จังหวะ และเหตุ-ผล (therefore/but) — กรองตามบทได้ด้วย chapterId · คืนสูงสุด ${MAX_ROWS} ฉากต่อครั้ง ใช้ offset เลื่อนหน้า · ถ้ามีการจำกัดขอบเขต ฉากที่ไม่ผูกบทจะไม่แสดง`;
    readonly input = windowArg.extend({
        chapterId: z.string().optional().describe("เฉพาะฉากของบทนี้ (ได้จาก list_chapters)"),
        offset: z.number().int().min(0).default(0),
    });
    async run(_ctx: McpCtx, a: z.infer<typeof windowArg> & { chapterId?: string; offset: number }, w: ReadWindow) {
        if (w.closed) return { scenes: [], nextOffset: null };
        let chapterFilter;
        if (isRestricted(w)) {
            const ids = await visibleChapterIds(a.novelId, w);
            if (!ids.length || (a.chapterId && !ids.includes(a.chapterId))) return { scenes: [], nextOffset: null };
            chapterFilter = inArray(timelineEvents.relatedChapterId, ids);
        }
        const rows = await mcpDb()
            .select({
                id: timelineEvents.id, order: timelineEvents.orderIndex, title: timelineEvents.title, description: timelineEvents.description,
                chapterId: timelineEvents.relatedChapterId, eventType: timelineEvents.eventType, plotStatus: timelineEvents.plotStatus,
                sceneType: timelineEvents.sceneType, tone: timelineEvents.sceneTone, goal: timelineEvents.sceneGoal,
                conflict: timelineEvents.sceneConflict, outcome: timelineEvents.sceneOutcome, valueShift: timelineEvents.valueShift,
                pacing: timelineEvents.pacing, causeKind: timelineEvents.causeKind, causeNote: timelineEvents.causeNote,
            })
            .from(timelineEvents)
            .where(and(eq(timelineEvents.novelId, a.novelId), chapterFilter, a.chapterId ? eq(timelineEvents.relatedChapterId, a.chapterId) : undefined))
            .orderBy(asc(timelineEvents.orderIndex))
            .limit(MAX_ROWS)
            .offset(a.offset);
        return { scenes: rows, nextOffset: rows.length === MAX_ROWS ? a.offset + MAX_ROWS : null };
    }
}

class GetStoryArcs extends NovelTool<z.infer<typeof windowArg>> {
    readonly key = "get_story_arcs";
    readonly description = "อาร์คของเรื่อง พร้อมบทเริ่มและบทจบ (ถ้ามีการจำกัดขอบเขต จะเห็นเฉพาะอาร์คที่เริ่มแล้ว และบทจบที่เลยขอบเขตจะเป็นว่าง)";
    readonly input = windowArg;
    async run(_ctx: McpCtx, a: z.infer<typeof windowArg>, w: ReadWindow) {
        if (w.closed) return { arcs: [] };
        const rows = await mcpDb()
            .select({ id: storyArcs.id, title: storyArcs.title, order: storyArcs.orderIndex, startChapterId: storyArcs.startChapterId, endChapterId: storyArcs.endChapterId })
            .from(storyArcs)
            .where(eq(storyArcs.novelId, a.novelId))
            .orderBy(asc(storyArcs.orderIndex))
            .limit(MAX_ROWS);
        if (!isRestricted(w)) return { arcs: rows };
        const ids = new Set(await visibleChapterIds(a.novelId, w));
        return {
            arcs: rows
                .filter((r) => r.startChapterId && ids.has(r.startChapterId))
                .map((r) => ({ ...r, endChapterId: r.endChapterId && ids.has(r.endChapterId) ? r.endChapterId : null })),
        };
    }
}

export const MCP_TOOLS: McpTool<any, any>[] = [
    new ListNovels(), new ListChapters(), new ListPlotlines(), new GetPlotline(), new GetTimeline(), new GetStoryArcs(),
];
