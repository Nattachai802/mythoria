/**
 * ยืนยันตัวตน API key ของ MCP + log การเข้าถึง
 * ไม่มี "use server" — ฟังก์ชันในไฟล์นี้ต้องไม่กลายเป็น server action ที่ client เรียกได้
 *
 * api_keys / mcp_usage_log ใช้ db หลัก (ต้องเขียน lastUsedAt และ log — mcp_reader เขียนไม่ได้และอ่าน api_keys ไม่ได้)
 * ส่วนเช็คสวิตช์ novel ใช้ db read-only
 */
import { and, eq, isNull } from "drizzle-orm";
import { db } from "@/db/drizzle";
import { apiKeys, mcpUsageLog, novels } from "@/db/schema";
import { hashSecret, parseBearer, verifyHash } from "@/lib/api-key";
import type { McpAuth, McpLog, McpLogEntry } from "@/lib/mcp/gateway";
import type { McpCtx } from "@/lib/mcp/tool";
import type { ReadWindow } from "@/lib/mcp/read-window";
import { mcpDb } from "./db";
import { loadWindow } from "./window";

const TOUCH_EVERY_MS = 60_000;
const lastTouch = new Map<string, number>(); // keyId → เวลาที่เขียน lastUsedAt ล่าสุด (ต่อ instance)

export class DbMcpAuth implements McpAuth {
    async authenticate(authorization: string | null): Promise<McpCtx | null> {
        const bearer = parseBearer(authorization);
        if (!bearer) return null;

        const pepper = process.env.API_KEY_PEPPER;
        if (!pepper || pepper.length < 32) {
            console.error("[MCP] API_KEY_PEPPER ไม่ได้ตั้งหรือสั้นเกินไป — ปฏิเสธทุก request");
            return null; // ปิดไว้ก่อน ไม่ใช่เปิดโล่ง
        }
        const hash = hashSecret(bearer.secret, pepper); // คำนวณก่อนเสมอ เวลาไม่ต่างระหว่าง id มี/ไม่มี

        const [row] = await db.select().from(apiKeys).where(eq(apiKeys.id, bearer.id)).limit(1);
        if (!row || !verifyHash(hash, row.keyHash)) return null;
        if (row.revokedAt) return null;
        if (row.expiresAt && row.expiresAt.getTime() <= Date.now()) return null;

        const now = Date.now();
        if (now - (lastTouch.get(row.id) ?? 0) > TOUCH_EVERY_MS) {
            lastTouch.set(row.id, now);
            db.update(apiKeys).set({ lastUsedAt: new Date(now) }).where(eq(apiKeys.id, row.id)).catch(() => {});
        }
        return { userId: row.userId, keyId: row.id, novelIds: row.novelIds, scopes: row.scopes };
    }

    async canReadNovel(ctx: McpCtx, novelId: string): Promise<boolean> {
        const [n] = await mcpDb()
            .select({ id: novels.id })
            .from(novels)
            .where(and(eq(novels.id, novelId), eq(novels.userId, ctx.userId), eq(novels.externalReadEnabled, true), isNull(novels.deletedAt)))
            .limit(1);
        return !!n;
    }

    async resolveWindow(_ctx: McpCtx, novelId: string, requestedChapterId: string | null): Promise<ReadWindow | null> {
        return loadWindow(novelId, requestedChapterId);
    }
}

export class DbMcpLog implements McpLog {
    async write(e: McpLogEntry): Promise<void> {
        await db.insert(mcpUsageLog).values({
            keyId: e.keyId,
            userId: e.userId,
            tool: e.tool,
            novelId: e.novelId,
            costUnits: e.costUnits,
            ok: e.ok,
            blockReason: e.blockReason,
            latencyMs: e.latencyMs,
        });
    }
}
