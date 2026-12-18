import assert from "node:assert/strict";
import { revealStatus } from "./power-reveal.ts";

const order = new Map([["c1", 0], ["c2", 1], ["c3", 2]]);
assert.equal(revealStatus("c1", "c2", order), "early");
assert.equal(revealStatus("c2", "c2", order), "ok");
assert.equal(revealStatus("c3", "c2", order), "ok");
assert.equal(revealStatus("c1", null, order), "unrevealed");
assert.equal(revealStatus("c1", "gone", order), "unrevealed"); // บทที่เปิดเผยถูกลบ
assert.equal(revealStatus(null, "c1", order), "nochapter");
console.log("power-reveal ok");
