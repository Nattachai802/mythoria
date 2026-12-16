/**
 * ทดสอบ MCP ทั้งสายโดยไม่ต้องเปิด dev server — เรียก route handler (app/api/mcp/route.ts) ตรง ๆ ด้วย Request จริง
 *
 *   npx esbuild scripts/mcp-e2e.ts --bundle --platform=node --format=cjs --packages=external --log-level=error | node - [novelId]
 *
 * ต่อ DB จริง (Neon) — สิ่งที่สคริปต์ทำกับข้อมูลจริง:
 *   - เปิดสวิตช์ externalReadEnabled ของ novel ที่เลือกชั่วคราว แล้ว "คืนค่าเดิม" ตอนจบ (finally)
 *   - เพิ่มแถว api_keys 1 แถว (หมดอายุใน 10 นาที) แล้ว revoke ตอนจบ
 *   - เพิ่มแถว mcp_usage_log ตามจำนวนการเรียก
 *   ไม่ลบ/ไม่แก้ข้อมูลอื่น · ไม่พิมพ์ key
 * ไม่ระบุ novelId = ใช้ novel ที่แก้ล่าสุดที่ไม่ได้อยู่ในถังขยะ
 */
import { and, desc, eq, isNull, sql } from "drizzle-orm";
import { db } from "@/db/drizzle";
import { apiKeys, mcpUsageLog, novels } from "@/db/schema";
import { generateApiKey, hashSecret } from "@/lib/api-key";
import { POST } from "@/app/api/mcp/route";

let bad = 0;
const ok = (m: string) => console.log(`✓ ${m}`);
const no = (m: string) => { bad++; console.log(`✗ ${m}`); };
const check = (cond: unknown, m: string) => (cond ? ok(m) : no(m));

async function rpc(key: string | null, method: string, params: unknown = {}, id = 1) {
    const headers: Record<string, string> = { "content-type": "application/json", accept: "application/json, text/event-stream" };
    if (key) headers.authorization = `Bearer ${key}`;
    const res = await POST(new Request("http://localhost/api/mcp", { method: "POST", headers, body: JSON.stringify({ jsonrpc: "2.0", id, method, params }) }));
    const text = await res.text();
    let body: any = null;
    try {
        const data = text.split("\n").filter((l) => l.startsWith("data:")).pop();
        body = JSON.parse(data ? data.slice(5).trim() : text);
    } catch { /* ปล่อย body = null */ }
    return { status: res.status, body, text };
}

/** เรียก tool แล้วแกะผลลัพธ์ */
async function call(key: string, name: string, args: unknown = {}) {
    const r = await rpc(key, "tools/call", { name, arguments: args }, 2);
    const result = r.body?.result;
    const txt: string = result?.content?.[0]?.text ?? "";
    let data: any = null;
    if (!result?.isError) { try { data = JSON.parse(txt); } catch { /* */ } }
    return { status: r.status, isError: !!result?.isError, txt, data, raw: r.text };
}

async function main() {
    if ((process.env.API_KEY_PEPPER ?? "").length < 32) return no("API_KEY_PEPPER ไม่ได้ตั้งหรือสั้นกว่า 32 ตัว");
    if (!process.env.MCP_DATABASE_URL) return no("ไม่มี MCP_DATABASE_URL");

    const wanted = process.argv[2];
    const [novel] = await db
        .select({ id: novels.id, title: novels.title, userId: novels.userId, flag: novels.externalReadEnabled })
        .from(novels)
        .where(wanted ? eq(novels.id, wanted) : isNull(novels.deletedAt))
        .orderBy(desc(novels.updatedAt))
        .limit(1);
    if (!novel) return no("ไม่พบ novel");
    console.log(`novel ที่ใช้ทดสอบ: "${novel.title}" (สวิตช์เดิม = ${novel.flag}) — จะคืนค่าเดิมตอนจบ\n`);

    const k = generateApiKey();
    await db.insert(apiKeys).values({
        id: k.id, userId: novel.userId, name: "e2e-temp",
        keyHash: hashSecret(k.secret, process.env.API_KEY_PEPPER!),
        novelIds: [novel.id], scopes: ["plot:read"], expiresAt: new Date(Date.now() + 10 * 60_000),
    });

    try {
        await db.update(novels).set({ externalReadEnabled: true }).where(eq(novels.id, novel.id));

        console.log("— ด่านก่อนเข้า —");
        const anon = await rpc(null, "tools/list");
        check(anon.status === 401, "ไม่มี key → 401");
        const wrong = await rpc("myth_AAAAAAAA_0123456789012345678901234567890123456789012", "tools/list");
        check(wrong.status === 401, "key ปลอมรูปถูก → 401");
        const qs = await POST(new Request("http://localhost/api/mcp?api_key=x", { method: "POST", headers: { "content-type": "application/json" }, body: "{}" }));
        check(qs.status === 400, "key ใน query string → 400");

        console.log("\n— โปรโตคอล —");
        const init = await rpc(k.display, "initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "e2e", version: "0" } });
        check(init.status === 200 && init.body?.result, `initialize (status ${init.status})`);
        if (!init.body?.result) console.log("   ตอบกลับ:", init.text.slice(0, 300));
        const list = await rpc(k.display, "tools/list");
        const names: string[] = (list.body?.result?.tools ?? []).map((t: any) => t.name);
        check(names.length === 6, `tools/list ได้ ${names.length} ตัว: ${names.join(", ")}`);
        if (!names.length) console.log("   ตอบกลับ:", list.text.slice(0, 300));
        check(!names.some((n) => /chapter_text|get_chapter$|content|prose/.test(n)), "ไม่มี tool ที่ส่งเนื้อบท");

        console.log("\n— เรียก tool —");
        const ln = await call(k.display, "list_novels");
        check(ln.data?.novels?.some((n: any) => n.id === novel.id), "list_novels เห็น novel ที่เปิดสวิตช์");
        const chs = await call(k.display, "list_chapters", { novelId: novel.id });
        check(!chs.isError && Array.isArray(chs.data?.chapters), `list_chapters (${chs.data?.chapters?.length ?? "?"} บท)`);
        check(!/"content"|"plainText"|"plain_text"/.test(chs.txt), "ผล list_chapters ไม่มี field เนื้อบท");
        const pls = await call(k.display, "list_plotlines", { novelId: novel.id });
        check(!pls.isError && Array.isArray(pls.data?.plotlines), `list_plotlines (${pls.data?.plotlines?.length ?? "?"} ปม)`);
        const tl = await call(k.display, "get_timeline", { novelId: novel.id });
        check(!tl.isError && Array.isArray(tl.data?.scenes), `get_timeline (${tl.data?.scenes?.length ?? "?"} ฉาก)`);
        check(!/canvas|relatedCharacter/i.test(tl.txt), "ผล get_timeline ไม่มี canvasData");
        const arcs = await call(k.display, "get_story_arcs", { novelId: novel.id });
        check(!arcs.isError && Array.isArray(arcs.data?.arcs), `get_story_arcs (${arcs.data?.arcs?.length ?? "?"} อาร์ค)`);
        const first = pls.data?.plotlines?.[0];
        if (first) {
            const gp = await call(k.display, "get_plotline", { novelId: novel.id, threadId: first.id });
            check(!gp.isError && gp.data?.plotline?.id === first.id, "get_plotline ปมแรก");
        } else console.log("• ข้าม get_plotline (novel นี้ไม่มีปม)");

        console.log("\n— ด่านสิทธิ์ —");
        const other = await call(k.display, "list_chapters", { novelId: "not-in-key" });
        check(other.isError && /novel/.test(other.txt), `novel นอก key → ถูกปฏิเสธ (${other.txt.slice(0, 40)})`);
        const badArgs = await call(k.display, "list_chapters", {});
        check(badArgs.isError, "args ขาด → ถูกปฏิเสธ");

        await db.update(novels).set({ externalReadEnabled: false }).where(eq(novels.id, novel.id));
        const off = await call(k.display, "list_chapters", { novelId: novel.id });
        check(off.isError && /novel/.test(off.txt), "ปิดสวิตช์ novel แล้ว → อ่านไม่ได้ทันที");

        await db.update(apiKeys).set({ revokedAt: new Date() }).where(eq(apiKeys.id, k.id));
        await db.update(novels).set({ externalReadEnabled: true }).where(eq(novels.id, novel.id));
        const rev = await rpc(k.display, "tools/list");
        check(rev.status === 401, "revoke key แล้ว → 401 ทันที");

        console.log("\n— log —");
        const [{ n }] = await db.select({ n: sql<number>`count(*)::int` }).from(mcpUsageLog).where(eq(mcpUsageLog.keyId, k.id));
        // 5 สำเร็จ + novel นอก key + สวิตช์ปิด = 7 (args ขาดถูก SDK ปฏิเสธก่อนถึง gateway จึงไม่มี log)
        check(n === 7, `mcp_usage_log บันทึกการเรียกของ key นี้ ${n} แถว (ควรเป็น 7)`);
    } finally {
        await db.update(apiKeys).set({ revokedAt: new Date() }).where(and(eq(apiKeys.id, k.id), isNull(apiKeys.revokedAt)));
        await db.update(novels).set({ externalReadEnabled: novel.flag }).where(eq(novels.id, novel.id));
        console.log(`\n(คืนสวิตช์ novel เป็น ${novel.flag} และ revoke key ทดสอบแล้ว)`);
    }
}

main()
    .catch((e) => { bad++; console.error("✗ สคริปต์พัง:", e); })
    .finally(() => {
        console.log(bad === 0 ? "\n✓ ผ่านทั้งหมด" : `\n✗ ไม่ผ่าน ${bad} ข้อ`);
        process.exit(bad === 0 ? 0 : 1);
    });
