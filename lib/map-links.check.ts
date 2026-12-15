// รัน: node --experimental-strip-types lib/map-links.check.ts
import assert from "node:assert/strict"
import { refreshLinks, resolveLink, sanitizeLinks } from "./map-links.ts"

const link = { burg: 5, name: "Ardenhold", x: 100, y: 200 }

const check = (name: string, fn: () => void) => { fn(); console.log(`✓ ${name}`) }

check("ไม่มีลิงก์ = none", () => assert.equal(resolveLink(undefined, { i: 5, name: "A", x: 0, y: 0 }).status, "none"))
check("ชื่อเดิม ตำแหน่งเดิม = ok", () => assert.equal(resolveLink(link, { i: 5, name: "Ardenhold", x: 100, y: 200 }).status, "ok"))
check("เปลี่ยนชื่อในแผนที่ ตำแหน่งเดิม = ok และได้ชื่อใหม่", () => {
    const r = resolveLink(link, { i: 5, name: "Nova", x: 102, y: 199 })
    assert.equal(r.status, "ok")
    assert.equal(r.status === "ok" && r.link.name, "Nova")
})
check("ย้ายเมืองแต่ชื่อเดิม = ok", () => assert.equal(resolveLink(link, { i: 5, name: "Ardenhold", x: 400, y: 50 }).status, "ok"))
check("สุ่มโลกใหม่: id เดิม ชื่อใหม่ ที่ใหม่ = stale", () => assert.equal(resolveLink(link, { i: 5, name: "Kesh", x: 700, y: 20 }).status, "stale"))
check("เมืองถูกลบ = stale", () => assert.equal(resolveLink(link, { i: 5, name: "Ardenhold", x: 100, y: 200, removed: true }).status, "stale"))
check("ไม่มีเมือง id นั้นแล้ว = stale", () => assert.equal(resolveLink(link, undefined).status, "stale"))

check("refresh: ตัวที่ ok ได้ชื่อใหม่ ตัวที่หลุดคงเดิม", () => {
    const out = refreshLinks(
        { locations: { a: link, b: { burg: 9, name: "Gone", x: 1, y: 1 } }, factions: { f: { state: 2, name: "Realm", x: 50, y: 50 } } },
        [{ i: 5, name: "Nova", x: 100, y: 200 }],
        [{ i: 2, name: "Realm", x: 55, y: 52 }],
    )
    assert.equal(out.locations.a.name, "Nova")
    assert.deepEqual(out.locations.b, { burg: 9, name: "Gone", x: 1, y: 1 })
    assert.equal(out.factions.f.x, 55)
})

check("sanitize: ทิ้งของรูปร่างผิด เก็บของดี", () => {
    const out = sanitizeLinks({ locations: { a: link, bad: { burg: "x" }, nul: null }, factions: { f: { state: 1, name: "R", x: 0, y: NaN } }, junk: 1 })
    assert.deepEqual(Object.keys(out.locations), ["a"])
    assert.deepEqual(out.factions, {})
})
check("sanitize: ค่าว่าง/ผิดชนิด = ว่าง", () => {
    assert.deepEqual(sanitizeLinks(null), { locations: {}, factions: {} })
    assert.deepEqual(sanitizeLinks("x"), { locations: {}, factions: {} })
})

console.log("map-links — ผ่านทั้งหมด")
