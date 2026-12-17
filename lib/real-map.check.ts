// node --experimental-strip-types lib/real-map.check.ts
import assert from "node:assert/strict"
import { NO_OWNER, eraRank, happensIn, startedBy, effectiveTerritories, emptyRealMap, inEra, paintTerritory, inRegion, labelExpression, relationsOf, sanitizeRealMap, simplify, territoriesByFaction, type LngLat } from "./real-map.ts"

assert.equal(sanitizeRealMap(null), null)
assert.equal(sanitizeRealMap({ region: "mars" }), null)
assert.deepEqual(sanitizeRealMap({ region: "thailand" }), emptyRealMap("thailand"))

// รูปเก่า (pins) → feature ชนิด place
const legacy = sanitizeRealMap({
    region: "china",
    pins: { a: [100.5, 13.7], b: [500, 1], c: "x", d: [1] },
    territories: { "THA-1": "f1", "THA-2": "", "THA-3": 5 },
    areaNames: { "THA-1": "  อาณาจักรเหนือ  ", "THA-2": "   " },
    renames: [{ from: "เชียงใหม่", to: "นครพิงค์", at: [98.98, 18.79] }, { from: "", to: "x", at: [1, 1] }, { from: "a", to: "b", at: [1, 99] }],
})!
assert.deepEqual(legacy.features, [{ id: "place-a", kind: "place", locationId: "a", geometry: { type: "Point", coordinates: [100.5, 13.7] } }])
assert.deepEqual(legacy.territories, { "THA-1": "f1" })
assert.deepEqual(legacy.areaNames, { "THA-1": "อาณาจักรเหนือ" })
assert.deepEqual(legacy.renames, [{ from: "เชียงใหม่", to: "นครพิงค์", at: [98.98, 18.79] }])
assert.equal(sanitizeRealMap({ region: "thailand", areaNames: { x: "ก".repeat(500) } })!.areaNames.x.length, 120)

// feature: ตรวจชนิด/รูปทรง ปัดพิกัด ตัดของเสีย หมุดซ้ำของสถานที่เดียวกันเก็บตัวท้าย
const pt = (coordinates: LngLat) => ({ type: "Point", coordinates })
const f = sanitizeRealMap({
    region: "thailand",
    pins: { loc1: [100, 13] },
    features: [
        { id: "p1", kind: "place", locationId: "loc1", geometry: pt([100.123456789, 13.5]) },
        { id: "p2", kind: "place", geometry: pt([1, 1]) }, // ไม่มี locationId
        { id: "n1", kind: "note", name: "  ที่ซ่อน ", note: "x", color: "#ABCDEF", geometry: pt([1, 1]) },
        { id: "n1", kind: "note", geometry: pt([2, 2]) }, // id ซ้ำ — ตัวท้ายชนะ
        { id: "t1", kind: "text", name: "", geometry: pt([1, 1]) }, // ข้อความว่าง
        { id: "t2", kind: "text", name: "ทะเลหมอก", color: "red", geometry: pt([1, 1]) },
        { id: "r1", kind: "route", geometry: { type: "LineString", coordinates: [[0, 0]] } }, // จุดเดียว
        { id: "r2", kind: "route", geometry: { type: "LineString", coordinates: [[0, 0], [1, 0.000001], [2, 0], [2, 2]] } },
        { id: "z1", kind: "zone", geometry: { type: "Polygon", coordinates: [[[0, 0], [1, 0], [1, 1]]] } }, // ไม่ปิดวง จุดไม่พอ
        { id: "z2", kind: "zone", geometry: { type: "Polygon", coordinates: [[[0, 0], [1, 0], [1, 1], [0, 1]]] } },
        { id: "w", kind: "route", geometry: pt([1, 1]) }, // รูปทรงไม่ตรงชนิด
        { id: "x", kind: "dragon", geometry: pt([1, 1]) },
    ],
})!
assert.deepEqual(f.features.map(x => x.id), ["p1", "n1", "t2", "r2", "z2"])
assert.deepEqual(f.features[0].geometry.coordinates, [100.12346, 13.5])
assert.deepEqual(f.features[1], { id: "n1", kind: "note", geometry: { type: "Point", coordinates: [2, 2] } })
assert.equal(f.features[2].color, undefined)
assert.deepEqual(f.features[3].geometry.coordinates, [[0, 0], [2, 0], [2, 2]]) // จุดเกือบตรงถูกลด
assert.deepEqual(f.features[4].geometry.coordinates, [[[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]]]) // ปิดวงให้

// ลดจุด: เส้นตรงเหลือ 2 จุด, มุมยังอยู่
const straight: LngLat[] = Array.from({ length: 100 }, (_, i) => [i, 0])
assert.deepEqual(simplify(straight), [[0, 0], [99, 0]])
assert.deepEqual(simplify([[0, 0], [5, 5], [10, 0]]), [[0, 0], [5, 5], [10, 0]])

// ชั้นระบายที่สร้างเอง: ตัดชั้น/หมวดเสีย สีเสียได้สีเทา เขตที่ชี้หมวดที่ไม่มีถูกตัด id ชั้นซ้ำเก็บตัวแรก
const layers = sanitizeRealMap({
    region: "thailand",
    areaLayers: [
        { id: "L1", name: " วัฒนธรรม ", categories: [{ id: "c1", name: "ล้านนา", color: "#AA0000" }, { id: "c2", name: "อีสาน", color: "blue" }, { id: "c1", name: "ซ้ำ", color: "#000000" }, { id: "c3", name: "" }],
          assign: { "TH-50": "c1", "TH-40": "c2", "TH-10": "c9" } },
        { id: "L1", name: "ซ้ำ", categories: [], assign: {} },
        { id: "", name: "ไม่มี id" },
        { id: "L2", name: "" },
        "x",
    ],
})!.areaLayers
assert.deepEqual(layers, [{ id: "L1", name: "วัฒนธรรม", categories: [{ id: "c1", name: "ล้านนา", color: "#aa0000" }, { id: "c2", name: "อีสาน", color: "#64748b" }], assign: { "TH-50": "c1", "TH-40": "c2" } }])

// มุมมองการทูต: สองทิศ ข้ามความสัมพันธ์ที่จบแล้ว/ชนิดไม่รู้จัก
assert.deepEqual(relationsOf("A", [
    { source: "A", target: "B", type: "ally", ended: false },
    { source: "C", target: "A", type: "enemy", ended: false },
    { source: "A", target: "D", type: "enemy", ended: true },
    { source: "A", target: "E", type: "lover", ended: false },
    { source: "B", target: "C", type: "rival", ended: false },
    { source: "A", target: "A", type: "ally", ended: false },
]), { B: "ally", C: "enemy" })

// กองทัพ/การเดินทาง/ยุค: id ผูกเฉพาะชนิดที่ใช้ ธีมแผนที่ต้องเป็นค่าที่รู้จัก
const linked = sanitizeRealMap({
    region: "thailand", basemap: "neon",
    features: [
        { id: "a1", kind: "army", geometry: { type: "Point", coordinates: [100, 14] }, factionId: "F1", characterId: "C1", eraId: "E1" },
        { id: "r1", kind: "route", geometry: { type: "LineString", coordinates: [[100, 14], [101, 15]] }, characterId: "C1", factionId: "F1" },
    ],
})!
assert.equal(linked.basemap, undefined)
assert.deepEqual(linked.features.map(f => [f.id, f.factionId, f.characterId, f.eraId]), [["a1", "F1", undefined, "E1"], ["r1", undefined, "C1", undefined]])
assert.equal(sanitizeRealMap({ region: "china", basemap: "dark" })!.basemap, "dark")
assert.equal(inEra(linked.features[0], "E1"), true)
assert.equal(inEra(linked.features[0], "E2"), false)
assert.equal(inEra(linked.features[1], "E2"), true)
assert.equal(inEra(linked.features[0], null), true)

assert.equal(inRegion("thailand", [100.5, 13.7]), true)
assert.equal(inRegion("china", [100.5, 13.7]), false)

assert.deepEqual(labelExpression("thailand"), ["coalesce", ["get", "name:th"], ["get", "name"], ["get", "name:en"]])
assert.deepEqual(territoriesByFaction({ a: "f1", b: "f2", c: "f1" }), { f1: ["a", "c"], f2: ["b"] })

console.log("real-map: ok")

// เขตตามยุค: ระบายในยุคทับเฉพาะยุคนั้น ค่าตั้งต้นไม่เปลี่ยน
{
    const base = { ...emptyRealMap("thailand"), territories: { A: "f1" } }
    const e1 = paintTerritory(base, "era1", "A", "f2")
    assert.deepEqual(effectiveTerritories(e1, "era1"), { A: "f2" })
    assert.deepEqual(effectiveTerritories(e1, "era2"), { A: "f1" })
    assert.deepEqual(effectiveTerritories(e1, null), { A: "f1" })
    const gone = paintTerritory(base, "era1", "A", "f1") // ซ้ำของเดิม = เอาออกในยุคนี้
    assert.equal(gone.eraTerritories?.era1?.A, NO_OWNER)
    assert.deepEqual(effectiveTerritories(gone, "era1"), {})
    assert.deepEqual(paintTerritory(base, null, "A", "f1").territories, {})
    const clean = sanitizeRealMap(JSON.parse(JSON.stringify(e1)))
    assert.deepEqual(clean?.eraTerritories, { era1: { A: "f2" } })
}

// ยุคของสถานที่/ฉาก/ตำนาน
{
    const rank = eraRank([{ id: "e0" }, { id: "e1" }, { id: "e2" }])
    assert.equal(startedBy("e1", null, rank), true)      // ไม่เลือกยุค = เห็นทุกอย่าง
    assert.equal(startedBy(null, "e0", rank), true)      // ไม่ระบุยุคเริ่ม = มีมาตั้งแต่ต้น
    assert.equal(startedBy("e1", "e0", rank), false)     // ยังไม่เกิดในยุคก่อตั้ง
    assert.equal(startedBy("e1", "e1", rank), true)
    assert.equal(startedBy("e1", "e2", rank), true)      // เกิดแล้วอยู่ต่อ
    assert.equal(startedBy("gone", "e0", rank), true)    // ยุคถูกลบ = ไม่ซ่อน
    assert.equal(happensIn("e1", "e1"), true)
    assert.equal(happensIn("e1", "e2"), false)
    assert.equal(happensIn(null, "e2"), true)
}
