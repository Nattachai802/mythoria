"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { createPowerRule, updatePowerRule, deletePowerRule } from "@/server/power-rule";
import type { PowerRule } from "@/db/schema";
import { ChapterSelect, type ChapterOpt } from "./power-fields";

// แยกตาม Sanderson: ข้อจำกัด (ทำอะไรไม่ได้) ≠ ราคา (ใช้แล้วเสียอะไร) ≠ จุดอ่อน (ศัตรูใช้โต้กลับได้)
export const RULE_KIND_META: Record<string, { label: string; hint: string }> = {
    limit: { label: "ข้อจำกัด", hint: "สิ่งที่พลังทำไม่ได้ เช่น ใช้ได้เฉพาะกลางคืน" },
    cost: { label: "ราคาที่ต้องจ่าย", hint: "สิ่งที่เสียทุกครั้งที่ใช้ เช่น อายุขัย ความทรงจำ" },
    weakness: { label: "จุดอ่อน", hint: "ช่องโหว่ที่ศัตรูใช้โต้กลับได้" },
    condition: { label: "เงื่อนไขก่อนใช้", hint: "ต้องทำอะไรก่อน เช่น ต้องแตะตัว ต้องพูดคำ" },
    vow: { label: "คำสาบาน", hint: "ยอมผูกมัดตัวเองเพื่อแลกพลังที่แรงขึ้น" },
    forbidden: { label: "ข้อห้าม", hint: "ทำแล้วผิดกฎของโลก" },
};
const KINDS = Object.keys(RULE_KIND_META);
const WEIGHT: Record<string, string> = { light: "เบา", medium: "กลาง", heavy: "หนัก" };

export type RuleScope = { systemId?: string | null; schoolId?: string | null; powerId?: string | null };

/** กฎที่เป็นของขอบเขตนี้เอง */
export function ownRules(rules: PowerRule[], s: RuleScope) {
    return rules.filter((r) => {
        const pIds = (r.powerIds as string[] | null) ?? [];
        if (s.powerId) return pIds.includes(s.powerId);
        if (s.schoolId) return r.schoolId === s.schoolId && !pIds.length;
        if (s.systemId) return r.systemId === s.systemId && !r.schoolId && !pIds.length;
        return !r.systemId && !r.schoolId && !pIds.length;
    });
}

/** กฎที่พลังได้รับมาจากชั้นบน (ทั้งเรื่อง / ระบบ / สาย) */
export function inheritedRules(rules: PowerRule[], power: { systemId: string | null; schoolId: string | null }) {
    return [
        ...ownRules(rules, {}),
        ...(power.systemId ? ownRules(rules, { systemId: power.systemId }) : []),
        ...(power.schoolId ? ownRules(rules, { schoolId: power.schoolId }) : []),
    ];
}

type Props = {
    novelId: string;
    rules: PowerRule[];
    scope: RuleScope;
    inherited?: PowerRule[];
    chapters: ChapterOpt[];
    onChanged: () => void;
};

export function PowerRulesBoard({ novelId, rules, scope, inherited = [], chapters, onChanged }: Props) {
    const mine = ownRules(rules, scope);
    return (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-2.5">
            {KINDS.map((k) => (
                <KindColumn
                    key={k}
                    kind={k}
                    novelId={novelId}
                    scope={scope}
                    rules={mine.filter((r) => r.kind === k)}
                    inherited={inherited.filter((r) => r.kind === k)}
                    chapters={chapters}
                    onChanged={onChanged}
                />
            ))}
        </div>
    );
}

function KindColumn({ kind, novelId, scope, rules, inherited, chapters, onChanged }: {
    kind: string; novelId: string; scope: RuleScope; rules: PowerRule[]; inherited: PowerRule[]; chapters: ChapterOpt[]; onChanged: () => void;
}) {
    const meta = RULE_KIND_META[kind];
    const [draft, setDraft] = useState("");
    const add = async () => {
        const title = draft.trim();
        if (!title) return;
        const res = await createPowerRule(novelId, {
            title, kind,
            systemId: scope.systemId ?? null,
            schoolId: scope.schoolId ?? null,
            ...(scope.powerId ? { powerIds: [scope.powerId] } : {}),
        });
        if (!res.success) { toast.error(res.error ?? "เพิ่มกฎไม่สำเร็จ"); return; }
        setDraft("");
        onChanged();
    };
    return (
        <section className={cn("rounded-xl border p-3", rules.length + inherited.length ? "border-border bg-card" : "border-dashed border-border")}>
            <h4 className="flex items-baseline justify-between text-sm font-medium">{meta.label}<span className="font-mono text-xs tabular-nums text-muted-foreground">{rules.length + inherited.length}</span></h4>
            <p className="mb-2 text-xs text-muted-foreground">{meta.hint}</p>
            {kind === "weakness" && !rules.length && !inherited.length && (
                <p className="mb-2 text-xs text-primary">ยังไม่มีจุดอ่อน ศัตรูจะไม่มีทางรับมือ</p>
            )}
            <ul className="space-y-1.5">
                {inherited.map((r) => (
                    <li key={r.id} className="rounded-md bg-muted/40 px-2 py-1.5 text-sm text-muted-foreground" title="กฎจากระบบ/สาย/ทั้งเรื่อง แก้ได้ที่ต้นทาง">
                        {r.title} <span className="text-xs">· สืบทอด</span>
                    </li>
                ))}
                {rules.map((r) => <RuleRow key={r.id} rule={r} novelId={novelId} chapters={chapters} onChanged={onChanged} />)}
            </ul>
            <div className="mt-2 flex gap-1.5">
                <Input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") add(); }}
                    placeholder={`เพิ่ม${meta.label}`} className="h-8 text-sm" aria-label={`เพิ่ม${meta.label}`} />
                <Button size="icon" variant="outline" className="size-8 shrink-0" onClick={add} aria-label="เพิ่ม"><Plus className="size-4" /></Button>
            </div>
        </section>
    );
}

function RuleRow({ rule, novelId, chapters, onChanged }: { rule: PowerRule; novelId: string; chapters: ChapterOpt[]; onChanged: () => void }) {
    const [open, setOpen] = useState(false);
    const [title, setTitle] = useState(rule.title);
    const [desc, setDesc] = useState(rule.description ?? "");
    const [boost, setBoost] = useState(rule.vowBoost ?? "");
    const [penalty, setPenalty] = useState(rule.vowPenalty ?? "");
    const exceptions = rule.exceptions ?? [];

    // updatePowerRule ต้องมี title ทุกครั้ง — ส่งชื่อปัจจุบันไปด้วยเสมอ
    const save = async (patch: Omit<Partial<Parameters<typeof updatePowerRule>[2]>, "title">) => {
        const res = await updatePowerRule(rule.id, novelId, { kind: rule.kind, severity: rule.severity, ...patch, title: title.trim() || rule.title });
        if (!res.success) { toast.error(res.error ?? "บันทึกกฎไม่สำเร็จ"); return; }
        onChanged();
    };
    const remove = async () => {
        const res = await deletePowerRule(rule.id, novelId);
        if (!res.success) { toast.error(res.error ?? "ลบกฎไม่สำเร็จ"); return; }
        onChanged();
    };

    return (
        <li className="rounded-md border border-border">
            <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open}
                className="flex w-full items-center gap-2 px-2 py-1.5 text-left text-sm outline-none hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring">
                <span className="min-w-0 flex-1">{rule.title}</span>
                {rule.weight && <span className="text-xs text-muted-foreground">{WEIGHT[rule.weight]}</span>}
                {rule.severity === "soft" && <span className="text-xs text-muted-foreground">ยืดหยุ่น</span>}
                {!rule.revealedChapterId && <span className="text-xs text-muted-foreground" title="ผู้อ่านยังไม่รู้กฎนี้">ซ่อน</span>}
            </button>
            {open && (
                <div className="space-y-2 border-t border-border p-2">
                    <Input value={title} onChange={(e) => setTitle(e.target.value)} onBlur={() => title.trim() && title !== rule.title && save({})}
                        className="h-8 text-sm" aria-label="ชื่อกฎ" />
                    <Textarea value={desc} rows={2} onChange={(e) => setDesc(e.target.value)} onBlur={() => desc !== (rule.description ?? "") && save({ description: desc })}
                        placeholder="ขยายความ ตัวอย่าง" className="text-sm" aria-label="คำอธิบายกฎ" />
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                        <Seg value={rule.severity} options={{ hard: "ฝ่าฝืนไม่ได้", soft: "ยืดหยุ่น" }} onChange={(v) => save({ severity: v })} label="ความเข้ม" />
                        {rule.kind === "cost" && <Seg value={rule.weight ?? ""} options={WEIGHT} onChange={(v) => save({ weight: v })} label="ความหนักของราคา" />}
                    </div>
                    {rule.kind === "vow" && (
                        <div className="grid gap-1.5">
                            <Input value={boost} onChange={(e) => setBoost(e.target.value)} onBlur={() => boost !== (rule.vowBoost ?? "") && save({ vowBoost: boost })}
                                placeholder="ได้อะไรเพิ่ม" className="h-8 text-sm" aria-label="สิ่งที่ได้จากคำสาบาน" />
                            <Input value={penalty} onChange={(e) => setPenalty(e.target.value)} onBlur={() => penalty !== (rule.vowPenalty ?? "") && save({ vowPenalty: penalty })}
                                placeholder="ผิดคำสาบานแล้วโดนอะไร" className="h-8 text-sm" aria-label="บทลงโทษ" />
                        </div>
                    )}
                    <ChapterSelect label="ผู้อ่านรู้กฎนี้ตั้งแต่บท" chapters={chapters} value={rule.revealedChapterId} onChange={(v) => save({ revealedChapterId: v })} />
                    <div className="space-y-1">
                        <p className="text-xs font-medium">ข้อยกเว้นที่ตั้งใจ</p>
                        {exceptions.map((ex, i) => (
                            <div key={i} className="flex items-start gap-1.5 text-xs">
                                <span className="flex-1">{chapters.find((c) => c.id === ex.chapterId)?.title ?? "ไม่ระบุบท"}: {ex.reason}{ex.explained ? " (อธิบายไว้ในเรื่อง)" : ""}</span>
                                <button type="button" aria-label="ลบข้อยกเว้น" className="text-muted-foreground hover:text-destructive"
                                    onClick={() => save({ exceptions: exceptions.filter((_, j) => j !== i) })}><Trash2 className="size-3.5" /></button>
                            </div>
                        ))}
                        <ExceptionAdd chapters={chapters} onAdd={(ex) => save({ exceptions: [...exceptions, ex] })} />
                    </div>
                    <Button size="sm" variant="ghost" className="h-7 text-destructive" onClick={remove}><Trash2 className="size-3.5" /> ลบกฎ</Button>
                </div>
            )}
        </li>
    );
}

function ExceptionAdd({ chapters, onAdd }: { chapters: ChapterOpt[]; onAdd: (ex: { chapterId: string | null; reason: string; explained: boolean }) => void }) {
    const [reason, setReason] = useState("");
    const [chapterId, setChapterId] = useState<string | null>(null);
    const [explained, setExplained] = useState(false);
    return (
        <div className="space-y-1 rounded-md bg-muted/30 p-1.5">
            <ChapterSelect label="บท" chapters={chapters} value={chapterId} onChange={setChapterId} emptyLabel="ไม่ระบุบท" />
            <Input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="ทำไมกฎนี้ถูกยกเว้น" className="h-7 text-xs" aria-label="เหตุผลของข้อยกเว้น" />
            <div className="flex items-center justify-between">
                <label className="flex items-center gap-1.5 text-xs">
                    <input type="checkbox" checked={explained} onChange={(e) => setExplained(e.target.checked)} /> อธิบายไว้ในเรื่อง
                </label>
                <Button size="sm" variant="outline" className="h-7 text-xs" disabled={!reason.trim()}
                    onClick={() => { onAdd({ chapterId, reason: reason.trim(), explained }); setReason(""); setExplained(false); }}>เพิ่มข้อยกเว้น</Button>
            </div>
        </div>
    );
}

function Seg({ value, options, onChange, label }: { value: string; options: Record<string, string>; onChange: (v: string) => void; label: string }) {
    return (
        <div role="group" aria-label={label} className="inline-flex rounded-md border border-border p-0.5">
            {Object.entries(options).map(([k, v]) => (
                <button key={k} type="button" aria-pressed={value === k} onClick={() => value !== k && onChange(k)}
                    className={cn("rounded px-2 py-0.5 transition-colors", value === k ? "bg-accent text-foreground" : "text-muted-foreground hover:text-foreground")}>
                    {v}
                </button>
            ))}
        </div>
    );
}
