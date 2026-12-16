import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { schema } from "@/db/schema";

/**
 * db client ของ MCP — ต่อด้วย role mcp_reader (MCP_DATABASE_URL) ที่มีสิทธิ์ SELECT เฉพาะ column ที่อนุญาต
 * ไม่มี chapters.content / plain_text — query ต้องระบุ column เสมอ (select() เปล่าจะโดน permission denied)
 *
 * สร้างตอนเรียกครั้งแรก ไม่ใช่ตอน import — ไม่งั้น next build ล้มถ้าไม่ได้ตั้ง env
 */
type DB = NodePgDatabase<typeof schema>;
const g = globalThis as unknown as { __mcpDb?: DB };

export function mcpDb(): DB {
    if (g.__mcpDb) return g.__mcpDb;
    const url = process.env.MCP_DATABASE_URL;
    if (!url) throw new Error("[MCP] ไม่ได้ตั้ง MCP_DATABASE_URL");
    g.__mcpDb = drizzle(new Pool({ connectionString: url, max: 5, idleTimeoutMillis: 30000, connectionTimeoutMillis: 5000 }), { schema });
    return g.__mcpDb;
}
