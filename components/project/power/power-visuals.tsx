"use client";

// ภาพของระบบพลัง: สเปกตรัม Soft–Hard, วงล้อสาย, เส้นการอ่าน — วาดเอง (SVG/CSS) ไม่ต้องใช้ library
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

const SPECTRUM = "linear-gradient(90deg, oklch(0.42 0.08 300), oklch(0.55 0.08 230) 50%, oklch(0.75 0.18 85))";
export const GOOD = "oklch(0.72 0.12 160)";
export const CLASH = "oklch(0.66 0.16 25)";
const FALLBACK = ["oklch(0.68 0.17 35)", "oklch(0.68 0.12 230)", "oklch(0.62 0.09 75)", "oklch(0.74 0.09 160)", "oklch(0.80 0.14 100)", "oklch(0.70 0.10 300)"];

export const hardnessZone = (h: number) => (h < 30 ? "soft" : h < 70 ? "mid" : "hard");
export const hardnessLabel = (h: number) => ({ soft: "Soft", mid: "กลาง", hard: "Hard" })[hardnessZone(h)];

/** แถบเล็กในดัชนี */
export function MiniSpectrum({ value, className }: { value: number; className?: string }) {
    return (
        <span className={cn("relative inline-block h-1 w-12 shrink-0 rounded-full", className)} style={{ background: SPECTRUM }} title={`ความชัดของกฎ ${value}`}>
            <i className="absolute -top-[3px] h-2.5 w-0.5 -translate-x-1/2 rounded-sm bg-foreground" style={{ left: `${value}%` }} />
        </span>
    );
}

/** สเปกตรัมในการ์ด (อ่านอย่างเดียว) */
export function Spectrum({ value }: { value: number }) {
    return (
        <div>
            <div className="relative h-5">
                <div className="absolute inset-x-0 top-2 h-1 rounded-full" style={{ background: SPECTRUM }} />
                <div className="absolute top-0.5 size-4 -translate-x-1/2 rounded-full border-2 border-foreground bg-background transition-[left] duration-500" style={{ left: `${value}%` }} />
            </div>
            <div className="mt-1 flex justify-between text-[11px] text-muted-foreground">
                <span>อ่อน</span><span className="font-mono tabular-nums">{hardnessLabel(value)} {value}</span>
            </div>
        </div>
    );
}

const ZONES = [
    { z: "soft", t: "Soft", d: "ลึกลับ ใช้สร้างปัญหาหรือบรรยากาศ ไม่ควรใช้แก้ปัญหาหลัก" },
    { z: "mid", t: "กลาง", d: "แก้ปัญหาได้เท่าที่กฎเปิดเผยแล้ว" },
    { z: "hard", t: "Hard", d: "กฎชัด ผู้อ่านเข้าใจ ใช้แก้ปัญหาได้โดยไม่รู้สึกว่าโกง" },
];

/** สเปกตรัมใหญ่ ลากได้ · บันทึกตอนปล่อย */
export function SpectrumEditor({ value, onCommit }: { value: number; onCommit: (v: number) => void }) {
    const [v, setV] = useState(value);
    const [drag, setDrag] = useState(false);
    const bar = useRef<HTMLDivElement>(null);
    const snap = (n: number) => Math.max(0, Math.min(100, Math.round(n / 5) * 5));
    const fromX = (x: number) => { const r = bar.current!.getBoundingClientRect(); return snap(((x - r.left) / r.width) * 100); };
    const commit = (n: number) => { if (n !== value) onCommit(n); };
    return (
        <div>
            <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-muted-foreground">ความชัดของกฎ</span>
                <span className="font-mono text-sm tabular-nums">{v}</span>
            </div>
            <div ref={bar} className="relative mt-2 h-9 cursor-pointer touch-none"
                onPointerDown={(e) => { setDrag(true); e.currentTarget.setPointerCapture(e.pointerId); setV(fromX(e.clientX)); }}
                onPointerMove={(e) => drag && setV(fromX(e.clientX))}
                onPointerUp={(e) => { setDrag(false); const n = fromX(e.clientX); setV(n); commit(n); }}>
                <div className="absolute inset-x-0 top-[15px] h-1.5 rounded-full" style={{ background: SPECTRUM }} />
                <div role="slider" tabIndex={0} aria-label="ความชัดของกฎ (Soft 0 – Hard 100)" aria-valuemin={0} aria-valuemax={100} aria-valuenow={v}
                    onKeyDown={(e) => {
                        const d = e.key === "ArrowRight" || e.key === "ArrowUp" ? 5 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -5 : 0;
                        if (!d) return; e.preventDefault(); const n = snap(v + d); setV(n); commit(n);
                    }}
                    className={cn("absolute top-1 size-7 -translate-x-1/2 rounded-full border-2 border-foreground bg-background outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        !drag && "transition-[left] duration-300")}
                    style={{ left: `${v}%` }} />
            </div>
            <div className="mt-3 grid grid-cols-[3fr_4fr_3fr] gap-2">
                {ZONES.map((z) => (
                    <div key={z.z} className={cn("rounded-lg border px-2.5 py-2 text-xs text-muted-foreground transition-colors",
                        hardnessZone(v) === z.z ? "border-border bg-muted/40 text-foreground/80" : "border-transparent")}>
                        <b className="block text-sm font-medium text-foreground">{z.t}</b>{z.d}
                    </div>
                ))}
            </div>
        </div>
    );
}

export type WheelSchool = { id: string; name: string; color: string | null };

/** วงล้อสาย · เส้นระหว่างคู่ = ความเข้ากันได้ · onCycle = กดเส้นเพื่อวน ปกติ → เข้ากัน → ขัดกัน */
export function SchoolWheel({ schools, compat, size, onCycle }: {
    schools: WheelSchool[]; compat: Record<string, "good" | "clash">; size: "sm" | "lg"; onCycle?: (a: string, b: string) => void;
}) {
    const big = size === "lg";
    const r = big ? 78 : 44;
    const n = schools.length;
    const box = big ? { w: 260, h: 236, vb: "-130 -118 260 236" } : { w: 112, h: 112, vb: "-60 -60 120 120" };
    const pt = (i: number): [number, number] => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [Math.cos(a) * r, Math.sin(a) * r]; };
    const key = (a: string, b: string) => [a, b].sort().join("|");
    return (
        <svg width={box.w} height={box.h} viewBox={box.vb} className={cn("shrink-0", big && "mx-auto block")} role="img"
            aria-label={n ? `วงล้อ ${n} สาย` : "ยังไม่มีสาย"}>
            <circle r={r} fill="none" stroke="currentColor" className="text-border" strokeDasharray={n ? undefined : "3 4"} />
            {!n && <text textAnchor="middle" y={4} className="fill-muted-foreground" fontSize={11}>ไม่มีสาย</text>}
            {schools.flatMap((a, i) => schools.slice(i + 1).map((b, jj) => {
                const j = i + 1 + jj;
                const v = compat[key(a.id, b.id)];
                if (!big && !v) return null;
                const [x1, y1] = pt(i), [x2, y2] = pt(j);
                const stroke = v === "good" ? GOOD : v === "clash" ? CLASH : "oklch(0.93 0.01 85 / 0.1)";
                const label = `${a.name} กับ ${b.name}: ${v === "good" ? "เข้ากันดี" : v === "clash" ? "ขัดกัน" : "ปกติ"}`;
                return (
                    <g key={`${a.id}${b.id}`} className={onCycle ? "cursor-pointer" : undefined} onClick={onCycle ? () => onCycle(a.id, b.id) : undefined}>
                        <title>{label}</title>
                        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth={v ? (big ? 2.5 : 2) : 1} strokeDasharray={v === "clash" ? "5 4" : undefined} style={{ transition: "stroke .3s" }} />
                        {onCycle && <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="transparent" strokeWidth={14} />}
                    </g>
                );
            }))}
            {schools.map((s, i) => {
                const [x, y] = pt(i);
                return (
                    <g key={s.id}>
                        <circle cx={x} cy={y} r={big ? 13 : 7} fill={s.color ?? FALLBACK[i % FALLBACK.length]} stroke="var(--background)" strokeWidth={3} />
                        {big && <text x={x * 1.32} y={y * 1.32 + 4} fontSize={12} className="fill-muted-foreground"
                            textAnchor={Math.abs(x) < 8 ? "middle" : x > 0 ? "start" : "end"}>{s.name}</text>}
                    </g>
                );
            })}
        </svg>
    );
}

/**
 * เส้นการอ่าน: แกนบท · ช่วงที่ผู้อ่านรู้แล้วเป็นแถบทอง · ฉากที่ใช้พลังเป็นจุด (ก่อนรู้ = จุดเตือน)
 * knownIndex = บทที่ผู้อ่านรู้ (0-based) หรือ null = ยังไม่เปิดเผย
 */
export function ReadTrack({ chapters, knownIndex, flag, scenes }: {
    chapters: number; knownIndex: number | null; flag: string; scenes: { index: number; title: string }[];
}) {
    if (chapters < 2) return <p className="text-sm text-muted-foreground">ต้องมีอย่างน้อย 2 บทถึงจะแสดงเส้นการอ่าน</p>;
    const x = (i: number) => `${(i / (chapters - 1)) * 100}%`;
    const every = Math.ceil(chapters / 15); // บทเยอะ → โชว์เลขห่าง ๆ
    return (
        <div className="relative mx-2 h-[92px]" aria-label={knownIndex === null ? "ผู้อ่านยังไม่รู้กฎ" : `ผู้อ่านรู้ตั้งแต่บทที่ ${knownIndex + 1}`}>
            <div className="absolute inset-x-0 top-[46px] h-0.5 bg-border" />
            {knownIndex !== null && <div className="absolute right-0 top-[45px] h-1 rounded-full bg-primary" style={{ left: x(knownIndex) }} />}
            {Array.from({ length: chapters }, (_, i) => (
                <div key={i} className="absolute top-10 h-3.5 w-px bg-border" style={{ left: x(i) }}>
                    {(i % every === 0 || i === chapters - 1) && <span className="absolute left-[-12px] top-[18px] w-6 text-center font-mono text-[11px] text-muted-foreground">{i + 1}</span>}
                </div>
            ))}
            {knownIndex !== null && (
                <div className="absolute top-0 flex -translate-x-1/2 flex-col items-center gap-1 whitespace-nowrap text-[11px]" style={{ left: x(knownIndex) }}>
                    {flag}<i className="h-[26px] w-0.5 bg-foreground" />
                </div>
            )}
            {scenes.map((s, k) => {
                const early = knownIndex === null || s.index < knownIndex;
                return (
                    <div key={k} title={`บทที่ ${s.index + 1}: ${s.title}`} style={{ left: x(s.index) }}
                        className={cn("absolute top-[37px] grid size-5 -translate-x-1/2 place-items-center rounded-full border-2 bg-background font-mono text-[11px]",
                            early ? "border-primary text-primary shadow-[0_0_0_4px_oklch(0.75_0.18_85/0.12)]" : "border-muted-foreground")}>
                        {early ? "!" : ""}
                    </div>
                );
            })}
        </div>
    );
}
