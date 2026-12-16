import assert from "node:assert/strict";
import { generateApiKey, hashSecret, parseBearer, verifyHash } from "./api-key.ts";

const PEPPER = "test-pepper-min-32-characters-long-ok";

// รูป key ถูกต้อง และไม่ซ้ำกัน
const k = generateApiKey();
assert.match(k.display, /^myth_[0-9A-Za-z]{8}_[0-9A-Za-z]{43}$/);
assert.notEqual(generateApiKey().display, k.display);

// parse กลับได้ครบ (รวมคำว่า bearer ตัวเล็ก/มีช่องว่างเกิน)
assert.deepEqual(parseBearer(`Bearer ${k.display}`), { id: k.id, secret: k.secret });
assert.deepEqual(parseBearer(`  bearer   ${k.display} `), { id: k.id, secret: k.secret });

// ของพัง ๆ ต้องคืน null ไม่ throw
for (const bad of [null, undefined, "", "Bearer", k.display, `Basic ${k.display}`, `Bearer myth_short_x`, `Bearer ${k.display}x`, `Bearer ${k.display}?a=1`]) {
    assert.equal(parseBearer(bad as string), null, String(bad));
}

// hash: เหมือนเดิมทุกครั้ง, secret/pepper ต่างกันต้องต่าง, pepper สั้นต้องปฏิเสธ
const h = hashSecret(k.secret, PEPPER);
assert.equal(h, hashSecret(k.secret, PEPPER));
assert.notEqual(h, hashSecret(k.secret + "x", PEPPER));
assert.notEqual(h, hashSecret(k.secret, PEPPER + "x"));
assert.throws(() => hashSecret(k.secret, "short"));

// verifyHash: เท่ากันผ่าน, ต่างกันหรือความยาวไม่เท่าไม่ผ่าน (ไม่ throw)
assert.equal(verifyHash(h, h), true);
assert.equal(verifyHash(h, hashSecret("other", PEPPER)), false);
assert.equal(verifyHash(h, h.slice(1)), false);

console.log("api-key: ok");
