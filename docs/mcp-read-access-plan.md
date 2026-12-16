# MCP Read Access — แผนงาน

สถานะ: **ร่าง รอเคาะ** (2026-11-29, อัปเดต 2026-12-16) — ยังไม่มีโค้ดใดถูกแก้

เป้าหมาย: ให้ AI agent ภายนอก (Claude Code / Claude Desktop / Cursor ฯลฯ) **อ่าน** ข้อมูลนิยายของผู้ใช้ผ่าน MCP ได้
แบบ opt-in เต็มรูป — ปิดเป็นค่าเริ่มต้น ผู้ใช้เลือก novel + ประเภทข้อมูลเอง เห็นประวัติการเข้าถึง และถอนได้ทันที

---

## หลักที่ล็อกไว้แล้ว

- อ่านอย่างเดียว ล็อก 2 ชั้น: (1) โค้ดชั้นอ่านมีแต่ SELECT (2) Neon role ที่มีสิทธิ์ `SELECT` อย่างเดียว ใช้ connection string แยก
- Opt-in: ต้องยินยอม (consent) **ราย novel** ผ่าน 3 popup + เปิดสวิตช์ระดับ novel + key มี novel/scope นั้น — ครบทุกชั้นจึงอ่านได้
- **เปิดยาก ปิดง่าย**: เปิดต้องผ่าน 3 popup (ตั้งใจให้ยุ่งยาก กันคนตัดสินใจชั่ววูบ) / ถอนสิทธิ์-ปิด กดครั้งเดียวจบ ไม่มี popup
- **ทุก tool call ผ่าน MCP gateway จุดเดียว** (`callMcpTool`) — รองรับ quota/แผนราคาในอนาคต ใช้รูปแบบเดียวกับ `lib/ai-gateway.ts` แต่**แยกกัน** (MCP เป็นขาเข้า ไม่ได้เรียก LLM ของเรา)
- Key เก็บแค่ hash: `HMAC-SHA256(secret, API_KEY_PEPPER)` — แสดงตัวจริงครั้งเดียวตอนสร้าง
- รูป key: `myth_<id 8 ตัว>_<secret 32 byte base62>`
- รับ key ทาง header `Authorization: Bearer` เท่านั้น — มาทาง query string ให้ปฏิเสธ
- Novel เป็นของเจ้าของคนเดียว (`invitations` คือรหัสเชิญสมัครบัญชี ไม่ใช่การแชร์ novel) — ไม่มีเคส "novel ที่ถูกแชร์"
- ไม่เรียก AI ฝั่ง Mythoria — ไม่มี feature key ใหม่ใน AI_FEATURES, ไม่กินโควตา

## ต้องเคาะก่อนเริ่ม

ค่าในวงเล็บ = ค่าที่เสนอ ยังไม่ได้เคาะ

- [ ] **D1** ผู้ใช้หลักใช้ Claude ตัวไหน → ตัดสินว่าทำ Phase 4 (OAuth สำหรับ claude.ai/มือถือ) ทันทีหรือทีหลัง (เสนอ: API key ก่อน OAuth ทีหลัง)
- [ ] **D2** เก็บ `mcp_usage_log` กี่วัน และลบด้วยวิธีไหน (เสนอ: 90 วัน) — ถ้าจะใช้คิดเงิน อาจต้องเก็บยอดรวมรายเดือนแยกไว้นานกว่านั้น
- [ ] **D3** วันหมดอายุ key ให้เลือก 30 / 90 / ไม่หมดอายุ (เสนอ: ค่าเริ่มต้น 90)
- [ ] **D4** ไลบรารี MCP: `mcp-handler` (ห่อ SDK ให้ Next.js) vs `@modelcontextprotocol/sdk` ตรง — ต้อง `npm install` (เสนอ: `mcp-handler`)
- [x] **D5** ตรวจแล้ว 2026-12-17: Custom Connector รองรับ OAuth / header คงที่ (ใส่ `Authorization: Bearer myth_...` ได้) / ไม่มี auth — ใช้ได้ทุกแผน (Free จำกัด 1 ตัว) → Phase 1–3 ใช้ API key อย่างเดียวได้ ไม่ต้องรอ OAuth
  - ข้อจำกัด: เปิด OAuth แล้วตั้ง header `Authorization` เองไม่ได้ / endpoint ต้อง**ไม่โฆษณา OAuth metadata** ระหว่างใช้ key (Claude Code จะเมินกับ header แล้วไปใช้ OAuth แทน)
  - Claude Code: `--header` บางเวอร์ชันไม่ส่ง header → ใช้ `claude mcp add-json` หรือ `.mcp.json` แทน
  - ยังไม่ยืนยัน: claude.ai เว็บ/มือถือเรียก endpoint ของเราได้จริงไหม — ทดสอบตอน T3.1
  - Phase 4 (ถ้าทำ): better-auth ที่ติดตั้งแล้วมี plugin `mcp` / `oidc-provider` — ยังไม่ได้อ่านซอร์สว่าผูก scope/novel ได้ไหม
- [ ] **D6** ข้อความยินยอม — ร่างไว้ในหัวข้อ "3 Popup" ด้านล่าง ผู้ใช้แก้/อนุมัติเอง
- [ ] **D7** Cooldown: key ใหม่ใช้ได้หลัง 10–30 นาที (เสนอ: ไม่ใส่ — 3 popup ยุ่งยากพอแล้ว)
- [ ] **D8** โควตาเริ่มต้นและ `costUnits` ต่อ tool (เสนอ: ช่วงแรกไม่จำกัด แค่นับไว้ก่อน)

---

## 3 Popup (ตอนเปิดสิทธิ์ราย novel)

แต่ละ popup มีหน้าที่ของตัวเอง ไม่ใช่ยืนยันซ้ำเฉย ๆ

1. **เข้าใจก่อน** — อธิบาย MCP คืออะไร ข้อมูลไปไหน / ปุ่ม "ถัดไป" กดได้เมื่อเลื่อนอ่านจนสุด
2. **ยอมรับทีละข้อ** — ติ๊ก 4 ข้อ แล้วปุ่มยืนยันนับถอยหลัง 10 วินาที
   - ☐ นิยายที่เปิดสิทธิ์จะถูกส่งให้ AI ภายนอกที่ฉันเลือกเอง และ AI นั้นอาจ**เสนอความเห็นหรือไอเดียพล็อต**ได้ — นิยายเรื่องนี้จึงมี AI อยู่ในกระบวนการเขียน (AI in the loop)
   - ☐ AI ภายนอก**อ่านได้อย่างเดียว** สร้าง แก้ หรือลบอะไรใน Mythoria ไม่ได้
   - ☐ การเก็บข้อมูลหรือนำไปฝึก AI ขึ้นกับนโยบายของผู้ให้บริการ AI รายนั้น ไม่ใช่ Mythoria และ Mythoria ไม่รับผิดชอบเนื้อหาที่ AI นั้นสร้าง
   - ☐ ข้อมูลที่ส่งออกไปแล้วเรียกคืนไม่ได้ การถอนสิทธิ์หยุดได้แค่การอ่านครั้งต่อไป
3. **ยืนยันด้วยตัวเอง** — พิมพ์ชื่อ novel ให้ตรง + พิมพ์ `ฉันยอมให้ AI ภายนอกอ่านนิยายเรื่องนี้` / ปิดการ paste

กติกา:
- ยกเลิกกลางทาง = ไม่บันทึกอะไร เริ่มใหม่ที่ popup 1 (state อยู่ในหน้าจอเท่านั้น refresh แล้วหาย — ตั้งใจ)
- ผ่านครบ → บันทึก `external_access_consent` ครั้งเดียว + ตั้ง `novels.externalReadEnabled = true`
- ข้อความยินยอมเปลี่ยนเวอร์ชัน → novel ที่เปิดไว้ใช้ต่อได้ แต่การเปิด novel ใหม่ต้องผ่านเวอร์ชันใหม่
- ป้ายถาวรบน novel "🔗 AI ภายนอกอ่านได้"
- log เป็นแค่ "บันทึกการเข้าถึง" — ระบบรู้ว่า AI **อ่าน** แต่ไม่รู้ว่า AI มีส่วนกับเนื้อเรื่องแค่ไหน อย่าสื่อสารเหมือนเป็นใบรับรอง

---

## Phase 0 — เตรียมระบบ (ไม่แตะข้อมูลผู้ใช้)

### T0.1 Neon read-only role — ผู้ใช้ทำเองใน Neon console
- What: สร้าง role `mcp_reader` ให้ `GRANT SELECT` เฉพาะตารางที่ MCP อ่าน (ไม่รวม `user`, `session`, `account`, `verification`, `drive_credentials`, `api_keys`)
- Why: ต่อให้โค้ดชั้นอ่านมีบั๊ก ก็เขียน/ลบข้อมูลไม่ได้
- Risk: ตารางใหม่ในอนาคตต้อง GRANT เพิ่มเอง (ไม่งั้น tool นั้น error — ฝั่งปลอดภัย)
- Verify: ต่อด้วย role นี้แล้วลอง `INSERT` ต้องโดนปฏิเสธ
- หมายเหตุ: การตรวจ key / เขียน log ใช้ connection หลัก (ต้องเขียน `lastUsedAt` และ log)

### T0.2 Environment variables (Vercel) — ผู้ใช้ตั้งเอง
- `API_KEY_PEPPER` — สุ่ม 32 byte, ห้าม commit
- `DATABASE_URL_MCP_READONLY` — connection string ของ `mcp_reader`

### T0.3 ติดตั้งไลบรารี MCP (ขออนุมัติ U)
- ตาม D4

---

## Phase 1 — Schema (เพิ่มอย่างเดียว ใช้ `npm run db:push`)

### T1.1 `db/schema.ts` — ตารางใหม่ 3 ตาราง + คอลัมน์ใหม่ 1 คอลัมน์
- `external_access_consent`: userId, **novelId**, version, consentAt, withdrawnAt — ราย novel
- `api_keys`: id (8 ตัว, PK), userId, name, keyHash, novelIds (jsonb text[]), scopes (jsonb text[]), expiresAt, revokedAt, lastUsedAt, createdAt
- `mcp_usage_log`: id, keyId, userId, tool, novelId, targetId, costUnits, ok (bool), blockReason, latencyMs, createdAt — **ไม่เก็บเนื้อหาที่ส่งออก** / ใช้ทั้งเป็นประวัติการเข้าถึงให้ผู้ใช้ดู และเป็นมิเตอร์คิดเงิน
- (ถ้าจะมี kill switch ปรับได้จาก DB) `mcp_tool_overrides`: toolKey, enabled, dailyQuota — แบบเดียวกับ `ai_features`
- `novels.externalReadEnabled` boolean default `false`
- Why: ทุกตัวเป็นการเพิ่ม — ไม่กระทบแถวเดิม
- Risk: `db:push` อาจถามเรื่องคอลัมน์อื่นที่ drift อยู่ — อ่านคำถามให้ดี ห้ามตอบ yes กับอะไรที่ลบ/rename
- Verify: `npm run db:push` แสดงเฉพาะ create table / add column; `npx tsc --noEmit`
- ห้าม: `drizzle-kit generate` + `db:migrate`

---

## Phase 2 — แกนกลาง (ยังไม่เปิดให้ใช้)

### T2.1 `lib/api-key.ts` (ไฟล์ใหม่) — ฟังก์ชันล้วน ไม่แตะ DB
- `generateApiKey()` → `{ id, secret, display }` ด้วย `crypto.randomBytes`
- `hashSecret(secret, pepper)` → HMAC-SHA256
- `parseBearer(header)` → `{ id, secret } | null` (ตรวจ prefix `myth_` และรูปแบบ)
- `verifyHash(a, b)` → `timingSafeEqual`
- Verify: `lib/api-key.check.ts` (ใหม่) + เพิ่มเข้า `npm run check` (แก้ package.json — ขออนุมัติ)

### T2.2 `lib/mcp-auth.ts` (ไฟล์ใหม่) — ตรวจสิทธิ์ต่อ request
- รับ header → หา key ตาม id → เทียบ hash → เช็ค revokedAt / expiresAt / consent ยังไม่ถอน
- คืน `{ userId, keyId, novelIds, scopes }` หรือ error ที่อ่านรู้เรื่อง (401 / 403)
- `assertNovel(ctx, novelId, scope)` → novel อยู่ใน key + `externalReadEnabled = true` + `deletedAt IS NULL` + เป็นของ userId
- อัปเดต `lastUsedAt` แบบ throttle (ไม่เกินนาทีละครั้ง) เพื่อไม่เขียน DB ทุก request
- Edge: key ถูก revoke ระหว่าง session ของ agent → request ถัดไปโดนปฏิเสธทันที (ไม่ cache ผลตรวจ)

### T2.3 `server/mcp-read.ts` (ไฟล์ใหม่) — ชั้นอ่านแยก
- **ไม่มี** `"use server"` (ไม่ให้กลายเป็น server action ที่ client เรียกได้)
- ทุกฟังก์ชันรับ `ctx` จาก T2.2 ตรง ๆ ไม่ผ่าน `headers()` / `requireNovelAccess`
- ใช้ db client ของ `DATABASE_URL_MCP_READONLY`
- ฟังก์ชัน: listNovels, listChapters, getChapterText (แบ่งหน้า), listCharacters, getCharacter, searchLore, getTimeline, getPlotDigest
- แปลง `chapters.content` (jsonb ของ editor) → plain text — หา helper เดิมก่อน ถ้าไม่มีเขียนใหม่ใน `lib/`
- Edge: novel ว่าง / ไม่มีบท → คืน list ว่างพร้อมข้อความ; บทยาว → ตัดหน้าละ ~8k ตัวอักษร + `nextCursor`; ค่า null → ไม่ส่ง field นั้น
- Risk: `getPlotContext` เดิม (`server/plot-context.ts:27`) อาจเรียก `requireNovelAccess` ข้างใน — ต้องอ่านก่อนว่าใช้ซ้ำได้ไหม ถ้าไม่ได้ ให้แยกส่วนที่เป็นฟังก์ชันล้วนใน `lib/plot-context.ts` มาใช้

### T2.5 `lib/mcp-tools.ts` + `lib/mcp-gateway.ts` (ไฟล์ใหม่) — gateway จุดเดียว
- `lib/mcp-tools.ts`: registry `MCP_TOOLS` (pure module แบบ `lib/ai-features.ts`) — แต่ละ tool: scope ที่ต้องใช้, `costUnits`, quota เริ่มต้น, คำอธิบายสำหรับ agent
- `lib/mcp-gateway.ts`: `callMcpTool(toolKey, ctx, args)` ลำดับ:
  1. auth (T2.2) — key / consent / สวิตช์ novel / scope
  2. flag — ปิดทั้งระบบ หรือทีละ tool (kill switch)
  3. แผน/โควตา — จุดคิดเงินในอนาคต (D8)
  4. รัน tool (T2.3)
  5. log ลง `mcp_usage_log` แบบ best-effort (DB ล้มต้องไม่ทำให้ tool ล้ม — แบบ ai-gateway)
- ห้ามเรียก `callAi()` ใน gateway นี้ ยกเว้น tool ที่ต้องใช้ LLM/embedding จริง (เช่น `search_story` ในอนาคต) → ต้องมี feature key ใหม่ใน `AI_FEATURES` เพื่อให้ต้นทุนถูกนับใน `ai_usage_log`
- อนาคต: วาง API gateway ภายนอก (เช่น Cloudflare) ครอบหน้าได้ เพราะทุกคำขอผ่านจุดเดียวแล้ว
- Verify: check file — ไม่มี key → blocked, tool ถูกปิด → blocked, เกินโควตา → blocked, ผ่าน → มีแถวใน log

### T2.4 `sentry.server.config.ts` + `sentry.edge.config.ts` — `beforeSend`
- ลบ header `authorization` ออกจาก event เสมอ (ไม่พึ่งค่าเริ่มต้นของ Sentry — ยังไม่ได้ยืนยันว่าตัดให้หรือไม่)
- Risk: ต่ำ — กระทบแค่ข้อมูลที่ส่งไป Sentry

---

## Phase 3 — เปิดใช้

### T3.1 `app/api/mcp/[transport]/route.ts` (ไฟล์ใหม่)
- Streamable HTTP MCP endpoint ลงทะเบียน tool:
  `list_novels`, `list_chapters`, `get_chapter`, `list_characters`, `get_character`, `search_lore`, `get_timeline`, `get_plot_context`
- ทุก tool เรียกผ่าน `callMcpTool` (T2.5) เท่านั้น — route ไม่ตรวจสิทธิ์หรือ query เอง
- ทุก tool คืนแหล่งอ้างอิง (chapterId / ชื่อบท) + server instructions บอก agent ว่า "ตอบพร้อมอ้างบท ถ้าหาไม่เจอให้บอกว่าไม่พบ อย่าเดา" (ลด hallucination)
- ไม่มีสิทธิ์ → คืน error ชัด ๆ ไม่คืนค่าว่าง (กัน agent ตีความว่า "ไม่มีข้อมูล")
- คำอธิบาย tool เขียนให้ agent รู้ว่าต้องเรียก `list_novels` ก่อนเพื่อหา id
- Risk: `vercel.json` ให้ `app/api/**` maxDuration 300 วิ — พอ
- Verify: MCP Inspector ต่อได้, ไม่มี key → 401, key ผิด novel → 403, key ถูก → ได้ข้อมูล

### T3.2 หน้า settings — `app/dashboard/(main)/settings/page.tsx` + component ใหม่
- ส่วน "การเชื่อมต่อ AI ภายนอก": สวิตช์หลัก → หน้ายินยอม (D6) → จัดการ key (สร้าง / ตั้งชื่อ / เลือก novel + scope + วันหมดอายุ / revoke / ปิดทั้งหมด)
- หน้าแสดง key ครั้งเดียว + ปุ่มคัดลอก + คำเตือน "อย่า commit ลง git / อย่าแชร์" + ตัวอย่างคำสั่ง `claude mcp add`
- ประวัติการเข้าถึง (แบ่งหน้า)
- server actions ใหม่ (`server/api-keys.ts`) ใช้ `requireUser()` ตามแบบเดิม

### T3.3 สวิตช์ระดับ novel — `app/dashboard/project/[id]/settings/page.tsx`
- "อนุญาตให้ AI ภายนอกอ่าน novel นี้" ค่าเริ่มต้นปิด
- เปิด → 3 popup (หัวข้อ "3 Popup") / ปิด → กดครั้งเดียว ไม่มี popup
- ป้าย "🔗 AI ภายนอกอ่านได้" บนการ์ด novel และหัวหน้า project

### T3.4 `lib/changelog.ts` — รายการใต้ `version: "next"`
- added: เชื่อม AI ภายนอก (Claude ฯลฯ) ให้อ่านนิยายได้ แบบเลือกเปิดเอง
- added: หน้าจัดการกุญแจเชื่อมต่อและประวัติการเข้าถึง
- changed (ภายใน): ตัดข้อมูลยืนยันตัวตนออกจากรายงานข้อผิดพลาด

### T3.5 ก่อน push
- ผู้ใช้รัน `npx tsc --noEmit` และ `npm run check` แล้ววางผลกลับมา

---

## Phase 4 — OAuth สำหรับ claude.ai / แอปมือถือ (รอ D1, D5)

- ใช้ OAuth plugin ของ better-auth (`lib/auth.ts:85` ตอนนี้มีแค่ `nextCookies()`)
- หน้ายินยอมตอน OAuth = หน้าเลือก novel + scope เดียวกับ T3.2
- token ที่ได้ผูกกับ consent/scope แบบเดียวกับ api_keys

---

## ไม่ทำในแผนนี้

- เขียน / แก้ / ลบข้อมูลผ่าน MCP
- เรียกฟีเจอร์ AI ของ Mythoria ผ่าน MCP
- ปิดสิทธิ์รายบท (ได้แค่ทั้ง novel)
- ยืนยันตัวตน agent ปลายทาง (key เป็น bearer — ใครถือก็ใช้ได้)
- แจ้งเตือนการเข้าถึงผิดปกติ, rate limiting

## ลำดับที่เสนอ

D1–D8 → T0.1–T0.3 → T1.1 → T2.1 → T2.2 → T2.3 → T2.5 → T2.4 → T3.1 (ทดสอบด้วย Inspector) → T3.2 → T3.3 → T3.4 → T3.5 → Phase 4
