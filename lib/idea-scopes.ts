/**
 * คลังโน้ตไอเดีย — คำศัพท์กลางที่ทั้ง server และหน้าจอใช้ร่วมกัน (pure module, client-safe)
 */

/** "จะใช้ที่ไหน" ของโน้ต — เก็บใน idea_vault.scopes */
export const IDEA_SCOPES = ["character", "faction", "location", "power", "worldbuilding", "plot", "scene"] as const;
export type IdeaScope = (typeof IDEA_SCOPES)[number];

export const IDEA_SCOPE_LABEL: Record<IdeaScope, string> = {
    character: "ตัวละคร",
    faction: "ฝ่าย",
    location: "สถานที่",
    power: "พลัง",
    worldbuilding: "โลก",
    plot: "พล็อต",
    scene: "ฉาก",
};

export const isIdeaScope = (v: unknown): v is IdeaScope =>
    typeof v === "string" && (IDEA_SCOPES as readonly string[]).includes(v);

/** กรองค่าที่ไม่อยู่ในชุด + ตัดซ้ำ — ใช้ทุกครั้งก่อนเขียน scopes ลง DB */
export const cleanScopes = (v: unknown): IdeaScope[] =>
    Array.isArray(v) ? [...new Set(v.filter(isIdeaScope))] : [];

/** category เดิมของตาราง ideas → scopes (general / ค่าอื่น = ยังไม่ระบุ) */
export const scopesFromCategory = (category: string | null | undefined): IdeaScope[] =>
    category === "plot" || category === "character" || category === "worldbuilding" ? [category] : [];

/** ชนิดของจริงที่โน้ตผูกได้ — ชื่อตรงกับ EntityType ใน server/registry */
export const VAULT_LINK_TARGETS = ["character", "faction", "location", "power", "lore", "timelineEvent"] as const;
export type VaultLinkTarget = (typeof VAULT_LINK_TARGETS)[number];
export const isVaultLinkTarget = (v: unknown): v is VaultLinkTarget =>
    typeof v === "string" && (VAULT_LINK_TARGETS as readonly string[]).includes(v);

export type VaultLinkRelation = "about" | "used_in";

/** ผูกกับ entity ชนิดนี้ = ถือว่ามี scope นี้ตอนแสดง (คำนวณตอนอ่าน ไม่เก็บซ้ำ) */
export const SCOPE_OF_TARGET: Partial<Record<VaultLinkTarget, IdeaScope>> = {
    character: "character",
    faction: "faction",
    location: "location",
    power: "power",
    lore: "worldbuilding",
    timelineEvent: "scene",
};

/** ข้อความยาวเกินนี้ หรือมีขึ้นบรรทัด = โหมดเอกสาร */
export const VAULT_DOC_THRESHOLD = 300;
export const isDocText = (v: string) => v.length > VAULT_DOC_THRESHOLD || v.includes("\n");

/** หัวเรื่องจากเอกสารที่วาง = บรรทัดแรกที่ไม่ว่าง ตัดที่ 120 ตัวอักษร */
export const headlineOf = (v: string) => (v.split("\n").find(l => l.trim())?.trim() ?? "").slice(0, 120);

// ============================================
// ช่องรายละเอียดของโน้ต — idea_vault.fields (jsonb)
// ============================================

/** สถานะการพัฒนาไอเดีย (ไม่มีค่า = ดิบ) */
export const NOTE_STATUSES = ["raw", "developing", "ready", "paused"] as const;
export type NoteStatus = (typeof NOTE_STATUSES)[number];
export const NOTE_STATUS_LABEL: Record<NoteStatus, string> = {
    raw: "ดิบ", developing: "กำลังพัฒนา", ready: "พร้อมใช้", paused: "พักไว้",
};

/** น่าจะใช้เป็นอะไร — คนละแกนกับ scopes (scopes = ใช้ในส่วนไหนของเรื่อง) */
export const USAGE_AS = ["twist", "dialogue", "image", "rule", "theme", "conflict", "foreshadow"] as const;
export type UsageAs = (typeof USAGE_AS)[number];
export const USAGE_AS_LABEL: Record<UsageAs, string> = {
    twist: "หักมุม", dialogue: "บทพูด", image: "ภาพฉาก", rule: "กฎของโลก",
    theme: "ธีม", conflict: "ปม/ความขัดแย้ง", foreshadow: "ปูเรื่อง",
};

export const SOURCE_KINDS = ["self", "book", "film", "news", "talk", "dream", "web"] as const;
export type SourceKind = (typeof SOURCE_KINDS)[number];
export const SOURCE_KIND_LABEL: Record<SourceKind, string> = {
    self: "คิดเอง", book: "หนังสือ", film: "หนัง/ซีรีส์", news: "ข่าว/บทความ",
    talk: "บทสนทนา", dream: "ความฝัน", web: "เว็บ",
};

export interface VaultFields {
    keyPoints?: string[];
    usageAs?: UsageAs[];
    usageNote?: string;
    sourceKind?: SourceKind;
    status?: NoteStatus;
}

const pick = <T extends string>(set: readonly T[], v: unknown): T | undefined =>
    typeof v === "string" && (set as readonly string[]).includes(v) ? (v as T) : undefined;

/** กรอง/ตัดค่าที่มาจาก client ก่อนเขียนลง DB — ว่างหมด = null (ไม่เก็บ {} เปล่า) */
export function cleanFields(v: unknown): VaultFields | null {
    if (!v || typeof v !== "object") return null;
    const o = v as Record<string, unknown>;
    const out: VaultFields = {};
    if (Array.isArray(o.keyPoints)) {
        const kp = o.keyPoints.filter((x): x is string => typeof x === "string").map(x => x.trim().slice(0, 500)).filter(Boolean).slice(0, 30);
        if (kp.length) out.keyPoints = kp;
    }
    if (Array.isArray(o.usageAs)) {
        const u = [...new Set(o.usageAs.map(x => pick(USAGE_AS, x)).filter((x): x is UsageAs => !!x))];
        if (u.length) out.usageAs = u;
    }
    if (typeof o.usageNote === "string" && o.usageNote.trim()) out.usageNote = o.usageNote.trim().slice(0, 5000);
    const sk = pick(SOURCE_KINDS, o.sourceKind); if (sk) out.sourceKind = sk;
    const st = pick(NOTE_STATUSES, o.status); if (st && st !== "raw") out.status = st;
    return Object.keys(out).length ? out : null;
}

/** อ่านจาก DB อย่างปลอดภัย (null / ค่าเก่า) */
export const fieldsOf = (n: { fields?: unknown }): VaultFields => cleanFields(n.fields) ?? {};
