/**
 * MCP Key CLI — จัดการ API key ของ MCP และสวิตช์ novel จาก terminal (ใช้คนเดียวก่อนมีหน้า settings)
 * -----------------------------------------------------------------------------------------
 *   npm run mcp novels                         รายการ novel + สวิตช์ "AI ภายนอกอ่านได้"
 *   npm run mcp enable <novelId> [all|written|chapter:<chapterId>]   เปิดสวิตช์ novel + ขอบเขต "AI ดูถึงตอนไหน" (ไม่ระบุ = คงเดิม)
 *   npm run mcp disable <novelId>              ปิดสวิตช์ novel (มีผลทันที)
 *   npm run mcp create <ชื่อ> <novelId[,id…]> [วัน=90]   สร้าง key (0 = ไม่หมดอายุ) — แสดงตัวจริงครั้งเดียว
 *   npm run mcp list                           key ทั้งหมด (ไม่แสดงตัวจริง — เก็บแค่ hash)
 *   npm run mcp revoke <keyId>                 ถอน key (ใช้ไม่ได้ทันที) — ไม่ลบแถว
 *   npm run mcp log [N]                        การเข้าถึงล่าสุด N แถว (default 20)
 *
 * ไม่มีคำสั่งลบข้อมูล · key ต้องผูก novel ที่เป็นของ user เดียวกันและยังไม่อยู่ในถังขยะ
 */
import { config } from "dotenv";
import { Client } from "pg";
import { generateApiKey, hashSecret } from "../lib/api-key.ts";

config({ path: ".env", quiet: true });

const connectionString = process.env.DB_TARGET === "local"
    ? process.env.LOCAL_DATABASE_URL
    : (process.env.NEON_DATABASE_URL || process.env.DATABASE_URL);
if (!connectionString) {
    console.error("ไม่พบ connection string ใน .env (NEON_DATABASE_URL หรือ DATABASE_URL)");
    process.exit(1);
}

const [cmd, a, b, c] = process.argv.slice(2);

function fail(msg: string): never {
    console.error(`✗ ${msg}`);
    process.exit(1);
}

const when = (d: Date | null) => (d ? d.toISOString().slice(0, 16).replace("T", " ") : "-");

const client = new Client({ connectionString });
await client.connect();

try {
    switch (cmd) {
        case "novels": {
            const { rows } = await client.query(
                `SELECT id, title, external_read_enabled AS on, external_read_mode AS mode, external_read_chapter_id AS chapter
                 FROM novels WHERE deleted_at IS NULL ORDER BY updated_at DESC`,
            );
            console.table(rows.map((r) => ({
                id: r.id, title: r.title, "AI อ่านได้": r.on ? "✓ เปิด" : "-",
                "ดูถึงตอนไหน": r.mode === "chapter" ? `ถึงบท ${r.chapter ?? "(บทถูกลบ → ไม่เห็นอะไร)"}` : r.mode === "written" ? "เท่าที่เขียนแล้ว" : "ทั้งเรื่อง",
            })));
            break;
        }

        case "enable":
        case "disable": {
            if (!a) fail(`ใช้: npm run mcp ${cmd} <novelId> [all|written|chapter:<chapterId>]`);
            // ขอบเขต "ดูถึงตอนไหน" (ไม่ระบุ = คงค่าเดิม)
            let mode: string | null = null;
            let chapterId: string | null = null;
            if (b) {
                const [m, ch] = b.split(":");
                if (!["all", "written", "chapter"].includes(m)) fail("ขอบเขตต้องเป็น all | written | chapter:<chapterId>");
                if (m === "chapter") {
                    if (!ch) fail("ระบุ chapter:<chapterId>");
                    const ok = await client.query(`SELECT 1 FROM chapters WHERE id = $1 AND novel_id = $2 AND deleted_at IS NULL`, [ch, a]);
                    if (!ok.rowCount) fail("ไม่พบบทนี้ในนิยายเรื่องนี้");
                    chapterId = ch;
                }
                mode = m;
            }
            const { rows } = await client.query(
                `UPDATE novels SET external_read_enabled = $2,
                        external_read_mode = COALESCE($3::text, external_read_mode),
                        external_read_chapter_id = CASE WHEN $3::text IS NULL THEN external_read_chapter_id ELSE $4::text END
                 WHERE id = $1 AND deleted_at IS NULL RETURNING title, external_read_mode AS mode`,
                [a, cmd === "enable", mode, chapterId],
            );
            if (!rows.length) fail("ไม่พบ novel นี้ (หรืออยู่ในถังขยะ)");
            console.log(`✓ "${rows[0].title}" — ${cmd === "enable" ? `เปิดให้ AI ภายนอกอ่านข้อมูลพล็อตได้แล้ว (ขอบเขต: ${rows[0].mode}) ผ่าน key ที่ครอบคลุม novel นี้เท่านั้น` : "ปิดแล้ว key ใดก็อ่านไม่ได้ทันที"}`);
            break;
        }

        case "create": {
            if (!a || !b) fail("ใช้: npm run mcp create <ชื่อ> <novelId[,novelId…]> [วัน=90]");
            const days = c === undefined ? 90 : Number(c);
            if (!Number.isFinite(days) || days < 0) fail("จำนวนวันต้องเป็นตัวเลข ≥ 0 (0 = ไม่หมดอายุ)");
            const pepper = process.env.API_KEY_PEPPER;
            if (!pepper || pepper.length < 32) fail("API_KEY_PEPPER ไม่ได้ตั้งหรือสั้นกว่า 32 ตัว");

            const ids = [...new Set(b.split(",").map((s) => s.trim()).filter(Boolean))];
            const { rows } = await client.query(
                `SELECT id, title, user_id, external_read_enabled AS on FROM novels WHERE id = ANY($1) AND deleted_at IS NULL`,
                [ids],
            );
            const missing = ids.filter((id) => !rows.some((r) => r.id === id));
            if (missing.length) fail(`ไม่พบ novel: ${missing.join(", ")}`);
            const owners = new Set(rows.map((r) => r.user_id));
            if (owners.size !== 1) fail("novel ทุกเรื่องใน key เดียวต้องเป็นของเจ้าของคนเดียวกัน");

            const k = generateApiKey();
            await client.query(
                `INSERT INTO api_keys (id, user_id, name, key_hash, novel_ids, scopes, expires_at)
                 VALUES ($1, $2, $3, $4, $5::jsonb, $6::jsonb, $7)`,
                [k.id, rows[0].user_id, a, hashSecret(k.secret, pepper), JSON.stringify(ids), JSON.stringify(["plot:read"]),
                    days === 0 ? null : new Date(Date.now() + days * 86_400_000)],
            );
            console.log(`✓ สร้าง key แล้ว  id: ${k.id}  ชื่อ: ${a}  หมดอายุ: ${days === 0 ? "ไม่หมดอายุ" : `${days} วัน`}`);
            console.log("  ครอบคลุม:", rows.map((r) => `"${r.title}"${r.on ? "" : " (สวิตช์ยังปิด → ต้อง npm run mcp enable " + r.id + ")"}`).join(", "));
            console.log("\n  KEY (แสดงครั้งเดียว — เก็บไว้ที่ password manager อย่า commit/แชร์):\n");
            console.log(`  ${k.display}\n`);
            console.log("  ใช้กับ Claude Code (PowerShell):");
            console.log(`  claude mcp add-json mythoria '{"type":"http","url":"<URL ของเว็บ>/api/mcp","headers":{"Authorization":"Bearer ${k.display}"}}'`);
            break;
        }

        case "list": {
            const { rows } = await client.query(
                `SELECT id, name, jsonb_array_length(novel_ids) AS novels, expires_at, revoked_at, last_used_at, created_at FROM api_keys ORDER BY created_at DESC`,
            );
            console.table(rows.map((r) => ({
                id: r.id, ชื่อ: r.name, novel: r.novels,
                สถานะ: r.revoked_at ? "ถอนแล้ว" : r.expires_at && r.expires_at < new Date() ? "หมดอายุ" : "ใช้ได้",
                หมดอายุ: when(r.expires_at), ใช้ล่าสุด: when(r.last_used_at), สร้างเมื่อ: when(r.created_at),
            })));
            break;
        }

        case "revoke": {
            if (!a) fail("ใช้: npm run mcp revoke <keyId>");
            const { rows } = await client.query(
                `UPDATE api_keys SET revoked_at = now() WHERE id = $1 AND revoked_at IS NULL RETURNING name`,
                [a],
            );
            if (!rows.length) fail("ไม่พบ key นี้ หรือถูกถอนไปแล้ว");
            console.log(`✓ ถอน key "${rows[0].name}" แล้ว — ใช้ไม่ได้ทันที`);
            break;
        }

        case "log": {
            const n = Math.min(Number(a) || 20, 200);
            const { rows } = await client.query(
                `SELECT l.created_at, k.name AS key, l.tool, n.title AS novel, l.ok, l.block_reason, l.latency_ms
                 FROM mcp_usage_log l
                 LEFT JOIN api_keys k ON k.id = l.key_id
                 LEFT JOIN novels n ON n.id = l.novel_id
                 ORDER BY l.created_at DESC LIMIT $1`,
                [n],
            );
            console.table(rows.map((r) => ({
                เวลา: when(r.created_at), key: r.key, tool: r.tool, novel: r.novel, ผล: r.ok ? "ok" : `✗ ${r.block_reason}`, ms: r.latency_ms,
            })));
            break;
        }

        default:
            console.log("คำสั่ง: novels | enable <novelId> | disable <novelId> | create <ชื่อ> <novelId,…> [วัน] | list | revoke <keyId> | log [N]");
            process.exitCode = cmd ? 1 : 0;
    }
} finally {
    await client.end();
}
