/**
 * Tool ชุดแรกของ MCP — "ปรึกษาพล็อต" เท่านั้น ไม่มีเนื้อบท (chapters.content / plain_text ไม่อยู่ใน query
 * และ role mcp_reader ก็อ่านไม่ได้ — ดู scripts/mcp-role-check.ts)
 *
 * ทุก tool: อ่านอย่างเดียว · ระบุ column ทุก query · ไม่มี "use server"
 * เพิ่ม tool ใหม่ = คลาสลูกของ McpTool แล้วเพิ่มใน MCP_TOOLS ท้ายไฟล์
 */
import { and, asc, eq, inArray, isNull, or } from "drizzle-orm";
import { z } from "zod";
import {
    chapters, novels, plotThreadBeats, plotThreadLinks, plotThreadPoints, plotThreads, storyArcs, timelineEvents,
} from "@/db/schema";
import { McpTool, type DataClass, type McpCtx } from "@/lib/mcp/tool";
import { mcpDb } from "./db";

const SCOPE = "plot:read";
const MAX_ROWS = 200;
const novelArg = z.object({ novelId: z.string().min(1).describe("id ของ novel (ได้จาก list_novels)") });

abstract class PlotTool<A> extends McpTool<A, unknown> {
    readonly scope = SCOPE;
    readonly dataClass: DataClass = "plot";
}

abstract class NovelTool<A extends { novelId: string }> extends PlotTool<A> {
    override novelId(a: A) {
        return a.novelId;
    }
}

class ListNovels extends PlotTool<Record<string, never>> {
    readonly key = "list_novels";
    readonly description = "รายการ novel ที่เปิดให้ AI ภายนอกอ่านได้และอยู่ใน key นี้ — เรียกอันนี้ก่อนเสมอเพื่อเอา id ไปใช้กับ tool อื่น";
    readonly input = z.object({}) as unknown as z.ZodType<Record<string, never>>;
    async run(ctx: McpCtx) {
        if (!ctx.novelIds.length) return { novels: [] };
        const rows = await mcpDb()
            .select({ id: novels.id, title: novels.title })
            .from(novels)
            .where(and(inArray(novels.id, ctx.novelIds), eq(novels.userId, ctx.userId), eq(novels.externalReadEnabled, true), isNull(novels.deletedAt)));
        return { novels: rows };
    }
}

class ListChapters extends NovelTool<{ novelId: string }> {
    readonly key = "list_chapters";
    readonly description = "ลำดับบทพร้อมชื่อและสรุปสั้น ๆ ของ novel (ไม่มีเนื้อบท)";
    readonly input = novelArg;
    async run(_ctx: McpCtx, a: { novelId: string }) {
        const rows = await mcpDb()
            .select({ id: chapters.id, order: chapters.orderIndex, title: chapters.title, summary: chapters.summary, wordCount: chapters.wordCount, status: chapters.status })
            .from(chapters)
            .where(and(eq(chapters.novelId, a.novelId), isNull(chapters.deletedAt)))
            .orderBy(asc(chapters.orderIndex))
            .limit(MAX_ROWS);
        return { chapters: rows, truncated: rows.length === MAX_ROWS };
    }
}

class ListPlotlines extends NovelTool<{ novelId: string }> {
    readonly key = "list_plotlines";
    readonly description = "ปม/เส้นเรื่อง (plot threads) ของ novel พร้อมชนิด สถานะ ความสำคัญ คำอธิบาย และประเด็นที่ต้องคลี่ — ใช้ get_plotline เพื่อดูจุดหว่าน/ย้ำ/เฉลยของปมเดียว";
    readonly input = novelArg;
    async run(_ctx: McpCtx, a: { novelId: string }) {
        const db = mcpDb();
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

class GetPlotline extends NovelTool<{ novelId: string; threadId: string }> {
    readonly key = "get_plotline";
    readonly description = "ปมเดียวแบบละเอียด: ประเด็น, จุดสัมผัสกับฉาก (หว่าน seed / ย้ำ reinforce / เฉลย payoff) พร้อมความตึง และปมที่เกี่ยวข้อง";
    readonly input = novelArg.extend({ threadId: z.string().min(1).describe("id ของปม (ได้จาก list_plotlines)") });
    async run(_ctx: McpCtx, a: { novelId: string; threadId: string }) {
        const db = mcpDb();
        const [thread] = await db
            .select({ id: plotThreads.id, title: plotThreads.title, type: plotThreads.type, status: plotThreads.status, importance: plotThreads.importance, summary: plotThreads.summary, note: plotThreads.note })
            .from(plotThreads)
            .where(and(eq(plotThreads.id, a.threadId), eq(plotThreads.novelId, a.novelId)))
            .limit(1);
        if (!thread) throw new Error("not found");

        const [points, beats, links] = await Promise.all([
            db.select({ id: plotThreadPoints.id, text: plotThreadPoints.text, status: plotThreadPoints.status })
                .from(plotThreadPoints).where(eq(plotThreadPoints.threadId, thread.id)).orderBy(asc(plotThreadPoints.orderIndex)),
            db.select({
                role: plotThreadBeats.role, tension: plotThreadBeats.tension, note: plotThreadBeats.note, pointId: plotThreadBeats.pointId,
                sceneId: timelineEvents.id, sceneTitle: timelineEvents.title, sceneOrder: timelineEvents.orderIndex, chapterId: timelineEvents.relatedChapterId,
            })
                .from(plotThreadBeats)
                .innerJoin(timelineEvents, eq(plotThreadBeats.eventId, timelineEvents.id))
                .where(and(eq(plotThreadBeats.threadId, thread.id), eq(timelineEvents.novelId, a.novelId)))
                .orderBy(asc(timelineEvents.orderIndex), asc(plotThreadBeats.orderIndex)).limit(MAX_ROWS),
            db.select({ from: plotThreadLinks.fromThreadId, to: plotThreadLinks.toThreadId, kind: plotThreadLinks.kind })
                .from(plotThreadLinks).where(or(eq(plotThreadLinks.fromThreadId, thread.id), eq(plotThreadLinks.toThreadId, thread.id))),
        ]);

        // ชื่อของปมที่ผูกกัน (จำกัดอยู่ใน novel เดียวกัน)
        const otherIds = [...new Set(links.flatMap((l) => [l.from, l.to]).filter((id) => id !== thread.id))];
        const others = otherIds.length
            ? await db.select({ id: plotThreads.id, title: plotThreads.title }).from(plotThreads).where(and(inArray(plotThreads.id, otherIds), eq(plotThreads.novelId, a.novelId)))
            : [];
        const title = (id: string) => others.find((o) => o.id === id)?.title ?? null;
        return {
            plotline: thread,
            points,
            touches: beats,
            links: links.map((l) => ({ kind: l.kind, direction: l.from === thread.id ? "ปมนี้ → ปมอื่น" : "ปมอื่น → ปมนี้", otherId: l.from === thread.id ? l.to : l.from, otherTitle: title(l.from === thread.id ? l.to : l.from) })),
        };
    }
}

class GetTimeline extends NovelTool<{ novelId: string; chapterId?: string; offset: number }> {
    readonly key = "get_timeline";
    readonly description = `ฉากตามลำดับ: ชื่อ ประเภท โทน เป้าหมาย/อุปสรรค/ผล จังหวะ และเหตุ-ผล (therefore/but) — กรองตามบทได้ด้วย chapterId · คืนสูงสุด ${MAX_ROWS} ฉากต่อครั้ง ใช้ offset เลื่อนหน้า`;
    readonly input = novelArg.extend({
        chapterId: z.string().optional().describe("เฉพาะฉากของบทนี้ (ได้จาก list_chapters)"),
        offset: z.number().int().min(0).default(0),
    });
    async run(_ctx: McpCtx, a: { novelId: string; chapterId?: string; offset: number }) {
        const rows = await mcpDb()
            .select({
                id: timelineEvents.id, order: timelineEvents.orderIndex, title: timelineEvents.title, description: timelineEvents.description,
                chapterId: timelineEvents.relatedChapterId, eventType: timelineEvents.eventType, plotStatus: timelineEvents.plotStatus,
                sceneType: timelineEvents.sceneType, tone: timelineEvents.sceneTone, goal: timelineEvents.sceneGoal,
                conflict: timelineEvents.sceneConflict, outcome: timelineEvents.sceneOutcome, valueShift: timelineEvents.valueShift,
                pacing: timelineEvents.pacing, causeKind: timelineEvents.causeKind, causeNote: timelineEvents.causeNote,
            })
            .from(timelineEvents)
            .where(and(eq(timelineEvents.novelId, a.novelId), a.chapterId ? eq(timelineEvents.relatedChapterId, a.chapterId) : undefined))
            .orderBy(asc(timelineEvents.orderIndex))
            .limit(MAX_ROWS)
            .offset(a.offset);
        return { scenes: rows, nextOffset: rows.length === MAX_ROWS ? a.offset + MAX_ROWS : null };
    }
}

class GetStoryArcs extends NovelTool<{ novelId: string }> {
    readonly key = "get_story_arcs";
    readonly description = "อาร์คของเรื่อง พร้อมบทเริ่มและบทจบ";
    readonly input = novelArg;
    async run(_ctx: McpCtx, a: { novelId: string }) {
        const rows = await mcpDb()
            .select({ id: storyArcs.id, title: storyArcs.title, order: storyArcs.orderIndex, startChapterId: storyArcs.startChapterId, endChapterId: storyArcs.endChapterId })
            .from(storyArcs)
            .where(eq(storyArcs.novelId, a.novelId))
            .orderBy(asc(storyArcs.orderIndex))
            .limit(MAX_ROWS);
        return { arcs: rows };
    }
}

export const MCP_TOOLS: McpTool<any, any>[] = [
    new ListNovels(), new ListChapters(), new ListPlotlines(), new GetPlotline(), new GetTimeline(), new GetStoryArcs(),
];
