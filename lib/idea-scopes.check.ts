/** ตรวจตัวกรองช่องรายละเอียดคลังไอเดีย (cleanFields) — รันด้วย `npm run check` */
import assert from "node:assert";
import { cleanFields, fieldsOf } from "./idea-scopes.ts";

assert.equal(cleanFields(null), null, "null = null");
assert.equal(cleanFields({}), null, "ว่างหมด = null ไม่เก็บ {} เปล่า");
assert.equal(cleanFields({ keyPoints: ["", "  "], usageNote: " ", status: "raw" }), null, "ค่าว่าง + ดิบ (ค่าเริ่มต้น) = null");
assert.deepEqual(
    cleanFields({ keyPoints: [" ก ", "", 5, "ข"], usageAs: ["twist", "twist", "hack"], usageNote: " ใช้ตอนกลาง ", sourceKind: "book", status: "ready", extra: 1 }),
    { keyPoints: ["ก", "ข"], usageAs: ["twist"], usageNote: "ใช้ตอนกลาง", sourceKind: "book", status: "ready" },
    "ตัดช่องว่าง / ซ้ำ / ค่าแปลก / คีย์นอกชุด",
);
assert.equal(cleanFields({ keyPoints: Array.from({ length: 40 }, (_, i) => `ข้อ ${i}`) })?.keyPoints?.length, 30, "สาระสำคัญไม่เกิน 30 ข้อ");
assert.equal(cleanFields({ keyPoints: ["x".repeat(900)] })?.keyPoints?.[0].length, 500, "ข้อละไม่เกิน 500 ตัว");
assert.deepEqual(fieldsOf({ fields: "bad" }), {}, "ค่าเสียใน DB อ่านเป็นว่าง");
console.log("idea-scopes cleanFields — ผ่านทั้งหมด");
