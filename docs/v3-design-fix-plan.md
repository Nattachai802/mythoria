# แผนแก้ดีไซน์ก่อนออก v3

ที่มา: ผลตรวจ `/impeccable critique` ทุก feature (2026-12-19) → `.impeccable/critique/2026-12-18T22-14-03Z__app-dashboard.md`
ผู้ใช้ตัดสินแล้ว: **แก้ทั้งหมด (P1 + P2)** · **เป้า 32–35/40 ขึ้นไปทุก feature** · **animation เปิดหนังสือย่อเหลือ ~250ms** · เขียนแผนก่อนลงมือ

คะแนนตอนนี้: ตัวละคร 20 · เขียนนิยาย 21 · เปลือกนิยาย 22 · สร้างโลก 24 · แดชบอร์ด 24 · โครงเรื่อง 25 (เฉลี่ย ~23)

ขนาดงานจริงที่นับจากโค้ด: ตัวอักษร 8–10px **417 จุดใน 94 ไฟล์** · `animate-pulse`/`animate-forge-pulse` 17 ไฟล์ · `confirm()` ดิบ ~10 ไฟล์ · ปุ่ม icon 152 ปุ่มที่ต้องไล่เช็ค `aria-label` · สีฮาร์ดโค้ดที่ไม่ใช่ข้อมูล ~40 จุด

**ไม่แตะฐานข้อมูลเลยทั้งแผน** (ไม่มี `db:push`) ยกเว้นที่ระบุในข้อ 1.1 ว่าเป็นทางเลือก

---

## เฟส 0 — ของกลาง (ทำก่อน ทุกเฟสใช้ร่วม)

| # | What | Why | How | Risk | Verify |
|---|---|---|---|---|---|
| 0.1 | `app/globals.css`: เพิ่ม `.animate-forge-pulse` เข้าบล็อก `prefers-reduced-motion` ทั้งสองที่ (บรรทัด ~755, ~895) | ตอนนี้ไฟกะพริบไม่หยุดแม้ผู้ใช้ตั้งลดการเคลื่อนไหว | เพิ่ม selector ใน media query เดิม | ไม่มี | DevTools emulate reduced motion แล้วไม่กะพริบ |
| 0.2 | `app/globals.css`: token `--warning` / `--success` (+ `text-warning`, `bg-success/..` ผ่าน `@theme`) | ตอนนี้ใช้ทอง = เตือน (ผิดกฎ Gold Means Go) และ `emerald/amber/red-500` ดิบ | เพิ่ม token คู่ light/dark ตามพาเลต DESIGN.md | สีที่เปลี่ยนต้องเช็ค contrast | contrast ≥4.5:1 ทั้งสองธีม |
| 0.3 | `components/ui/page-header.tsx` (ใหม่) | หัวหน้ามี 4 แบบ (text-lg / 3xl font-display / 3xl bold sans / อังกฤษ) | `<PageHeader title sub actions breadcrumb>` ขนาด 32px font-display ตามหน้า dashboard ที่ทำใหม่ | ต้องไล่เปลี่ยนทุกหน้าในเฟส 4 | ทุกหน้าใช้ตัวเดียว (grep `<h1` เหลือแค่ในตัวนี้) |
| 0.4 | `lib/character-roles.ts` (ใหม่) | สี/ชื่อบทบาทตัวละครมี 3 ชุดใน 3 ไฟล์ | ROLE_CONFIG เดียว ชื่อไทย + สี token | ไม่มี | 3 ไฟล์ import จากที่เดียว |
| 0.5 | `lib/use-unsaved-guard.ts` (ใหม่) | หน้าเขียนนิยายไม่มีกันออกจากหน้าตอนยังไม่บันทึก | hook: `beforeunload` + ดัก click ลิงก์ภายใน/back ระหว่าง dirty → flush ก่อนไป | Next router ไม่มี API ดักการเปลี่ยนหน้าทางการ ต้องดัก `<a>` click + `popstate` เอง | ลองพิมพ์แล้วกด back/ปิดแท็บ → มีเตือน/บันทึกก่อน |
| 0.6 | `components/ui/save-state.tsx` (ใหม่) | สถานะบันทึกมีหลายแบบ บางที่ไม่มีเลย | ตัวบอก "กำลังบันทึก / บันทึกแล้ว / บันทึกไม่สำเร็จ · ลองใหม่" แบบเดียวทั้งแอป | ไม่มี | ใช้ในเฟส 1 |
| 0.7 | กติกาตัวอักษร: utility `.text-label` = 11px, ไม่ uppercase, ไม่ tracking (ไทย) · `.text-stamp` = mono 11px ใช้กับตัวเลข/รหัสเท่านั้น | กฎ Thai Floor ใน DESIGN.md | เพิ่มใน globals.css แล้วเฟส 2 ไล่แทน | — | — |

---

## เฟส 1 — ข้อมูลหาย / บันทึกที่เชื่อไม่ได้ (P1 ทั้งหมด)

| # | ไฟล์ | What | Why | How | Risk | Verify |
|---|---|---|---|---|---|---|
| 1.1 | `components/project/note-editor.tsx` | autosave แบบหน่วง ~2 วิหลังหยุดพิมพ์ (แทนทุก 20 วิ) + flush ตอนเปลี่ยนหน้า/ซ่อนแท็บ/ปิด · รวม `handleSave` กับ `manualSave` เหลือตัวเดียว ข้อความไทย | งานเขียนหายเงียบเมื่อกด back ภายใน 20 วิ | ใช้ 0.5 + 0.6 · ตัวบันทึกเดิม (`updateNote`) ไม่เปลี่ยน | บันทึกถี่ขึ้น = เรียก server บ่อยขึ้น (debounce กันไว้) · **เวอร์ชันโน้ต:** ตอนนี้ autosave สร้าง version ทุกครั้ง (บรรทัด ~218) → เปลี่ยนเป็นสร้าง version อัตโนมัติไม่เกินทุก 10 นาที (ไม่แตะ DB schema) | พิมพ์ → รอ 2 วิ เห็น "บันทึกแล้ว" · พิมพ์แล้วกด back ทันที → ข้อความยังอยู่ |
| 1.2 | `components/project/note-editor.tsx` (`handleNextNote` ~273) | ปุ่ม "ถัดไป" ที่บทสุดท้ายไม่สร้างโน้ตเอง → ถามก่อน "สร้างตอนใหม่ไหม" | สร้างโน้ตเปล่าโดยไม่ตั้งใจ | AlertDialog · ลบ `console.log` ที่ค้าง | ไม่มี | กดถัดไปที่ตอนสุดท้าย → มีถาม |
| 1.3 | `components/project/rewrite-workspace.tsx` | ใช้ guard 0.5 + SaveState · ปุ่มกลับ flush ก่อนไป | เหมือน 1.1 | | | เหมือน 1.1 |
| 1.4 | `components/project/character/v2/overview-section.tsx` (~40-49) | เลิกเรียก AI autofill เองตอน blur → ปุ่ม "เติมช่องอื่นจากภาพรวม (AI)" ให้กดเอง และผลขึ้นเป็นข้อเสนอให้กดรับ | ขัดหลัก AI ต้องผู้ใช้เลือกเปิดเอง · ช่องเปลี่ยนเองใน 10 วิ | ใช้ `requestProfileAutofill` เดิม แค่ย้ายจุดเรียก · AI feature key เดิมใน AI_FEATURES | ผู้ใช้ที่ชินว่าเติมเองจะไม่เห็นอีก (ตั้งใจ) | แก้ภาพรวมแล้ว blur → ไม่มีอะไรเปลี่ยนเอง · กดปุ่ม → เห็นข้อเสนอ |
| 1.5 | `components/project/factions/factions-content.tsx` (228-243, 358, 407) | toast "บันทึกแล้ว" หลัง server ตอบเท่านั้น · เหลือการบันทึกแบบเดียว (autosave + SaveState, เอาปุ่มบันทึกออก) · ลบความสัมพันธ์/สถานะ มียืนยันหรือ undo | บอกว่าบันทึกแล้วทั้งที่อาจล้ม | | ปุ่มบันทึกหายไป ผู้ใช้อาจหา (SaveState แทน) | ตัดเน็ตแล้วแก้ → ไม่ขึ้น "บันทึกแล้ว" |
| 1.6 | `components/project/power/power-fields.tsx`, `power-rules-board.tsx` | SaveState ต่อบล็อก | บันทึกเงียบ | | | แก้ช่อง → เห็นสถานะ |
| 1.7 | `components/project/bible-import/bible-import-view.tsx` (73-77, 173) | หลังนำเข้า: เอารายการที่สำเร็จออก/ล็อก, แสดงทุกรายการที่ล้มพร้อมเหตุผล · "กลับไปแก้เอกสาร" ถามก่อนทิ้งผล AI · drop zone เป็น `<label>`/button จริง · checkbox จริง | นำเข้าซ้ำได้ = ข้อมูลซ้ำใน DB ที่ใช้ร่วม | ยังไม่ได้อ่าน server ว่ากันซ้ำไหม → อ่านก่อนลงมือ | | ทำให้ล้มครึ่งทาง → กดซ้ำไม่สร้างซ้ำ |
| 1.8 | `components/plot/playground/playground-board.tsx` (~2832) | "บันทึกทับด้วยของฉัน" มียืนยันและบอกว่าจะทับอะไร | คลิกเดียวทับงานคนอื่น/แท็บอื่น | AlertDialog | | — |
| 1.9 | `components/project/timeline/timeline-board.tsx` (~160) | ตรวจขัดแย้งล้ม → แสดง "ตรวจไม่สำเร็จ · ลองใหม่" ไม่ใช่ "ไม่มีขัดแย้ง" | บอกข้อมูลผิด | | | — |
| 1.10 | `components/dashboard/novel-actions.tsx` (40-99) | dialog ลบนิยายพูดความจริง "ย้ายไปถังขยะ กู้คืนได้ 7 วัน" + toast มีปุ่ม "เลิกทำ" + ลิงก์ถังขยะ · ไทยทั้งหมด | ตอนนี้บอกว่าย้อนไม่ได้ (ผิด) | ใช้ `restoreItem` จาก `server/trash.ts` ที่มีแล้ว | | ลบ → กดเลิกทำ → กลับมาบนชั้น |
| 1.11 | ถังขยะ `components/project/trash-list.tsx` | กู้คืนแล้วมี toast "เลิกทำ" (ตามแผนเดิม 6.1) + บอกว่ามาจากเรื่องไหน | ตกหล่นจากแผน redesign | ต้องมีฟังก์ชันย้ายกลับลงถัง → ถ้าไม่มี ข้าม "เลิกทำ" ของการกู้คืน | | — |
| 1.12 | `window.confirm` ~10 ไฟล์ | เปลี่ยนเป็น AlertDialog ของแอป | ผิดสไตล์ / ข้อความอังกฤษบางที่ | ทำ `useConfirm()` hook ตัวเดียว | | grep `confirm(` เหลือ 0 |

---

## เฟส 2 — ไทยทั้งแอป + ตัวอักษร

**2.1 แปล/เขียนใหม่ (ไทยทั้งหมด ไม่ปนอังกฤษ ยกเว้นชื่อเฉพาะ)**
- `components/dashboard/create-project-button.tsx` (dialog สร้างนิยาย, placeholder "The Lost Kingdom")
- `components/project/character/create-character-dialog.tsx` (ทั้งไฟล์, ช่อง "Character name (English)" → "ชื่อภาษาอื่น (ไม่บังคับ)")
- `components/project/character/character-list.tsx` ("Filter by", "All Characters", "View Details", "Delete Character", empty state)
- `app/dashboard/project/[id]/characters/page.tsx` (breadcrumb, empty, error)
- `components/project/timeline/create-scene-dialog.tsx` (ทั้งไฟล์)
- `components/plot/playground/canvas-item.tsx` (sticky note "Note", "Type your note here...", "Tone")
- `app/dashboard/project/[id]/relationships/**`, `graph/**`, `locations/**` (หัว, filter, empty, error)
- `app/dashboard/project/[id]/settings/page.tsx` ("Project Settings")
- `app/dashboard/project/[id]/page.tsx` ("Overview", "Never", "Untitled Note", วันที่ใช้ locale ไทย)
- `components/project/note-editor.tsx` (Saved/Saving/Unsaved, Zen Mode, Typewriter, toast อังกฤษ)
- `components/project/note-plot-panel.tsx` (คำอธิบายอังกฤษ + emoji 🌌⏱️⚖️🚪 → ไอคอน lucide)
- `components/project/rewrite-workspace.tsx` ("Diff", "ALL", "ORIGINAL CONTEXT PANEL", "Version N (Manual/Auto)" → มีวันเวลา)
- `components/project/power/power-level-dialog.tsx`, `power-detail-view.tsx` (toast อังกฤษ)
- `app/dashboard/(main)/ai-control/page.tsx` (ซ่อนแท็บ Python + `npm run ai list` หลังสวิตช์ "สำหรับนักพัฒนา")
- error ทั่วไป "Something went wrong" / "Not authenticated" ทุกที่ → ข้อความไทยที่บอกว่าเกิดอะไร + ทางแก้

**2.2 คำศัพท์**
- "ร่าง" 3 ความหมาย → "เขียนแล้ว/ยังไม่เขียน" (ฉาก) · "พล็อตยืนยันแล้ว/ยังไม่ยืนยัน" (สถานะ) · "ซ่อนคำเตือน" (โหมดกระดาน) — `timeline-board.tsx:233,445,516`, `scene-side-panel.tsx:107`
- "ระบบ" (worldSystems) ชนกับ "ระบบพลัง" → **ต้องตัดสิน** (เสนอ "กลไกโลก")
- เมนู "นำเข้าไบเบิล" ↔ หัว "นำเข้า Story Bible" → ใช้คำเดียวกัน
- คีย์ลัดโชว์ ⌘ บน Windows → ตรวจ OS แล้วโชว์ Ctrl

**2.3 ตัวอักษรไทยขั้นต่ำ (417 จุด / 94 ไฟล์)**
- แทน `text-[8px|9px|10px]` → `.text-label` (11px) · ตัด `uppercase` + `tracking-[...]` ที่ใช้กับข้อความไทย · mono คงไว้เฉพาะตัวเลข/รหัส
- ทำทีละ feature (ไม่ sed ทั้ง repo ทีเดียว) เพราะบางที่ layout คับ ต้องดูทีละจุด
- "One Stamp Rule": หนึ่งพื้นที่มีป้ายตัวพิมพ์ดีดได้หนึ่งอัน — ลบป้ายซ้ำในหน้าตัวละคร/สถิตินิยาย/rewrite
- Risk: ข้อความใหญ่ขึ้นอาจล้นการ์ดแคบ (การ์ดบนกระดาน, สันหนังสือ) → เช็คทีละหน้า

---

## เฟส 3 — โครงสร้าง / หาเจอ

| # | ไฟล์ | What | How | Risk |
|---|---|---|---|---|
| 3.1 | `components/project/character/character-list.tsx` | เปลี่ยนจาก carousel 8 คน/หน้า → ตารางการ์ดแน่น มีค้นหา เรียง (ชื่อ/บทบาท/ฝ่าย/แก้ล่าสุด) กรองฝ่าย · การ์ดเป็นลิงก์จริง กดด้วยคีย์บอร์ดได้ · carousel เก็บเป็นมุมมองเสริม "แกลเลอรี" | URL เก็บ `?q=&sort=` | ผู้ใช้ที่ชอบ carousel ยังเลือกได้ |
| 3.2 | `components/project/timeline/timeline-board.tsx`, `plot-page-tabs.tsx` | แยก "แท็บ" (2 อัน) ออกจาก "เครื่องมือ" (~8 อัน) → แถบเครื่องมือด้านขวา มีเส้นคั่น · โหมดซ่อนคำเตือนเป็นสวิตช์ · แท็บกดลูกศรได้ | เลิก `TAB_LIKE_TOOLS` | ตำแหน่งปุ่มเปลี่ยน |
| 3.3 | `components/project-sidebar.tsx`, `app/dashboard/project/[id]/layout.tsx` | เพิ่ม "ตั้งค่านิยาย" ในเมนู · แถบข้างกางตั้งต้นบนเดสก์ท็อป + ปุ่มกางที่มองเห็น · active state เลิกใช้ขอบซ้าย 2px | | — |
| 3.4 | ปุ่มที่โผล่เมื่อ hover (`world-index.tsx:103`, ชั้นหนังสือ ⋮, รายชื่อตัวละคร) | โชว์เมื่อ focus-within และบนจอสัมผัส (`pointer-coarse`) | | — |
| 3.5 | `components/project/world-timeline/world-timeline-board.tsx` (~202) | ลิงก์ฉากไป `/plot?focus=<id>` | | — |
| 3.6 | `app/dashboard/project/[id]/page.tsx` (~136) | ไม่มีเป้าหมาย → "ตั้งเป้าหมาย →" แทนเลข 50,000 ปลอม | | — |
| 3.7 | หน้าสร้างโลก: มุมมองเต็มของ ของ/ตำนาน/สิ่งมีชีวิต/ระบบ | เปิดในพื้นที่หลักเหมือนระบบพลัง แทนหน้าต่างซ้อน 90dvh · ปุ่ม "ดูทั้งหมด" มองเห็นตลอด | ใช้กลไก view เดียวกับ 'powers' | งานกลาง |
| 3.8 | `components/project/factions/factions-content.tsx` | ตัวแก้ฝ่ายจาก modal → แผงข้างแบบเดียวกับหน้าตัวละคร | | งานกลาง |

---

## เฟส 4 — ความสม่ำเสมอ / ขัดเงา

- **4.1 PageHeader** (0.3) ทุกหน้าในนิยายและแดชบอร์ด
- **4.2 ขอบสีด้านข้าง 4 จุด** → ขอบเต็ม/พื้นอ่อน: `worldbuilding/item-card.tsx:77`, `note-plot-panel.tsx:407`, `rewrite-workspace.tsx:1191`, `project-sidebar.tsx:102`
- **4.3 สีฮาร์ดโค้ดที่ไม่ใช่ข้อมูล** (~40 จุด จากตัวตรวจ) → token: `#888`, slate `#64748b/#475569`, `#E7E0D0`, rgba เงา, indigo/purple fallback `#6366f1/#8b5cf6/#3b82f6`, gradient น้ำเงินแทนรูปตัวละคร (`character-list.tsx:302`) · ทองที่ใช้เป็น "เตือน" → `--warning` (ถังขยะ, โควตา AI, changelog)
- **4.4 หน้า rewrite เงียบลง** (`rewrite-workspace.tsx`): ตัด noise-texture, เส้น gradient, progress gradient, ป้ายตัวพิมพ์ดีดทุกช่อง, ไอคอนกะพริบ · ปุ่มบันทึกเลิกกะพริบ → จุดสถานะนิ่ง · header 9 ปุ่ม → จัดกลุ่ม
- **4.5 หน้าสถิตินิยาย** (`app/dashboard/project/[id]/analytics`): แถบทองไล่สี+noise+hazard → การ์ดเรียบ ทองเฉพาะตัวเลข · เลิกจุดกะพริบ · ลด layout ตัวเลขใหญ่ (hero-metric)
- **4.6 หน้าภาพรวมบท** (`chapter-overview-board.tsx`): `bg-white/zinc` → token (ไม่ขาววาบในโหมดมืด) + breadcrumb
- **4.7 popover มืดตายตัว** `playground-board.tsx:2923` `bg-zinc-900` → token
- **4.8 Motion**: เปิดหนังสือ 800ms → ~250ms และเปลี่ยนหน้าทันทีไม่ต้องรอ (`bookshelf.tsx`, `book-open-overlay.tsx`) · animation เลื่อนรายชื่อตัวละคร 800ms → ≤250ms + reduced-motion · `animate-pulse` ที่ไม่ใช่ "กำลังทำงานจริง" ลบทิ้ง
- **4.9 การ์ดระบบพลัง**: rounded-2xl + ลอยตอน hover → ตามสเกล radius ของ DESIGN.md · ไอคอนสายฟ้าทองตลอด → สีปกติ (ทองเฉพาะตอน active)
- **4.10 Accessibility**: `aria-label` ปุ่มไอคอนทุกปุ่ม (152 ปุ่มไล่เช็ค) · แผงตัวละครเป็นปุ่ม/ลิงก์จริง · วงล้อสาย: รายการคู่สายเป็นปุ่มให้ใช้คีย์บอร์ดได้ · แท็บ `role=tab` มี tabpanel + ลูกศร · zen mode มีคีย์ลัดเปิดแถบควบคุม · heatmap มีข้อความให้ screen reader
- **4.11 ชั้นหนังสือ**: ค้นหา/เรียง + สลับมุมมองรายการ · สถานะเป็นข้อความที่ท้ายสัน (ไม่ใช่สีอย่างเดียว) · หัวข้อ "ชั้นหนังสือ" ซ้ำ 3 ที่ → 1 · ปุ่ม "เริ่มเล่มใหม่" ซ้ำ 2 ที่ → 1 · แถบข้างมีปุ่มหุบ 3 ปุ่ม → 1
- **4.12 Loading**: ข้อความ "กำลังโหลด…" → skeleton ในหน้าหลัก (ระบบพลัง, รายชื่อตัวละคร)
- **4.13 บั๊กเล็ก**: export ตัวละครส่ง id เป็นชื่อเรื่อง (`character-detail-content.tsx:201`) · บทบาทโชว์ซ้ำ 2 ที่ · import ที่ไม่ใช้ใน `layout.tsx`

**4.14 ไฟล์ที่ไม่มีใครเรียกแล้ว** (ลบ = ข้อ D ตาม CLAUDE.md → ผมส่งคำสั่งให้รันเอง): `ideas-view.tsx`, `idea-card.tsx`, `edit-idea-dialog.tsx`, `delete-all-ideas-button.tsx`, `group-frame.tsx`, `chrono-timeline-sheet.tsx`, `dashboard/ai-control/feature-card.tsx`, `power/powers-view.tsx`, `power/power-rules-panel.tsx`, `power/power-card.tsx` — ต้อง grep ยืนยันทีละไฟล์ก่อนว่าไม่มีที่ import

---

## เฟส 5 — ตรวจซ้ำ

1. ทุกเฟส: `npx tsc --noEmit` + `npm run check`
2. จบแต่ละเฟส: รัน `/impeccable critique` เฉพาะ feature ที่แตะ → ต้อง ≥32/40 ถ้าไม่ถึง ดูข้อที่ยังต่ำแล้วแก้ต่อ
3. **ต้องมีการเปิดดูหน้าจริง** — ตอนนี้แอปในเครื่องเปิดในเบราว์เซอร์ผมไม่ขึ้น คะแนนจากโค้ดอย่างเดียวจะไม่แม่นในหัวข้อ "สวย/ลำดับสายตา" → ใช้ Vercel preview ของ PR ให้คุณไล่ดู หรือแก้ปัญหาเปิด dev server ก่อน
4. changelog: ลงรายการใต้ `next` ทุกเฟส (ชนิด fixed/changed ตามจริง)

## ลำดับและขนาด (ประมาณ)

| เฟส | ขนาด | PR |
|---|---|---|
| 0 ของกลาง | เล็ก | รวมกับเฟส 1 |
| 1 ข้อมูลหาย | กลาง (12 ข้อ) | PR 1 — ทำก่อน เพราะกระทบข้อมูลจริง |
| 2 ไทย + ตัวอักษร | ใหญ่ (417 จุด + ~15 ไฟล์แปล) | PR 2 แยกต่อ feature ได้ |
| 3 โครงสร้าง | ใหญ่ (3.1, 3.7, 3.8 เป็นงานกลาง) | PR 3 |
| 4 ขัดเงา | ใหญ่ | PR 4 |
| 5 ตรวจซ้ำ | ทุกเฟส | — |

## ตัดสินแล้ว (2026-12-19)
1. "ระบบ" (worldSystems) เปลี่ยนชื่อเป็น **"กลไกโลก"**
2. รายชื่อตัวละคร: ผู้ใช้ให้อิสระ "อยากได้ความคิดสร้างสรรค์สูงสุด" → เฟส 3.1 ทำ mock ให้ดูก่อนลงมือ
3. หน้า rewrite: **คงเป็นหน้าแยก แค่ทำให้เงียบลง**
4. เวอร์ชันโน้ตอัตโนมัติ: **ทุก 10 นาที**

## ไม่ได้ทำในแผนนี้
- Mobile responsive (ยังเป็นงานแยก)
- ระบบพลัง 1a/1b ใน task.md (AI context / เตือนขัดกฎ)
- เปลี่ยน schema ใด ๆ
