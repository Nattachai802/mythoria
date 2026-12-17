import assert from "node:assert/strict";
import { z } from "zod";
import { McpTool, type DataClass, type McpCtx } from "./tool.ts";
import { OutputGuard } from "./output-guard.ts";
import { McpGateway, type McpLogEntry } from "./gateway.ts";
import {
    CLOSED, UNRESTRICTED, describeWindow, inWindow, narrowWindow, visibleThreadIds, windowFromFacts,
    type Boundary, type ReadWindow,
} from "./read-window.ts";

// ── ReadWindow (pure) ──
const bd = (n: number): Boundary => ({ id: `c${n}`, title: `บท ${n}`, order: n });
assert.deepEqual(windowFromFacts({ mode: "all", chapter: null, lastWritten: null }), UNRESTRICTED);
assert.deepEqual(windowFromFacts({ mode: "chapter", chapter: bd(5), lastWritten: null }), { mode: "chapter", closed: false, upTo: bd(5) });
assert.equal(windowFromFacts({ mode: "chapter", chapter: null, lastWritten: bd(9) }).closed, true); // บทที่ตั้งไว้ถูกลบ = ปิด ไม่ใช่ไม่จำกัด
assert.deepEqual(windowFromFacts({ mode: "written", chapter: null, lastWritten: bd(7) }).upTo, bd(7));
assert.equal(windowFromFacts({ mode: "written", chapter: null, lastWritten: null }).closed, true); // ยังไม่เขียนอะไรเลย = ไม่เห็นอะไร
assert.equal(windowFromFacts({ mode: "ค่าแปลก", chapter: bd(1), lastWritten: bd(1) }).closed, true); // mode ไม่รู้จัก = ปิด

const w5 = windowFromFacts({ mode: "chapter", chapter: bd(5), lastWritten: null });
assert.deepEqual(narrowWindow(CLOSED, bd(1)), CLOSED); // ปิดแล้วขอเปิดไม่ได้
assert.deepEqual(narrowWindow(w5, null), w5);
assert.equal(narrowWindow(UNRESTRICTED, bd(3)).upTo?.order, 3); // ไม่จำกัด → ขอแคบลงได้
assert.equal(narrowWindow(w5, bd(3)).upTo?.order, 3); // แคบกว่าเพดาน → ใช้ที่ขอ
assert.equal(narrowWindow(w5, bd(9)).upTo?.order, 5); // ขอเกินเพดาน → ยังเป็นเพดานเดิม
assert.equal(narrowWindow(w5, bd(5)).upTo?.order, 5);

assert.equal(inWindow(CLOSED, 1), false);
assert.equal(inWindow(UNRESTRICTED, null), true); // ไม่จำกัด เห็นแม้ไม่ผูกบท
assert.deepEqual([inWindow(w5, 5), inWindow(w5, 6), inWindow(w5, null)], [true, false, false]); // มีเพดาน: ฉากไม่ผูกบทซ่อน

const touches = [
    { threadId: "t1", chapterOrder: 2 }, { threadId: "t1", chapterOrder: 8 },
    { threadId: "t2", chapterOrder: 8 }, { threadId: "t3", chapterOrder: null },
];
assert.deepEqual([...visibleThreadIds(w5, touches)], ["t1"]); // t2 เริ่มหลังเพดาน, t3 ไม่ผูกบท → ซ่อน
assert.equal(visibleThreadIds(CLOSED, touches).size, 0);

assert.equal(describeWindow(UNRESTRICTED).note, "เห็นข้อมูลทั้งเรื่อง");
assert.deepEqual(describeWindow(w5).upToChapter, bd(5));
assert.match(describeWindow(w5).note, /ห้ามเดา/);
assert.match(describeWindow(CLOSED).note, /ซ่อน/);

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
let seenByEcho: ReadWindow | null = null;
class EchoTool extends McpTool<{ novelId?: string; text?: string }, { text: string }> {
    readonly key = "echo";
    readonly description = "test";
    readonly scope = "plot:read";
    readonly dataClass: DataClass = "plot";
    readonly windowed: boolean = false;
    override readonly costUnits = 2;
    readonly input = z.object({ novelId: z.string().optional(), text: z.string().optional() });
    override novelId(a: { novelId?: string }) {
        return a.novelId ?? null;
    }
    async run(_ctx: McpCtx, a: { text?: string }, w: ReadWindow) {
        seenByEcho = w;
        if (a.text === "boom") throw new Error("SECRET-DB-ERROR");
        return { text: a.text ?? "" };
    }
}
class WindowTool extends McpTool<{ novelId?: string; upToChapterId?: string }, { closed: boolean; upTo: string | null }> {
    readonly key = "win";
    readonly description = "test";
    readonly scope = "plot:read";
    readonly dataClass: DataClass = "plot";
    readonly windowed: boolean = true;
    readonly input = z.object({ novelId: z.string().optional(), upToChapterId: z.string().optional() });
    override novelId(a: { novelId?: string }) {
        return a.novelId ?? null;
    }
    override upToChapterId(a: { upToChapterId?: string }) {
        return a.upToChapterId ?? null;
    }
    async run(_ctx: McpCtx, _a: unknown, w: ReadWindow) {
        return { closed: w.closed, upTo: w.upTo?.title ?? null };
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
let windowBroken = false;
let fakeWindow: ReadWindow = UNRESTRICTED;
const build = () =>
    new McpGateway({
        allowed: ["plot", "world"],
        guard: new OutputGuard({ maxField: 40, caps: { note: 400 } }),
        describeWindow,
        auth: {
            authenticate: async (h) => (h === "Bearer good" ? ctx : null),
            canReadNovel: async (_c, id) => id === "n1", // n2 อยู่ใน key แต่ยังไม่เปิดสวิตช์
            resolveWindow: async (_c, _id, req) => {
                if (windowBroken) throw new Error("db down");
                return req === "ไม่มีบทนี้" ? null : fakeWindow;
            },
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
logBroken = false;

// ── เพดานการอ่านผ่าน gateway ──
gw.register(new WindowTool());
const win = async (args: unknown) => gw.call("win", "Bearer good", args);

let r = await win({ novelId: "n1" });
assert.ok(r.ok && (r.data as any).closed === false && (r.data as any).window.note === "เห็นข้อมูลทั้งเรื่อง"); // แนบ window ให้ AI เสมอ
assert.deepEqual(Object.keys((r as any).data).slice(0, 1), ["window"]);

fakeWindow = w5;
r = await win({ novelId: "n1" });
assert.ok(r.ok && (r.data as any).upTo === "บท 5" && (r.data as any).window.upToChapter.title === "บท 5"); // tool ได้รับเพดานจริง
assert.ok(JSON.stringify(r).includes("ห้ามเดา")); // คำเตือนส่งถึง AI ครบ ไม่ถูก guard ตัดกลางคัน

r = await win({ novelId: "n1", upToChapterId: "ไม่มีบทนี้" });
assert.ok(!r.ok && r.status === 400 && r.code === "bad_args"); // บทที่ขอไม่มีอยู่ → 400 ไม่เงียบ

r = await win({}); // windowed แต่ไม่ผูก novel → ปิด ไม่เปิดโล่ง
assert.ok(r.ok && (r.data as any).closed === true);

windowBroken = true;
r = await win({ novelId: "n1" });
assert.ok(!r.ok && r.status === 500); // คำนวณเพดานล้ม → ไม่คืนข้อมูล (ไม่เปิดโล่งเพราะ error)
windowBroken = false;

const echo = await gw.call("echo", "Bearer good", { text: "x" });
assert.ok(echo.ok && !("window" in (echo.data as object))); // tool ที่ไม่ windowed ไม่โดนแนบ
assert.deepEqual(seenByEcho, UNRESTRICTED); // และได้เพดานไม่จำกัด (ค่าใน gateway ตรงกับ read-window)
const closedViaGateway = await win({});
assert.deepEqual((closedViaGateway as any).data.window.closed, true);
assert.deepEqual(CLOSED, { mode: "all", closed: true, upTo: null });

console.log("mcp: ok");
