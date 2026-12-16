import assert from "node:assert/strict";
import { z } from "zod";
import { McpTool, type DataClass, type McpCtx } from "./tool.ts";
import { OutputGuard } from "./output-guard.ts";
import { McpGateway, type McpLogEntry } from "./gateway.ts";

// ── OutputGuard ──
const g = new OutputGuard({ maxField: 50, caps: { summary: 10 } });
assert.equal(g.text("ดู ![x](http://evil.com/?q=secret) นี่"), "ดู  นี่"); // รูป markdown ถูกตัด
assert.equal(g.text("อ่าน [บทที่ 1](http://a.b/c) ต่อ"), "อ่าน บทที่ 1 ต่อ"); // ลิงก์เหลือแต่ข้อความ
assert.equal(g.text("ไป https://evil.com/x?d=1 แล้ว"), "ไป  แล้ว"); // URL เปล่า
assert.equal(g.text("a<script>alert(1)</script>b"), "aalert(1)b"); // แท็ก HTML
assert.equal(g.text("ถ้า a < b และ c > d"), "ถ้า a < b และ c > d"); // เครื่องหมายเปรียบเทียบไม่โดนตัด
assert.equal(g.text("ab​c‮d\u0000e"), "abcde"); // zero-width / bidi / ควบคุม
assert.equal(g.text("บรรทัด1\nบรรทัด2\tx"), "บรรทัด1\nบรรทัด2\tx"); // เก็บ \n \t
assert.equal(g.text("x".repeat(80)), "x".repeat(50) + "…"); // เพดาน
assert.ok(!/[\uD800-\uDBFF]…$/.test(g.text("😀".repeat(40)))); // ไม่ตัดกลาง surrogate

const input = { title: "ชื่อ", summary: "0123456789ABC", tags: ["![i](http://x)ok"], n: 3, nested: { u: "http://a.b" } };
const frozen = JSON.stringify(input);
assert.deepEqual(g.clean(input), { title: "ชื่อ", summary: "0123456789…", tags: ["ok"], n: 3, nested: { u: "" } });
assert.equal(JSON.stringify(input), frozen); // ไม่แก้ของเดิม
const proto = JSON.parse('{"__proto__":{"x":1},"a":"b"}');
assert.equal(Object.getPrototypeOf(g.clean(proto)), Object.prototype); // __proto__ ไม่ทำให้ prototype เปลี่ยน

// ── Gateway ──
class EchoTool extends McpTool<{ novelId?: string; text?: string }, { text: string }> {
    readonly key = "echo";
    readonly description = "test";
    readonly scope = "plot:read";
    readonly dataClass: DataClass = "plot";
    override readonly costUnits = 2;
    readonly input = z.object({ novelId: z.string().optional(), text: z.string().optional() });
    override novelId(a: { novelId?: string }) {
        return a.novelId ?? null;
    }
    async run(_ctx: McpCtx, a: { text?: string }) {
        if (a.text === "boom") throw new Error("SECRET-DB-ERROR");
        return { text: a.text ?? "" };
    }
}
class ProseTool extends EchoTool {
    override readonly key = "prose";
    override readonly dataClass: DataClass = "prose";
}

const ctx: McpCtx = { userId: "u1", keyId: "k1", novelIds: ["n1", "n2"], scopes: ["plot:read"] };
const logs: McpLogEntry[] = [];
let logBroken = false;
let off = false;
const build = () =>
    new McpGateway({
        allowed: ["plot", "world"],
        guard: new OutputGuard({ maxField: 40 }),
        auth: {
            authenticate: async (h) => (h === "Bearer good" ? ctx : null),
            canReadNovel: async (_c, id) => id === "n1", // n2 อยู่ใน key แต่ยังไม่เปิดสวิตช์
        },
        log: { write: async (e) => { if (logBroken) throw new Error("db down"); logs.push(e); } },
        enabled: () => !off,
    });
const gw = build();
gw.register(new EchoTool());

// กฎ "ไม่ส่งเนื้อบท": tool ชนิด prose ลงทะเบียนไม่ได้ / ลงซ้ำไม่ได้
assert.throws(() => gw.register(new ProseTool()), /prose/);
assert.throws(() => gw.register(new EchoTool()), /ซ้ำ/);

const fails = async (auth: string | null, tool: string, args: unknown, status: number, code: string) => {
    const r = await gw.call(tool, auth, args);
    assert.ok(!r.ok && r.status === status && r.code === code, `${tool} ${JSON.stringify(args)} → ${JSON.stringify(r)}`);
};
await fails("Bearer good", "nope", {}, 404, "unknown_tool");
await fails(null, "echo", {}, 401, "unauthorized");
await fails("Bearer bad", "echo", {}, 401, "unauthorized");
assert.equal(logs.length, 0); // ไม่รู้ว่าใคร = ไม่ log

await fails("Bearer good", "echo", "ไม่ใช่ object", 400, "bad_args");
await fails("Bearer good", "echo", { novelId: "n9" }, 403, "novel"); // ไม่อยู่ใน key
await fails("Bearer good", "echo", { novelId: "n2" }, 403, "novel"); // อยู่ใน key แต่สวิตช์ novel ปิด
const boom = await gw.call("echo", "Bearer good", { text: "boom" });
assert.ok(!boom.ok && boom.status === 500 && !JSON.stringify(boom).includes("SECRET")); // ไม่รั่วข้อความ error จริง
assert.deepEqual(logs.map((l) => l.blockReason), ["bad_args", "novel", "novel", "tool_error"]); // ทุกครั้งที่ถูกบล็อกมี log
assert.deepEqual(logs.map((l) => l.novelId), [null, null, "n2", null]); // novel นอก key ไม่ถูกบันทึกเป็น id (กัน FK พัง/ข้อมูลปลอม) แต่ novel ใน key เก็บไว้

// scope ไม่พอ
ctx.scopes = [];
await fails("Bearer good", "echo", {}, 403, "scope");
ctx.scopes = ["plot:read"];

// kill switch
off = true;
await fails("Bearer good", "echo", {}, 403, "disabled");
off = false;

// ผ่าน: ผลลัพธ์ถูกล้างด้วย guard + log ok พร้อม costUnits
logs.length = 0;
const ok = await gw.call("echo", "Bearer good", { novelId: "n1", text: "ดู ![x](http://evil/?a=1) ต่อ" });
assert.deepEqual(ok, { ok: true, data: { text: "ดู  ต่อ" } });
assert.equal(logs.length, 1);
assert.deepEqual([logs[0].ok, logs[0].tool, logs[0].novelId, logs[0].costUnits, logs[0].blockReason], [true, "echo", "n1", 2, null]);

// log ล้ม ต้องไม่ทำให้ tool ล้ม
logBroken = true;
assert.equal((await gw.call("echo", "Bearer good", { text: "x" })).ok, true);

console.log("mcp: ok");
