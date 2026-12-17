/**
 * instance เดียวของ McpGateway — ต่อ auth/log จริงและลงทะเบียน tool ทั้งหมด
 * ไม่มี "use server"
 *
 * ปิดทั้งระบบฉุกเฉิน: ตั้ง env MCP_DISABLED=1 แล้ว redeploy (ทุก tool ตอบ 403 disabled)
 */
import { McpGateway } from "@/lib/mcp/gateway";
import { OutputGuard } from "@/lib/mcp/output-guard";
import { describeWindow } from "@/lib/mcp/read-window";
import { DbMcpAuth, DbMcpLog } from "./auth";
import { MCP_TOOLS } from "./tools";

export const mcpAuth = new DbMcpAuth();

export const mcpGateway = new McpGateway({
    // ไม่มี "prose" — ห้ามส่งเนื้อบท ถ้าจะเปิดต้องเพิ่มที่นี่ด้วยมือและทบทวนเรื่องลีลาก่อน
    allowed: ["plot", "world"],
    guard: new OutputGuard({ maxField: 300, caps: { summary: 800, title: 120, sceneTitle: 120, note: 400 } }),
    describeWindow,
    auth: mcpAuth,
    log: new DbMcpLog(),
    enabled: () => process.env.MCP_DISABLED !== "1",
});

for (const tool of MCP_TOOLS) mcpGateway.register(tool);
