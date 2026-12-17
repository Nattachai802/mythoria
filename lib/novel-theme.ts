// On-brand binding tones (dark, carry light text). Deterministic per novel.
const BINDINGS = [
    "oklch(0.24 0.03 250)", // carbon steel
    "oklch(0.30 0.07 255)", // steel blue
    "oklch(0.32 0.09 42)",  // copper
    "oklch(0.30 0.06 160)", // patina
    "oklch(0.31 0.10 25)",  // oxblood
    "oklch(0.33 0.08 70)",  // dark amber
]

export const NOVEL_STATUS: Record<string, { label: string; color: string }> = {
    draft: { label: "ฉบับร่าง", color: "oklch(0.60 0.02 250)" },
    in_progress: { label: "กำลังเขียน", color: "var(--forge-gold)" },
    completed: { label: "เขียนจบ", color: "var(--chart-4)" },
    published: { label: "เผยแพร่แล้ว", color: "var(--chart-3)" },
    archived: { label: "เก็บเข้าคลัง", color: "oklch(0.50 0.01 250)" },
}

function hashIndex(id: string, mod: number) {
    let h = 0
    for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0
    return h % mod
}

export function novelBindingColor(id: string) {
    return BINDINGS[hashIndex(id, BINDINGS.length)]
}
