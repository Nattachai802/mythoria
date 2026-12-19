// บทบาทตัวละคร — ชื่อและสีชุดเดียวทั้งแอป (เดิมมี 3 ชุดใน 3 ไฟล์ สีไม่ตรงกัน)
export const CHARACTER_ROLES = {
    protagonist: { label: "ตัวเอก", dot: "bg-primary", badge: "border-primary/45 bg-primary/15 text-foreground" },
    antagonist: { label: "ตัวร้าย", dot: "bg-destructive", badge: "border-destructive/45 bg-destructive/10 text-foreground" },
    supporting: { label: "ตัวรอง", dot: "bg-success", badge: "border-success/45 bg-success/10 text-foreground" },
    minor: { label: "ตัวประกอบ", dot: "bg-muted-foreground", badge: "border-border bg-muted text-muted-foreground" },
} as const;

export type CharacterRole = keyof typeof CHARACTER_ROLES;
export const roleOf = (r: string | null | undefined) => CHARACTER_ROLES[(r ?? "") as CharacterRole] ?? CHARACTER_ROLES.minor;
