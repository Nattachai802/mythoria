"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { requestProfileAutofill } from "@/server/character-autofill";
import { OVERVIEW_SOURCES } from "@/lib/character-autofill";
import { BookOpen, User, Flame, Target, Swords, Sparkles, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { Character } from "@/db/schema";
import { cn } from "@/lib/utils";
import { useCharacterText, type CharacterTextField } from "./use-section";
import { SaveBadge } from "./profile-section";
import { InfoHead } from "./inline-field";

/**
 * ข้อความที่อ่านและแก้ได้ในที่เดียว — textarea หน้าตาเหมือนย่อหน้า (ไม่มีกรอบ ไม่สลับโหมด)
 * พิมพ์ = บันทึกเองหลังหยุด 800ms · คลิกออก = บันทึกทันที · Esc = คืนค่าที่บันทึกล่าสุด
 */
export function EditableText({
    character,
    field,
    placeholder,
    className,
    multiline = true,
    required,
    label,
    showBadge = true,
}: {
    character: Character;
    field: CharacterTextField;
    placeholder: string;
    className?: string;
    multiline?: boolean;
    required?: boolean;
    label: string;
    showBadge?: boolean;
}) {
    const f = useCharacterText(character.id, field, character[field] as string | null, { required });
    // เดิมคลิกออกแล้ว AI เติมแท็บอื่นเอง → ขัดหลัก "AI ต้องผู้ใช้เลือกเอง" ย้ายไปเป็นปุ่ม AutofillButton
    const commit = () => f.commit();
    const common = {
        "aria-label": label,
        value: f.value,
        placeholder,
        onChange: (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => f.change(e.target.value),
        onBlur: commit,
        onKeyDown: (e: React.KeyboardEvent) => {
            if (e.key === "Escape") { f.revert(); (e.target as HTMLElement).blur(); }
            if (!multiline && e.key === "Enter") (e.target as HTMLElement).blur();
        },
        className: cn(
            "w-full bg-transparent outline-none rounded-sm -mx-1 px-1 transition-[background-color,box-shadow] duration-200",
            "placeholder:text-muted-foreground/45 hover:bg-muted/40 focus:bg-muted/50 focus:ring-1 focus:ring-[var(--forge-gold)]/50",
            className,
        ),
    };
    return (
        <div className="relative group/edit">
            {multiline
                ? <textarea {...common} rows={1} className={cn(common.className, "resize-none [field-sizing:content] min-h-[1.75em]")} />
                : <input {...common} />}
            {showBadge && (
                <span className="pointer-events-none absolute -top-5 right-0"><SaveBadge state={f.state} /></span>
            )}
        </div>
    );
}

function Section({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
    return (
        <section className="space-y-2">
            <div className="flex items-center gap-3">
                <span className="flex items-center gap-2 text-label font-medium text-muted-foreground whitespace-nowrap">
                    {icon}{title}
                </span>
                <span className="flex-1 h-px bg-border/70" />
            </div>
            {children}
        </section>
    );
}

function Sub({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
    return (
        <div className="space-y-1.5">
            <span className="flex items-center gap-1.5 text-label font-medium text-muted-foreground">{icon}{title}</span>
            {children}
        </div>
    );
}

const body = "text-base leading-relaxed";

/** AI แตกภาพรวม → เติมเฉพาะช่องที่ยังว่างในแท็บข้อมูลพื้นฐาน (ไม่ทับของที่เขียนไว้) · กดเองเท่านั้น */
function AutofillButton({ character }: { character: Character }) {
    const router = useRouter();
    const [busy, setBusy] = useState(false);
    const hasSource = (OVERVIEW_SOURCES as readonly string[]).some((k) => ((character as Record<string, unknown>)[k] as string | null)?.trim());
    if (!hasSource) return null;
    return (
        <div className="flex items-center gap-3 rounded-md border border-dashed border-border px-3 py-2">
            <p className="flex-1 text-label text-muted-foreground">ให้ AI อ่านภาพรวมแล้วเติมช่องที่ยังว่างในแท็บข้อมูลพื้นฐาน ช่องที่เขียนไว้แล้วไม่ถูกแตะ</p>
            <Button size="sm" variant="outline" disabled={busy} onClick={async () => {
                setBusy(true);
                const r = await requestProfileAutofill(character.id);
                if (!r.success) { setBusy(false); toast.error("เริ่มเติมข้อมูลไม่สำเร็จ ลองใหม่อีกครั้ง"); return; }
                toast("AI กำลังเติมช่องที่ยังว่าง ใช้เวลาราว 10 วินาที");
                // ponytail: ไม่รู้ว่า AI เสร็จเมื่อไหร่ — รีเฟรชครั้งเดียวหลัง 10 วิ · ทำ polling ถ้าช้ากว่านี้บ่อย
                setTimeout(() => { router.refresh(); setBusy(false); }, 10_000);
            }}>
                {busy ? <Loader2 className="size-3.5 animate-spin motion-reduce:animate-none" aria-hidden /> : <Sparkles className="size-3.5" aria-hidden />}
                เติมจากภาพรวม (AI)
            </Button>
        </div>
    );
}

export function OverviewSection({ character }: { character: Character }) {
    return (
        <div className="space-y-8">
            <AutofillButton character={character} />
            <Section icon={<BookOpen className="w-3 h-3" />} title="สรุป">
                <EditableText character={character} field="description" label="สรุปตัวละคร" className="text-[17px] leading-relaxed"
                    placeholder="+ เขียนสรุปสั้น ๆ ว่าตัวละครนี้คือใคร" />
            </Section>
            <Section icon={<User className="w-3 h-3" />} title="รูปลักษณ์">
                <EditableText character={character} field="appearance" label="รูปลักษณ์" className={body} placeholder="+ เขียนรูปลักษณ์" />
            </Section>
            <Section icon={<Flame className="w-3 h-3" />} title="บุคลิกภาพ">
                <EditableText character={character} field="personality" label="บุคลิกภาพ" className={body} placeholder="+ เขียนบุคลิกภาพ" />
            </Section>
            <Section icon={<BookOpen className="w-3 h-3" />} title="ปูมหลัง">
                <EditableText character={character} field="backstory" label="ปูมหลัง" className={body} placeholder="+ เขียนปูมหลัง" />
            </Section>
        </div>
    );
}

/** มิติตัวละคร (กลุ่ม ① แรงขับ) — คอลัมน์ข้อความเดิมของ characters */
export function DimensionsSection({ character }: { character: Character }) {
    return (
        <div>
            <InfoHead label="มิติตัวละคร" sub="ต้องการอะไร · ทำไม · อะไรขวาง"
                info={<>
                    <p><b>เป้าหมาย</b> — สิ่งที่ตัวละครอยากได้ในเรื่องนี้ ยิ่งจับต้องได้ยิ่งดี</p>
                    <p><b>แรงจูงใจ</b> — ทำไมถึงอยากได้ (ความรู้สึกหรืออดีตที่ผลักดัน)</p>
                    <p><b>ความขัดแย้ง</b> — ปัญหาหรือคนที่ขวางทาง เป็นเรื่องของพล็อต ไม่ใช่นิสัย</p>
                </>} />
            <div className="grid sm:grid-cols-3 gap-x-6 gap-y-4">
                <Sub icon={<Target className="w-3 h-3 text-emerald-500" />} title="เป้าหมาย">
                    <EditableText character={character} field="goals" label="เป้าหมาย" className={body} placeholder="+ ต้องการอะไร" />
                </Sub>
                <Sub icon={<Flame className="w-3 h-3 text-[var(--forge-amber)]" />} title="แรงจูงใจ">
                    <EditableText character={character} field="motivation" label="แรงจูงใจ" className={body} placeholder="+ ทำไมถึงต้องการ" />
                </Sub>
                <Sub icon={<Swords className="w-3 h-3 text-red-500" />} title="ความขัดแย้ง">
                    <EditableText character={character} field="conflict" label="ความขัดแย้ง" className={body} placeholder="+ อะไรขวางอยู่" />
                </Sub>
            </div>
        </div>
    );
}

/** จุดแข็ง/จุดอ่อน (กลุ่ม ② นิสัย) */
export function StrengthsSection({ character }: { character: Character }) {
    return (
        <div className="grid sm:grid-cols-2 gap-6">
            <div>
                <InfoHead label="จุดแข็ง" sub="ความสามารถหรือคุณสมบัติที่พึ่งได้"
                    info={<p>สิ่งที่ช่วยให้ตัวละครรอดหรือชนะ — ผู้อ่านควรได้เห็นมันใช้งานจริงในฉาก ไม่ใช่แค่ถูกบอก</p>} />
                <EditableText character={character} field="strengths" label="จุดแข็ง" className={body} placeholder="+ เก่งอะไร" />
            </div>
            <div>
                <InfoHead label="จุดอ่อน" sub="จุดที่พลาดหรือถูกโจมตีได้"
                    info={<p>จุดอ่อนที่ดีสร้างปัญหาในพล็อตได้จริง และมักเป็นด้านกลับของจุดแข็ง เช่น ภักดี → ถูกหลอกใช้ง่าย</p>} />
                <EditableText character={character} field="weaknesses" label="จุดอ่อน" className={body} placeholder="+ พลาดตรงไหน" />
            </div>
        </div>
    );
}
