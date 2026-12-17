/**
 * McpGateway — ประตูเดียวของทุก tool call (คู่ขนานกับ callAi ใน lib/ai-gateway.ts แต่แยกกัน:
 * MCP เป็นขาเข้า ไม่ได้เรียก LLM ของเรา)
 *
 * ลำดับ: หา tool → auth → scope → novel → kill switch → parse args → run → guard → log
 * pure module: auth / log ถูก inject เข้ามา จึงทดสอบได้โดยไม่มี DB (lib/mcp/mcp.check.ts)
 */
import type { DataClass, McpCtx, McpTool } from "./tool.ts";
import type { OutputGuard } from "./output-guard.ts";
import type { ReadWindow } from "./read-window.ts";

// ค่าเดียวกับ UNRESTRICTED / CLOSED ใน read-window.ts — ไม่ import เป็นค่า เพราะ tsc ห้าม import ".ts" ส่วน node (check) ต้องมี ".ts"
// (mcp.check.ts ยืนยันว่าตรงกัน)
const OPEN: ReadWindow = { mode: "all", closed: false, upTo: null };
const SHUT: ReadWindow = { mode: "all", closed: true, upTo: null };

export interface McpAuth {
    /** จาก header Authorization → ctx, ไม่ผ่าน (ไม่มี/ผิด/หมดอายุ/ถูก revoke) = null */
    authenticate(authorization: string | null): Promise<McpCtx | null>;
    /** novel นี้เปิดสิทธิ์อยู่ + เป็นของ user + ไม่ถูกลบ (ไม่ cache — revoke มีผลทันที) */
    canReadNovel(ctx: McpCtx, novelId: string): Promise<boolean>;
    /** เพดาน "ดูถึงตอนไหน" ของ novel (บวกที่ AI ขอแคบลง) · null = บทที่ AI ขอไม่มีอยู่ใน novel นี้ */
    resolveWindow(ctx: McpCtx, novelId: string, requestedChapterId: string | null): Promise<ReadWindow | null>;
}

export interface McpLogEntry {
    keyId: string;
    userId: string;
    tool: string;
    novelId: string | null;
    costUnits: number;
    ok: boolean;
    blockReason: string | null;
    latencyMs: number;
}

export interface McpLog {
    write(entry: McpLogEntry): Promise<void>;
}

export type McpResult =
    | { ok: true; data: unknown }
    | { ok: false; status: 400 | 401 | 403 | 404 | 500; code: string; message: string };

export interface McpGatewayDeps {
    /** ชนิดข้อมูลที่อนุญาตให้ส่งออก — ค่าเริ่มต้นของระบบคือ ["plot","world"] (ไม่มี "prose") */
    allowed: DataClass[];
    guard: OutputGuard;
    /** แปลงเพดานเป็นข้อความบอก AI (describeWindow จาก read-window.ts) — inject เพื่อเลี่ยง import ข้ามไฟล์แบบค่า */
    describeWindow: (w: ReadWindow) => unknown;
    auth: McpAuth;
    log: McpLog;
    /** kill switch ทีละ tool — ไม่ส่ง = เปิดหมด */
    enabled?: (toolKey: string) => boolean;
}

export class McpGateway {
    private readonly tools = new Map<string, McpTool<any, any>>();
    private readonly deps: McpGatewayDeps;

    constructor(deps: McpGatewayDeps) {
        this.deps = deps;
    }

    /** ชนิดข้อมูลไม่อยู่ใน allowed = throw ตั้งแต่เริ่มระบบ ไม่ใช่รอให้ผู้ใช้เจอ */
    register(tool: McpTool<any, any>): void {
        if (!this.deps.allowed.includes(tool.dataClass)) {
            throw new Error(`[MCP] ${tool.key}: dataClass "${tool.dataClass}" ไม่ได้รับอนุญาต (allowed: ${this.deps.allowed.join(", ")})`);
        }
        if (this.tools.has(tool.key)) throw new Error(`[MCP] tool ซ้ำ: ${tool.key}`);
        this.tools.set(tool.key, tool);
    }

    /** รายการ tool สำหรับ route ลงทะเบียนกับ MCP server */
    list(): McpTool<any, any>[] {
        return [...this.tools.values()];
    }

    async call(toolKey: string, authorization: string | null, rawArgs: unknown): Promise<McpResult> {
        const t0 = Date.now();
        const tool = this.tools.get(toolKey);
        if (!tool) return fail(404, "unknown_tool", "ไม่รู้จัก tool นี้");

        const ctx = await this.deps.auth.authenticate(authorization);
        if (!ctx) return fail(401, "unauthorized", "key ไม่ถูกต้อง หมดอายุ หรือถูกยกเลิก"); // ไม่รู้ว่าใคร → ไม่ log

        let novelId: string | null = null;
        const block = async (status: 400 | 403 | 500, code: string, message: string): Promise<McpResult> => {
            await this.log(ctx, tool, novelId, false, code, t0);
            return fail(status, code, message);
        };

        if (!ctx.scopes.includes(tool.scope)) return block(403, "scope", "key นี้ไม่มีสิทธิ์ใช้ tool นี้");
        if (this.deps.enabled && !this.deps.enabled(tool.key)) return block(403, "disabled", "tool นี้ถูกปิดอยู่");

        let args: unknown;
        try {
            args = tool.parse(rawArgs);
            novelId = tool.novelId(args);
        } catch {
            return block(400, "bad_args", "พารามิเตอร์ไม่ถูกต้อง");
        }

        if (novelId !== null) {
            const ok = ctx.novelIds.includes(novelId) && (await this.deps.auth.canReadNovel(ctx, novelId));
            if (!ok) return block(403, "novel", "ไม่มีสิทธิ์อ่าน novel นี้ (key ไม่ครอบคลุม หรือยังไม่ได้เปิดสวิตช์)");
        }

        // เพดานการอ่าน — คำนวณที่นี่จุดเดียว tool แค่รับไปใช้ (tool ที่ windowed แต่ไม่ผูก novel = ปิด ไม่เปิดโล่ง)
        let window: ReadWindow = OPEN;
        if (tool.windowed) {
            let w: ReadWindow | null = SHUT;
            try {
                if (novelId !== null) w = await this.deps.auth.resolveWindow(ctx, novelId, tool.upToChapterId(args));
            } catch {
                return block(500, "tool_error", "tool ทำงานไม่สำเร็จ");
            }
            if (w === null) return block(400, "bad_args", "ไม่พบบทที่ระบุใน upToChapterId");
            window = w;
        }

        let data: unknown;
        try {
            const raw = await tool.run(ctx, args, window);
            // ให้ AI รู้ว่าตัวเองเห็นถึงไหน — ใส่ก่อนผ่าน guard เพื่อให้ชื่อบทถูกล้างด้วย
            const withWindow = tool.windowed && raw && typeof raw === "object" && !Array.isArray(raw)
                ? { window: this.deps.describeWindow(window), ...(raw as object) }
                : raw;
            data = this.deps.guard.clean(withWindow);
        } catch {
            return block(500, "tool_error", "tool ทำงานไม่สำเร็จ"); // ไม่ส่งข้อความ error จริงออกไป
        }

        await this.log(ctx, tool, novelId, true, null, t0);
        return { ok: true, data };
    }

    /** best-effort — DB ล้มต้องไม่ทำให้ tool ล้ม (แบบ ai-gateway) */
    private async log(ctx: McpCtx, tool: McpTool<any, any>, novelId: string | null, ok: boolean, blockReason: string | null, t0: number) {
        try {
            await this.deps.log.write({
                keyId: ctx.keyId,
                userId: ctx.userId,
                tool: tool.key,
                // novelId ที่ agent ส่งมาแต่ไม่อยู่ใน key = ค่าที่ไม่ได้ผ่านการตรวจ (และ FK ใน DB จะ reject) → บันทึกเป็น null
                novelId: novelId !== null && ctx.novelIds.includes(novelId) ? novelId : null,
                costUnits: ok ? tool.costUnits : 0,
                ok,
                blockReason,
                latencyMs: Date.now() - t0,
            });
        } catch {
            /* ignore */
        }
    }
}

function fail(status: 400 | 401 | 403 | 404 | 500, code: string, message: string): McpResult {
    return { ok: false, status, code, message };
}
