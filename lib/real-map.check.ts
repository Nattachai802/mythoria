// node --experimental-strip-types lib/real-map.check.ts
import assert from "node:assert/strict"
import { emptyRealMap, labelExpression, sanitizeRealMap, territoriesByFaction } from "./real-map.ts"

assert.equal(sanitizeRealMap(null), null)
assert.equal(sanitizeRealMap({ region: "mars" }), null)
assert.deepEqual(sanitizeRealMap({ region: "thailand" }), emptyRealMap("thailand"))

const dirty = sanitizeRealMap({
    region: "china",
    pins: { a: [100.5, 13.7], b: [500, 1], c: "x", d: [1] },
    territories: { "THA-1": "f1", "THA-2": "", "THA-3": 5 },
    areaNames: { "THA-1": "  อาณาจักรเหนือ  ", "THA-2": "   " },
    renames: [{ from: "เชียงใหม่", to: "นครพิงค์", at: [98.98, 18.79] }, { from: "", to: "x", at: [1, 1] }, { from: "a", to: "b", at: [1, 99] }],
})!
assert.deepEqual(dirty.pins, { a: [100.5, 13.7] })
assert.deepEqual(dirty.territories, { "THA-1": "f1" })
assert.deepEqual(dirty.areaNames, { "THA-1": "อาณาจักรเหนือ" })
assert.deepEqual(dirty.renames, [{ from: "เชียงใหม่", to: "นครพิงค์", at: [98.98, 18.79] }])
assert.equal(sanitizeRealMap({ region: "thailand", areaNames: { x: "ก".repeat(500) } })!.areaNames.x.length, 120)

assert.deepEqual(labelExpression("thailand"), ["coalesce", ["get", "name:th"], ["get", "name"], ["get", "name:en"]])
assert.deepEqual(territoriesByFaction({ a: "f1", b: "f2", c: "f1" }), { f1: ["a", "c"], f2: ["b"] })

console.log("real-map: ok")
