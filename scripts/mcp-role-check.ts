/**
 * ตรวจ role mcp_reader (T0.1) — ต่อด้วย MCP_DATABASE_URL จาก .env แล้วลองของที่ "ต้องได้" กับ "ต้องโดนห้าม"
 *
 *   node --experimental-strip-types scripts/mcp-role-check.ts
 *
 * ปลอดภัย: ไม่เขียนอะไร (คำสั่งเขียนทุกตัวมี WHERE false) และไม่พิมพ์ connection string
 * ผ่านทั้งหมด = exit 0 · มีข้อไหนไม่ผ่าน = exit 1
 */
import { config } from "dotenv";
import { Client } from "pg";

config({ path: ".env" });

const url = process.env.MCP_DATABASE_URL;
if (!url) {
    console.error("✗ ไม่พบ MCP_DATABASE_URL ใน .env");
    process.exit(1);
}

const client = new Client({ connectionString: url, connectionTimeoutMillis: 8000 });
let bad = 0;

function pass(msg: string) { console.log(`✓ ${msg}`); }
function fail(msg: string) { bad++; console.log(`✗ ${msg}`); }

/** ต้องอ่านได้ */
async function allow(label: string, sql: string) {
    try {
        await client.query(sql);
        pass(label);
    } catch (e: any) {
        if (e.code === "42703") fail(`${label} — ไม่มีคอลัมน์ (ยังไม่ได้รัน npm run db:push?): ${e.message}`);
        else fail(`${label} — ควรผ่านแต่ error: ${e.message}`);
    }
}

/** ต้องโดนห้าม (42501 = permission denied) */
async function deny(label: string, sql: string) {
    try {
        await client.query(sql);
        fail(`${label} — ทำได้! role กว้างเกินไป`);
    } catch (e: any) {
        if (e.code === "42501") pass(`${label} — ถูกห้ามตามต้องการ`);
        else fail(`${label} — error แต่ไม่ใช่ permission denied: [${e.code}] ${e.message}`);
    }
}

try {
    await client.connect();
} catch (e: any) {
    console.error(`✗ ต่อ DB ไม่ได้: ${e.message}`);
    process.exit(1);
}

const { rows } = await client.query("SELECT current_user AS u");
if (rows[0].u === "mcp_reader") pass("ต่อในชื่อ mcp_reader");
else fail(`ต่อในชื่อ "${rows[0].u}" — MCP_DATABASE_URL ไม่ได้ใช้ role mcp_reader!`);

console.log("\n— ต้องอ่านได้ —");
await allow("chapters (คอลัมน์ที่อนุญาต)", "SELECT id, title, summary, novel_id, order_index, word_count, status, deleted_at FROM chapters LIMIT 1");
await allow("novels (คอลัมน์ที่อนุญาต รวมขอบเขตการอ่าน)", "SELECT id, title, user_id, deleted_at, external_read_enabled, external_read_mode, external_read_chapter_id FROM novels LIMIT 1");
for (const t of ["timeline_events", "plot_threads", "plot_thread_points", "plot_thread_links", "plot_thread_beats", "story_arcs", "plot_recaps"]) {
    await allow(t, `SELECT * FROM ${t} LIMIT 1`);
}

console.log("\n— ต้องโดนห้าม (เนื้อบท) —");
await deny("chapters.content", "SELECT content FROM chapters LIMIT 1");
await deny("chapters.plain_text", "SELECT plain_text FROM chapters LIMIT 1");
await deny("chapters SELECT *", "SELECT * FROM chapters LIMIT 1");

console.log("\n— ต้องโดนห้าม (ตารางอื่น) —");
await deny("novels SELECT * (คอลัมน์นอกรายการ)", "SELECT * FROM novels LIMIT 1");
await deny('"user"', 'SELECT id FROM "user" LIMIT 1');
await deny("session", "SELECT id FROM session LIMIT 1");
await deny("drive_credentials", "SELECT * FROM drive_credentials LIMIT 1");
await deny("api_keys", "SELECT id FROM api_keys LIMIT 1");
await deny("notes", "SELECT * FROM notes LIMIT 1");

console.log("\n— ต้องโดนห้าม (เขียน/ลบ — WHERE false ไม่แตะข้อมูลจริง) —");
await deny("UPDATE novels", "UPDATE novels SET title = title WHERE false");
await deny("DELETE plot_threads", "DELETE FROM plot_threads WHERE false");
await deny("INSERT story_arcs", "INSERT INTO story_arcs (id, novel_id, title) SELECT 'x', 'x', 'x' WHERE false");

console.log("\n— สิทธิ์พิเศษ —");
const priv = await client.query(
    "SELECT pg_has_role(current_user,'neon_superuser','member') AS su, pg_has_role(current_user,'pg_read_all_data','member') AS ra",
);
if (priv.rows[0].su === false && priv.rows[0].ra === false) pass("ไม่ได้เป็นสมาชิก neon_superuser / pg_read_all_data");
else fail(`role มีสิทธิ์พิเศษ: neon_superuser=${priv.rows[0].su} pg_read_all_data=${priv.rows[0].ra}`);

await client.end();
console.log(bad === 0 ? "\n✓ ผ่านทั้งหมด — role ใช้งานได้" : `\n✗ ไม่ผ่าน ${bad} ข้อ — อย่าเพิ่งใช้ role นี้`);
process.exit(bad === 0 ? 0 : 1);
