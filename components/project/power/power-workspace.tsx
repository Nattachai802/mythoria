"use client";
import { Skeleton } from "@/components/ui/skeleton";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ExternalLink, FolderInput, Layers, Plus, Sparkles, Trash2, UserPlus, Zap } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Collapsible, CollapsibleChevron, CollapsiblePanel, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
    AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
    AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";
import {
    getPowerTree, createPowerSystem, updatePowerSystem, deletePowerSystem, assignPowersToSystem,
    createPowerSchool, updatePowerSchool, deletePowerSchool, upsertPowerKnowledge, deletePowerKnowledge,
} from "@/server/power-system";
import { createPower, updatePower, deletePower } from "@/server/power";
import { importLimitationsAsRules } from "@/server/power-rule";
import { assignPowerToCharacter, updateCharacterPower } from "@/server/character-power";
import { ACCESS_LEVELS } from "./power-access-field";
import { PowerRulesBoard, inheritedRules, ownRules } from "./power-rules-board";
import { ChapterSelect, SaveTags, SaveText, SelectField, type ChapterOpt } from "./power-fields";
import { revealStatus } from "@/lib/power-reveal";
import { ReadTrack, SchoolWheel, Spectrum, SpectrumEditor } from "./power-visuals";

type Tree = Extract<Awaited<ReturnType<typeof getPowerTree>>, { success: true }>["data"];
type Sel = { kind: "system" | "school" | "power"; id: string } | null;
type Props = {
    novelId: string;
    characters: { id: string; name: string }[];
    worldSystems: { id: string; name: string; category?: string | null }[];
    initialPick?: Sel;
};

const ACCESS_OPTS = [{ value: "", label: "ไม่ระบุ" }, ...Object.entries(ACCESS_LEVELS).map(([value, v]) => ({ value, label: v.label }))];
const IMPACT_TOPICS = ["สังคม", "เศรษฐกิจ", "ศาสนา", "การเมือง · กฎหมาย", "สงคราม"];


// พื้นที่ทำงานระบบพลัง: ต้นไม้ ระบบ → สาย → พลัง (ซ้าย) + ตัวแก้ (ขวา) · ดู docs/power-system-design.md
export function PowerWorkspace({ novelId, characters, worldSystems, initialPick = null }: Props) {
    const [tree, setTree] = useState<Tree | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [sel, setSel] = useState<Sel>(initialPick);

    const reload = useCallback(async () => {
        const res = await getPowerTree(novelId);
        if (res.success) { setTree(res.data); setError(null); } else setError(res.error);
    }, [novelId]);
    useEffect(() => { reload(); }, [reload]);

    // ทุก mutation: เช็คผล → แจ้งเมื่อล้ม → โหลดใหม่
    const run = useCallback(async <T extends { success: boolean; error?: string }>(p: Promise<T>, fail = "บันทึกไม่สำเร็จ") => {
        const res = await p;
        if (!res.success) toast.error(res.error ?? fail); else await reload();
        return res;
    }, [reload]);

    if (error) return <p className="p-6 text-sm text-destructive">{error}</p>;
    if (!tree) return (
        <div className="grid gap-4 p-6 [grid-template-columns:repeat(auto-fill,minmax(280px,1fr))]" aria-busy="true" aria-label="กำลังโหลดระบบพลัง">
            {[0, 1, 2].map((i) => <Skeleton key={i} className="h-40 rounded-lg" />)}
        </div>
    );

    const chapters: ChapterOpt[] = tree.chapters;
    return (
        <div className="flex h-full min-h-0 gap-0">
            <PowerTreeNav tree={tree} sel={sel} onSel={setSel} novelId={novelId} run={run} />
            <div className="min-h-0 flex-1 overflow-y-auto border-l border-border p-5">
                {!sel && <Overview tree={tree} novelId={novelId} chapters={chapters} run={run} reload={reload} onSel={setSel} />}
                {sel?.kind === "system" && <SystemEditor key={sel.id} id={sel.id} tree={tree} novelId={novelId} chapters={chapters} worldSystems={worldSystems} run={run} reload={reload} onDeleted={() => setSel(null)} onSel={setSel} />}
                {sel?.kind === "school" && <SchoolEditor key={sel.id} id={sel.id} tree={tree} novelId={novelId} chapters={chapters} run={run} reload={reload} onDeleted={() => setSel(null)} onSel={setSel} />}
                {sel?.kind === "power" && <PowerEditor key={sel.id} id={sel.id} tree={tree} novelId={novelId} chapters={chapters} characters={characters} run={run} reload={reload} onDeleted={() => setSel(null)} />}
            </div>
        </div>
    );
}

type Run = <T extends { success: boolean; error?: string }>(p: Promise<T>, fail?: string) => Promise<T>;

/** ฉากที่ใช้พลังในชุดนี้ ก่อนผู้อ่านรู้กฎ (หรือผู้อ่านยังไม่เคยรู้) */
function earlyScenes(tree: Tree, powerIds: string[], order: Map<string, number>) {
    return tree.sceneUses.filter((u) => {
        const p = tree.powers.find((x) => x.id === u.powerId);
        if (!p || !powerIds.includes(p.id)) return false;
        const st = revealStatus(u.chapterId, p.revealedChapterId, order);
        return st === "early" || st === "unrevealed";
    });
}

/** กฎทั้งหมดที่ตกกับระบบนี้ (ระบบ + สายของมัน + พลังในระบบ) */
function systemRules(tree: Tree, systemId: string) {
    const schoolIds = tree.schools.filter((x) => x.systemId === systemId).map((x) => x.id);
    const powerIds = tree.powers.filter((p) => p.systemId === systemId).map((p) => p.id);
    return tree.rules.filter((r) => r.systemId === systemId || (r.schoolId && schoolIds.includes(r.schoolId))
        || ((r.powerIds as string[] | null) ?? []).some((id) => powerIds.includes(id)));
}

const CARD_KINDS: [string, string][] = [["limit", "ข้อจำกัด"], ["cost", "ราคา"], ["weakness", "จุดอ่อน"], ["condition", "เงื่อนไข"], ["vow", "สาบาน"]];

function Overview({ tree, novelId, chapters, run, reload, onSel }: {
    tree: Tree; novelId: string; chapters: ChapterOpt[]; run: Run; reload: () => Promise<void>; onSel: (s: Sel) => void;
}) {
    const order = new Map(chapters.map((c, i) => [c.id, i]));
    const unassigned = tree.powers.filter((p) => !p.systemId);
    const globalRules = ownRules(tree.rules, {});
    const create = async () => {
        const res = await run(createPowerSystem(novelId, "ระบบพลังใหม่"), "สร้างระบบไม่สำเร็จ");
        if (res.success && res.data) onSel({ kind: "system", id: res.data.id });
    };
    return (
        <div className="mx-auto max-w-[1120px] space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="font-display text-[28px] font-medium leading-tight">ระบบพลัง</h1>
                    <p className="mt-1 font-mono text-xs tabular-nums text-muted-foreground">
                        {tree.systems.length} ระบบ · {tree.schools.length} สาย · {tree.powers.length} พลัง · {tree.rules.length} กฎ
                    </p>
                </div>
                <Button onClick={create}><Plus className="size-4" /> สร้างระบบ</Button>
            </div>

            {tree.systems.length === 0 ? (
                <div className="max-w-xl space-y-3 rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground">
                    <p className="text-base font-medium text-foreground">ยังไม่มีระบบพลัง</p>
                    <p>หนึ่งเรื่องมีได้หลายระบบ แต่ละระบบแบ่งเป็นสาย และพลังแต่ละตัวมีข้อจำกัด ราคา จุดอ่อน แยกกัน</p>
                    <ul className="list-disc space-y-1 pl-5">
                        <li>พลังแก้ปัญหาในเรื่องได้แค่ไหน ขึ้นกับว่าผู้อ่านเข้าใจกฎของมันแค่ไหน</li>
                        <li>ข้อจำกัดน่าสนใจกว่าตัวพลัง</li>
                        <li>ขยายของที่มีให้ลึกก่อนเพิ่มพลังใหม่</li>
                    </ul>
                </div>
            ) : (
                <div className="grid grid-cols-[repeat(auto-fill,minmax(330px,1fr))] gap-4">
                    {tree.systems.map((s) => {
                        const schools = tree.schools.filter((x) => x.systemId === s.id);
                        const ps = tree.powers.filter((p) => p.systemId === s.id);
                        const rules = systemRules(tree, s.id);
                        const users = new Set(tree.holders.filter((h) => ps.some((p) => p.id === h.powerId)).map((h) => h.characterId)).size;
                        const early = earlyScenes(tree, ps.map((p) => p.id), order).length;
                        const known = s.revealedChapterId ? order.get(s.revealedChapterId) : undefined;
                        const noWeak = ps.length > 0 && !rules.some((r) => r.kind === "weakness") && !ownRules(tree.rules, {}).some((r) => r.kind === "weakness");
                        return (
                            <button key={s.id} type="button" onClick={() => onSel({ kind: "system", id: s.id })}
                                className="flex flex-col gap-4 rounded-lg border border-border bg-card p-5 text-left outline-none transition-[border-color] duration-200 hover:border-foreground/20 focus-visible:ring-2 focus-visible:ring-ring">
                                <div>
                                    <h3 className="font-display text-lg font-medium leading-snug">{s.name}</h3>
                                    <p className="text-xs text-muted-foreground">{[...(s.sources ?? []), s.access ? ACCESS_OPTS.find((o) => o.value === s.access)?.label : null].filter(Boolean).join(" · ") || "ยังไม่ระบุแหล่งพลัง"}</p>
                                </div>
                                <Spectrum value={s.hardness} />
                                <div className="flex items-center gap-4">
                                    <SchoolWheel size="sm" schools={schools} compat={s.compatibility ?? {}} />
                                    <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-sm">
                                        <dt className="text-muted-foreground">สาย</dt><dd className="tabular-nums">{schools.length || "—"}</dd>
                                        <dt className="text-muted-foreground">พลัง</dt><dd className="tabular-nums">{ps.length}</dd>
                                        <dt className="text-muted-foreground">ผู้ใช้</dt><dd className="tabular-nums">{users} คน</dd>
                                        <dt className="text-muted-foreground">ผู้อ่านรู้</dt><dd className={known === undefined ? "text-muted-foreground" : "tabular-nums"}>{known === undefined ? "ยังไม่เปิดเผย" : `บทที่ ${known + 1}`}</dd>
                                    </dl>
                                </div>
                                <div className="flex gap-1">
                                    {CARD_KINDS.map(([k, label]) => {
                                        const n = rules.filter((r) => r.kind === k).length;
                                        return (
                                            <span key={k} className="flex-1 rounded-md bg-muted/40 pb-1 pt-1.5 text-center text-[11px] text-muted-foreground">
                                                <b className={cn("block font-mono text-[15px] font-medium leading-tight", n ? "text-foreground" : "text-muted-foreground")}>{n}</b>{label}
                                            </span>
                                        );
                                    })}
                                </div>
                                {early > 0 ? (
                                    <p className="flex items-center gap-2 rounded-lg bg-primary/10 px-2.5 py-2 text-xs text-primary"><AlertTriangle className="size-3.5" aria-hidden /> {early} ฉากใช้พลังก่อนผู้อ่านรู้กฎ</p>
                                ) : noWeak ? (
                                    <p className="rounded-lg bg-muted/40 px-2.5 py-2 text-xs text-muted-foreground">ยังไม่มีจุดอ่อน ศัตรูไม่มีทางโต้กลับ</p>
                                ) : s.hardness < 30 ? (
                                    <p className="rounded-lg bg-muted/40 px-2.5 py-2 text-xs text-muted-foreground">Soft ใช้สร้างปัญหาได้ ไม่ควรใช้แก้ปัญหา</p>
                                ) : null}
                            </button>
                        );
                    })}
                </div>
            )}

            {unassigned.length > 0 && (
                <button type="button" onClick={() => onSel({ kind: "power", id: unassigned[0].id })}
                    className="flex w-full items-center gap-3 rounded-xl border border-dashed border-border px-5 py-4 text-left hover:border-foreground/25">
                    <FolderInput className="size-4 text-muted-foreground" aria-hidden />
                    <span><b className="font-medium">ยังไม่จัดระบบ {unassigned.length} พลัง</b><small className="block text-muted-foreground">ติ๊กเลือกในต้นไม้ซ้ายแล้วย้ายเข้าระบบได้</small></span>
                </button>
            )}

            <Block title={`กฎของทั้งเรื่อง (${globalRules.length})`} hint="ใช้กับทุกพลังในเรื่อง ไม่ว่าอยู่ระบบไหน" defaultOpen={false}>
                <PowerRulesBoard novelId={novelId} rules={tree.rules} scope={{}} chapters={chapters} onChanged={reload} />
            </Block>
        </div>
    );
}

// ─── ต้นไม้ซ้าย ───

function PowerTreeNav({ tree, sel, onSel, novelId, run }: { tree: Tree; sel: Sel; onSel: (s: Sel) => void; novelId: string; run: Run }) {
    const [newSystem, setNewSystem] = useState("");
    const unassigned = tree.powers.filter((p) => !p.systemId || !tree.systems.some((s) => s.id === p.systemId));
    const [picked, setPicked] = useState<Set<string>>(new Set());
    const [moveTo, setMoveTo] = useState("");

    const addSystem = async () => {
        const res = await run(createPowerSystem(novelId, newSystem || "ระบบพลังใหม่"), "สร้างระบบไม่สำเร็จ");
        if (res.success && res.data) { setNewSystem(""); onSel({ kind: "system", id: res.data.id }); }
    };
    const moveSelected = async () => {
        if (!moveTo || !picked.size) return;
        const res = await run(assignPowersToSystem(novelId, [...picked], moveTo), "ย้ายพลังไม่สำเร็จ");
        if (res.success) { toast.success(`ย้าย ${res.moved} พลังเข้าระบบแล้ว`); setPicked(new Set()); }
    };

    const row = (kind: NonNullable<Sel>["kind"], id: string, name: string, depth: number, icon: React.ReactNode, extra?: React.ReactNode) => {
        const on = sel?.kind === kind && sel.id === id;
        return (
            <button key={`${kind}:${id}`} type="button" aria-pressed={on} onClick={() => onSel({ kind, id })}
                style={{ paddingLeft: 8 + depth * 14 }}
                className={cn("flex h-8 w-full items-center gap-2 rounded-md pr-2 text-left text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    on ? "bg-accent" : "hover:bg-accent/60")}>
                {icon}<span className="min-w-0 flex-1 truncate">{name}</span>{extra}
            </button>
        );
    };

    return (
        <nav aria-label="ต้นไม้ระบบพลัง" className="flex w-64 shrink-0 flex-col">
            <div className="min-h-0 flex-1 space-y-1 overflow-y-auto pr-2">
                <button type="button" aria-pressed={!sel} onClick={() => onSel(null)}
                    className={cn("mb-2 flex h-8 w-full items-center gap-2 rounded-md px-2 text-left text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring", !sel ? "bg-accent" : "hover:bg-accent/60")}>
                    <Layers className="size-3.5 text-muted-foreground" aria-hidden /> ภาพรวมทุกระบบ
                </button>
                {tree.systems.length === 0 && <p className="px-2 py-1 text-xs text-muted-foreground">ยังไม่มีระบบ สร้างระบบแรกด้านล่าง</p>}
                {tree.systems.map((s) => {
                    const schools = tree.schools.filter((x) => x.systemId === s.id);
                    const loose = tree.powers.filter((p) => p.systemId === s.id && !schools.some((x) => x.id === p.schoolId));
                    return (
                        <TreeGroup key={s.id} defaultOpen
                            head={row("system", s.id, s.name, 0, <Layers className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />,
                                <span className="font-mono text-[11px] tabular-nums text-muted-foreground">{s.hardness}</span>)}>
                            {schools.map((sc) => (
                                <div key={sc.id}>
                                    {row("school", sc.id, sc.name, 1, <span className="size-2 shrink-0 rounded-full bg-muted-foreground/50" style={sc.color ? { background: sc.color } : undefined} aria-hidden />)}
                                    {tree.powers.filter((p) => p.schoolId === sc.id).map((p) => row("power", p.id, p.name, 2, <Zap className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />))}
                                </div>
                            ))}
                            {loose.map((p) => row("power", p.id, p.name, 1, <Zap className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />))}
                        </TreeGroup>
                    );
                })}

                {unassigned.length > 0 && (
                    <TreeGroup defaultOpen={tree.systems.length === 0}
                        head={<div className="flex h-8 items-center gap-2 px-2 text-sm text-muted-foreground"><FolderInput className="size-3.5" aria-hidden /> ยังไม่จัดระบบ <span className="ml-auto font-mono text-[11px]">{unassigned.length}</span></div>}>
                        {unassigned.map((p) => (
                            <div key={p.id} className="flex items-center gap-1 pl-3">
                                {tree.systems.length > 0 && (
                                    <input type="checkbox" aria-label={`เลือก ${p.name}`} checked={picked.has(p.id)}
                                        onChange={(e) => setPicked((s) => { const n = new Set(s); if (e.target.checked) n.add(p.id); else n.delete(p.id); return n; })} />
                                )}
                                <div className="min-w-0 flex-1">{row("power", p.id, p.name, 0, <Zap className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />)}</div>
                            </div>
                        ))}
                        {picked.size > 0 && (
                            <div className="mt-1 flex gap-1.5 pl-3">
                                <select aria-label="ย้ายเข้าระบบ" className="h-8 min-w-0 flex-1 rounded-md border border-input bg-background px-2 text-sm" value={moveTo} onChange={(e) => setMoveTo(e.target.value)}>
                                    <option value="">ย้ายเข้าระบบ…</option>
                                    {tree.systems.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                                </select>
                                <Button size="sm" className="h-8" disabled={!moveTo} onClick={moveSelected}>ย้าย {picked.size}</Button>
                            </div>
                        )}
                    </TreeGroup>
                )}
            </div>
            <div className="flex gap-1.5 border-t border-border pt-2 pr-2">
                <Input value={newSystem} onChange={(e) => setNewSystem(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") addSystem(); }}
                    placeholder="ชื่อระบบใหม่" className="h-8 text-sm" aria-label="ชื่อระบบใหม่" />
                <Button size="sm" className="h-8 shrink-0" onClick={addSystem}><Plus className="size-4" /> ระบบ</Button>
            </div>
        </nav>
    );
}

function TreeGroup({ head, children, defaultOpen }: { head: React.ReactNode; children: React.ReactNode; defaultOpen?: boolean }) {
    const [open, setOpen] = useState(!!defaultOpen);
    return (
        <Collapsible open={open} onOpenChange={setOpen}>
            <div className="flex items-center">
                <CollapsibleTrigger asChild>
                    <button type="button" aria-label={open ? "พับ" : "ขยาย"} data-state={open ? "open" : "closed"}
                        className="grid size-6 shrink-0 place-items-center rounded outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        <CollapsibleChevron open={open} />
                    </button>
                </CollapsibleTrigger>
                <div className="min-w-0 flex-1">{head}</div>
            </div>
            <CollapsiblePanel><div className="pb-1">{children}</div></CollapsiblePanel>
        </Collapsible>
    );
}

// ─── ส่วนประกอบของตัวแก้ ───

function Block({ title, hint, children, defaultOpen = true }: { title: string; hint?: string; children: React.ReactNode; defaultOpen?: boolean }) {
    const [open, setOpen] = useState(defaultOpen);
    return (
        <section className="border-t border-border py-4 first:border-t-0 first:pt-0">
            <Collapsible open={open} onOpenChange={setOpen}>
                <CollapsibleTrigger asChild>
                    <button type="button" data-state={open ? "open" : "closed"} className="flex w-full items-center gap-2 text-left text-sm font-medium">
                        <CollapsibleChevron open={open} /> {title}
                    </button>
                </CollapsibleTrigger>
                <CollapsiblePanel>
                    {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
                    <div className="mt-3 space-y-3">{children}</div>
                </CollapsiblePanel>
            </Collapsible>
        </section>
    );
}

function ConfirmDelete({ label, detail, onConfirm }: { label: string; detail: string; onConfirm: () => void }) {
    const [open, setOpen] = useState(false);
    return (
        <>
            <Button size="sm" variant="ghost" className="text-destructive" onClick={() => setOpen(true)}><Trash2 className="size-3.5" /> {label}</Button>
            <AlertDialog open={open} onOpenChange={setOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>{label}?</AlertDialogTitle>
                        <AlertDialogDescription>{detail}</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>ยกเลิก</AlertDialogCancel>
                        <AlertDialogAction onClick={onConfirm} className="bg-destructive text-white hover:bg-destructive/90">{label}</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}

// ─── ระบบ ───

function SystemEditor({ id, tree, novelId, chapters, worldSystems, run, reload, onDeleted, onSel }: {
    id: string; tree: Tree; novelId: string; chapters: ChapterOpt[]; worldSystems: Props["worldSystems"]; run: Run; reload: () => Promise<void>; onDeleted: () => void; onSel: (s: Sel) => void;
}) {
    const s = tree.systems.find((x) => x.id === id);
    const [newSchool, setNewSchool] = useState("");
    if (!s) return <p className="text-sm text-muted-foreground">ไม่พบระบบนี้ (อาจถูกลบแล้ว)</p>;
    const save = (patch: Parameters<typeof updatePowerSystem>[2]) => run(updatePowerSystem(id, novelId, patch));
    const schools = tree.schools.filter((x) => x.systemId === id);
    const impact = s.worldImpact ?? [];
    const compat = s.compatibility ?? {};
    const cosmos = worldSystems.filter((w) => w.category === "cosmology");

    const pairKey = (a: string, b: string) => [a, b].sort().join("|");
    const cycle = (a: string, b: string) => {
        const k = pairKey(a, b);
        const next = { ...compat };
        const cur = compat[k];
        if (!cur) next[k] = "good"; else if (cur === "good") next[k] = "clash"; else delete next[k];
        save({ compatibility: next });
    };

    const order = new Map(chapters.map((c, i) => [c.id, i]));
    const sysPowers = tree.powers.filter((p) => p.systemId === id);
    const known = s.revealedChapterId ? order.get(s.revealedChapterId) ?? null : null;
    const scenes = tree.sceneUses.filter((u) => sysPowers.some((p) => p.id === u.powerId) && u.chapterId && order.has(u.chapterId))
        .map((u) => ({ index: order.get(u.chapterId!)!, title: u.title }));
    const sysRules = systemRules(tree, id);
    const knownRules = sysRules.filter((r) => r.revealedChapterId).length;

    return (
        <div className="mx-auto max-w-[1120px]">
            <div className="mb-5">
                <h1 className="font-display text-[28px] font-medium leading-tight">{s.name}</h1>
                {s.description && <p className="mt-1 max-w-[68ch] text-sm text-muted-foreground">{s.description}</p>}
            </div>
            <div className="mb-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] gap-5">
                <section className="rounded-lg border border-border bg-card p-5">
                    <SpectrumEditor key={s.hardness} value={s.hardness} onCommit={(v) => save({ hardness: v })} />
                    <div className="mt-5 flex items-baseline justify-between">
                        <span className="text-sm font-medium text-muted-foreground">ผู้อ่านรู้ระบบนี้ตามบท</span>
                        <span className="font-mono text-xs tabular-nums text-muted-foreground">รู้กฎแล้ว {knownRules} / {sysRules.length}</span>
                    </div>
                    <ReadTrack chapters={chapters.length} knownIndex={known} flag="รู้ว่าระบบมีอยู่" scenes={scenes} />
                </section>
                <section className="rounded-lg border border-border bg-card p-5">
                    <div className="mb-3 flex items-baseline justify-between">
                        <span className="text-sm font-medium text-muted-foreground">วงล้อสาย</span>
                        {schools.length >= 2 && <span className="text-xs text-muted-foreground">กดเส้นเพื่อเปลี่ยน</span>}
                    </div>
                    <SchoolWheel size="lg" schools={schools} compat={compat} onCycle={schools.length >= 2 ? cycle : undefined} />
                    <div className="mt-2 flex justify-center gap-4 text-[11px] text-muted-foreground">
                        <span className="flex items-center gap-1.5"><i className="h-0.5 w-3.5 rounded-full" style={{ background: "oklch(0.72 0.12 160)" }} />เข้ากันดี</span>
                        <span className="flex items-center gap-1.5"><i className="h-0.5 w-3.5 rounded-full" style={{ background: "oklch(0.66 0.16 25)" }} />ขัดกัน</span>
                        <span className="flex items-center gap-1.5"><i className="h-0.5 w-3.5 rounded-full bg-border" />ปกติ</span>
                    </div>
                </section>
            </div>
            <Block title="ระบบ" defaultOpen={false}>
                <SaveText label="ชื่อระบบ" value={s.name} onSave={(v) => save({ name: v })} />
                <SaveText label="คำอธิบาย" value={s.description} multiline onSave={(v) => save({ description: v })} />
                <div className="grid gap-3 sm:grid-cols-2">
                    <SaveTags label="กลไก (คั่นด้วย ,)" value={s.mechanisms} placeholder="สัญญา, ท่องคาถา, สิ่งของ, สายเลือด" onSave={(v) => save({ mechanisms: v })} />
                    <SaveTags label="แหล่งพลัง (คั่นด้วย ,)" value={s.sources} placeholder="พลังชีวิต, ธรรมชาติ, เทพ" onSave={(v) => save({ sources: v })} />
                </div>
                <ChapterSelect label="ผู้อ่านรู้ว่าระบบนี้มีอยู่ตั้งแต่บท" chapters={chapters} value={s.revealedChapterId} onChange={(v) => save({ revealedChapterId: v })} />
            </Block>

            <Block title="ใครใช้ได้" hint="ถ้าไม่รู้ว่าคนทั่วไปทำได้แค่ไหน ผู้อ่านจะไม่รู้ว่าอะไรน่าทึ่ง" defaultOpen={false}>
                <SelectField label="ใครใช้ระบบนี้ได้" value={s.access ?? ""} options={ACCESS_OPTS} onChange={(v) => save({ access: v })} />
                <SaveText label="เงื่อนไข / วิธีปลุกพลัง" value={s.accessNote} onSave={(v) => save({ accessNote: v })} placeholder="ต้องเกิดในตระกูล… / ฝึกสิบปี / ถูกบังคับเปิด" />
                <SaveText label="คนทั่วไปทำได้แค่ไหน" value={s.baseline} onSave={(v) => save({ baseline: v })} />
                <SaveText label="สังคมรู้ไหมว่ามีพลังนี้" value={s.secrecy} multiline rows={2} onSave={(v) => save({ secrecy: v })} placeholder="ชาวบ้านไม่รู้ / รัฐรู้แต่ปิดข่าว / ศาลรับเป็นหลักฐาน" />
            </Block>

            <Block title={`ผลกระทบต่อโลก (${impact.length})`} hint="ถ้าพลังนี้มีอยู่จริง เศรษฐกิจ การเมือง ศาสนา สงคราม จะเปลี่ยนไปอย่างไร" defaultOpen={false}>
                {impact.map((w, i) => (
                    <div key={i} className="flex items-start gap-2">
                        <div className="w-40 shrink-0"><SaveText label="หัวข้อ" value={w.topic} onSave={(v) => save({ worldImpact: impact.map((x, j) => (j === i ? { ...x, topic: v } : x)) })} /></div>
                        <div className="flex-1"><SaveText label="เปลี่ยนอย่างไร" value={w.text} multiline rows={2} onSave={(v) => save({ worldImpact: impact.map((x, j) => (j === i ? { ...x, text: v } : x)) })} /></div>
                        <button type="button" aria-label="ลบหัวข้อ" className="mt-6 text-muted-foreground hover:text-destructive" onClick={() => save({ worldImpact: impact.filter((_, j) => j !== i) })}><Trash2 className="size-4" /></button>
                    </div>
                ))}
                <div className="flex flex-wrap gap-1.5">
                    {IMPACT_TOPICS.filter((t) => !impact.some((w) => w.topic === t)).map((t) => (
                        <Button key={t} size="sm" variant="outline" className="h-7 text-xs" onClick={() => save({ worldImpact: [...impact, { topic: t, text: "" }] })}><Plus className="size-3" /> {t}</Button>
                    ))}
                    <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={() => save({ worldImpact: [...impact, { topic: "หัวข้อใหม่", text: "" }] })}><Plus className="size-3" /> หัวข้ออื่น</Button>
                </div>
            </Block>

            <Block title={`สาย (${schools.length})`} hint="แบ่งพลังเป็นสายตามความถนัด ลำดับคือตำแหน่งบนวงล้อ" defaultOpen={schools.length === 0}>
                <ul className="space-y-1">
                    {schools.map((sc) => (
                        <li key={sc.id}>
                            <button type="button" onClick={() => onSel({ kind: "school", id: sc.id })} className="flex h-8 w-full items-center gap-2 rounded-md px-2 text-left text-sm hover:bg-accent/60">
                                <span className="size-2 rounded-full bg-muted-foreground/50" style={sc.color ? { background: sc.color } : undefined} aria-hidden />
                                <span className="flex-1">{sc.name}</span>
                                <span className="font-mono text-[11px] text-muted-foreground">{tree.powers.filter((p) => p.schoolId === sc.id).length} พลัง</span>
                            </button>
                        </li>
                    ))}
                </ul>
                <div className="flex gap-1.5">
                    <Input value={newSchool} onChange={(e) => setNewSchool(e.target.value)} placeholder="ชื่อสายใหม่" className="h-8 text-sm" aria-label="ชื่อสายใหม่"
                        onKeyDown={async (e) => { if (e.key === "Enter") { const r = await run(createPowerSchool(novelId, id, newSchool)); if (r.success) setNewSchool(""); } }} />
                    <Button size="sm" className="h-8" onClick={async () => { const r = await run(createPowerSchool(novelId, id, newSchool)); if (r.success) setNewSchool(""); }}><Plus className="size-4" /> สาย</Button>
                </div>
            </Block>

            <Block title={`กฎของทั้งระบบ (${ownRules(tree.rules, { systemId: id }).length})`} hint="ทุกพลังในระบบนี้รับกฎเหล่านี้ไปด้วย" defaultOpen={false}>
                <PowerRulesBoard novelId={novelId} rules={tree.rules} scope={{ systemId: id }} chapters={chapters} onChanged={reload} />
            </Block>

            {cosmos.length > 0 && (
                <Block title="ผูกกับจักรวาลวิทยา" hint="กฎของพลังเปลี่ยนเมื่อข้ามมิติหรือเปล่า เขียนไว้ที่ระบบจักรวาลวิทยาที่ผูก" defaultOpen={false}>
                    {cosmos.map((c) => {
                        const on = (s.cosmologyIds ?? []).includes(c.id);
                        return (
                            <label key={c.id} className="flex items-center gap-2 text-sm">
                                <input type="checkbox" checked={on}
                                    onChange={() => save({ cosmologyIds: on ? (s.cosmologyIds ?? []).filter((x) => x !== c.id) : [...(s.cosmologyIds ?? []), c.id] })} />
                                {c.name}
                            </label>
                        );
                    })}
                </Block>
            )}

            <div className="border-t border-border pt-4">
                <ConfirmDelete label="ลบระบบ" detail={`สาย ${schools.length} สายของระบบนี้จะถูกลบ พลังยังอยู่และกลับไปอยู่ใน "ยังไม่จัดระบบ" ส่วนกฎของระบบและสายจะย้ายไปผูกกับพลังที่เคยอยู่ในนั้น`}
                    onConfirm={async () => { const r = await run(deletePowerSystem(id, novelId), "ลบระบบไม่สำเร็จ"); if (r.success) onDeleted(); }} />
            </div>
        </div>
    );
}

// ─── สาย ───

function SchoolEditor({ id, tree, novelId, chapters, run, reload, onDeleted, onSel }: {
    id: string; tree: Tree; novelId: string; chapters: ChapterOpt[]; run: Run; reload: () => Promise<void>; onDeleted: () => void; onSel: (s: Sel) => void;
}) {
    const sc = tree.schools.find((x) => x.id === id);
    const [newPower, setNewPower] = useState("");
    if (!sc) return <p className="text-sm text-muted-foreground">ไม่พบสายนี้ (อาจถูกลบแล้ว)</p>;
    const save = (patch: Parameters<typeof updatePowerSchool>[2]) => run(updatePowerSchool(id, novelId, patch));
    const inSchool = tree.powers.filter((p) => p.schoolId === id);
    const addPower = async () => {
        const created = await createPower({ name: newPower.trim() || "พลังใหม่", novelId });
        if (!created.success || !created.data) { toast.error("สร้างพลังไม่สำเร็จ"); return; }
        const r = await run(updatePower(created.data.id, { systemId: sc.systemId, schoolId: id }));
        if (r.success) { setNewPower(""); onSel({ kind: "power", id: created.data.id }); }
    };
    return (
        <div className="mx-auto max-w-[1120px]">
            <h1 className="mb-5 font-display text-[28px] font-medium leading-tight">{sc.name}</h1>
            <Block title="สาย">
                <SaveText label="ชื่อสาย" value={sc.name} onSave={(v) => save({ name: v })} />
                <SaveText label="คำอธิบาย / นิสัยของคนสายนี้" value={sc.description} multiline onSave={(v) => save({ description: v })} />
                <SaveText label="วิธีตรวจว่าใครเป็นสายนี้" value={sc.detection} onSave={(v) => save({ detection: v })} placeholder="พิธีน้ำกับใบไม้ / ทดสอบตอนอายุ 12" />
                <div className="flex flex-wrap items-center gap-4">
                    <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={sc.isSpecial} onChange={(e) => save({ isSpecial: e.target.checked })} /> สายพิเศษ / ข้อยกเว้น</label>
                    <label className="flex items-center gap-2 text-sm">สี <input key={sc.color ?? ""} type="color" defaultValue={sc.color ?? "#94a3b8"} onBlur={(e) => e.target.value !== sc.color && save({ color: e.target.value })} aria-label="สีของสาย" /></label>
                </div>
            </Block>
            <Block title={`พลังในสายนี้ (${inSchool.length})`}>
                <ul className="space-y-1">
                    {inSchool.map((p) => (
                        <li key={p.id}><button type="button" onClick={() => onSel({ kind: "power", id: p.id })} className="flex h-8 w-full items-center gap-2 rounded-md px-2 text-left text-sm hover:bg-accent/60"><Zap className="size-3.5 text-muted-foreground" aria-hidden /> {p.name}</button></li>
                    ))}
                </ul>
                <div className="flex gap-1.5">
                    <Input value={newPower} onChange={(e) => setNewPower(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") addPower(); }} placeholder="ชื่อพลังใหม่" className="h-8 text-sm" aria-label="ชื่อพลังใหม่" />
                    <Button size="sm" className="h-8" onClick={addPower}><Plus className="size-4" /> พลัง</Button>
                </div>
            </Block>
            <Block title="กฎของสายนี้">
                <PowerRulesBoard novelId={novelId} rules={tree.rules} scope={{ schoolId: id }} chapters={chapters} onChanged={reload} />
            </Block>
            <div className="border-t border-border pt-4">
                <ConfirmDelete label="ลบสาย" detail="พลังในสายนี้ยังอยู่ในระบบ แค่ไม่มีสาย ส่วนกฎของสายจะย้ายไปผูกกับพลังที่เคยอยู่ในสายนี้"
                    onConfirm={async () => { const r = await run(deletePowerSchool(id, novelId), "ลบสายไม่สำเร็จ"); if (r.success) onDeleted(); }} />
            </div>
        </div>
    );
}

// ─── พลัง ───

function PowerEditor({ id, tree, novelId, chapters, characters, run, reload, onDeleted }: {
    id: string; tree: Tree; novelId: string; chapters: ChapterOpt[]; characters: Props["characters"]; run: Run; reload: () => Promise<void>; onDeleted: () => void;
}) {
    const p = tree.powers.find((x) => x.id === id);
    const [addChar, setAddChar] = useState("");
    const inherited = useMemo(() => (p ? inheritedRules(tree.rules, p) : []), [p, tree.rules]);
    if (!p) return <p className="text-sm text-muted-foreground">ไม่พบพลังนี้ (อาจถูกลบแล้ว)</p>;

    const save = (patch: Parameters<typeof updatePower>[1]) => run(updatePower(id, patch));
    const schools = tree.schools.filter((x) => x.systemId === p.systemId);
    const levels = tree.levels.filter((l) => l.powerId === id);
    const holders = tree.holders.filter((h) => h.powerId === id);
    const legacy = ((p.limitations as string[] | null) ?? []).filter(Boolean);
    const all = [...inherited, ...ownRules(tree.rules, { powerId: id })];
    const noCostOrLimit = !all.some((r) => r.kind === "limit" || r.kind === "cost");
    const order = new Map(chapters.map((c, i) => [c.id, i]));
    const uses = tree.sceneUses.filter((u) => u.powerId === id).map((u) => ({ ...u, status: revealStatus(u.chapterId, p.revealedChapterId, order) }));
    const hardness = tree.systems.find((s) => s.id === p.systemId)?.hardness;

    const sysName = tree.systems.find((x) => x.id === p.systemId)?.name;
    const schoolName = tree.schools.find((x) => x.id === p.schoolId)?.name;
    const knownIdx = p.revealedChapterId ? order.get(p.revealedChapterId) ?? null : null;
    const sceneDots = uses.filter((u) => u.chapterId && order.has(u.chapterId)).map((u) => ({ index: order.get(u.chapterId!)!, title: u.title }));

    return (
        <div className="mx-auto max-w-[1120px]">
            <div className="mb-5">
                <h1 className="font-display text-[28px] font-medium leading-tight">{p.name}</h1>
                <p className="mt-1 max-w-[80ch] text-sm text-muted-foreground">{[sysName ?? "ยังไม่จัดระบบ", schoolName, p.description].filter(Boolean).join(" · ")}</p>
            </div>
            <Block title="กายวิภาคของพลัง" hint="ข้อจำกัดน่าสนใจกว่าตัวพลัง กฎจากระบบ สาย และทั้งเรื่องแสดงเป็น “สืบทอด”">
                {noCostOrLimit && (
                    <p className="flex items-center gap-1.5 rounded-md border border-border bg-muted/30 px-2 py-1.5 text-xs text-muted-foreground">
                        <Sparkles className="size-3.5" aria-hidden /> พลังนี้ยังไม่มีข้อจำกัดหรือราคาเลย ตัวละครจะแก้ทุกปัญหาได้ง่ายเกินไป
                    </p>
                )}
                {legacy.length > 0 && (
                    <div className="flex items-center justify-between gap-2 rounded-md border border-border px-2 py-1.5 text-xs">
                        <span>ข้อจำกัดแบบเก่า {legacy.length} ข้อ: {legacy.join(" · ")}</span>
                        <Button size="sm" variant="outline" className="h-7 shrink-0 text-xs"
                            onClick={async () => { const r = await run(importLimitationsAsRules(novelId), "ย้ายไม่สำเร็จ"); if (r.success) toast.success(`ย้ายเป็นกฎแล้ว ${r.imported ?? 0} ข้อ (ของเดิมยังเก็บไว้)`); }}>
                            ย้ายเป็นกฎ
                        </Button>
                    </div>
                )}
                <PowerRulesBoard novelId={novelId} rules={tree.rules} scope={{ powerId: id }} inherited={inherited} chapters={chapters} onChanged={reload} />
            </Block>
            <Block title="พลัง" defaultOpen={false}>
                <SaveText label="ชื่อพลัง" value={p.name} onSave={(v) => save({ name: v })} />
                <SaveText label="ทำอะไรได้ (ยิ่งแคบยิ่งดี)" value={p.description} multiline onSave={(v) => save({ description: v })} />
                <div className="grid gap-3 sm:grid-cols-2">
                    <SelectField label="ระบบ" value={p.systemId ?? ""} options={[{ value: "", label: "ยังไม่จัดระบบ" }, ...tree.systems.map((s) => ({ value: s.id, label: s.name }))]}
                        onChange={(v) => save({ systemId: v, schoolId: null })} />
                    <SelectField label="สาย" value={p.schoolId ?? ""} options={[{ value: "", label: "ไม่มีสาย" }, ...schools.map((s) => ({ value: s.id, label: s.name }))]}
                        onChange={(v) => save({ schoolId: v })} />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                    <SaveText label="ความเสี่ยงที่ยอมรับ" value={p.risk} onSave={(v) => save({ risk: v || null })} />
                    <SaveText label="เมื่อผู้ใช้ตาย พลังเป็นอย่างไร" value={p.afterDeath} onSave={(v) => save({ afterDeath: v || null })} placeholder="หายไป / อยู่ต่อ / แรงขึ้นกลายเป็นคำสาป" />
                </div>
                <ChapterSelect label="ผู้อ่านรู้ว่าพลังนี้ทำอะไรได้ตั้งแต่บท" chapters={chapters} value={p.revealedChapterId} onChange={(v) => save({ revealedChapterId: v })} />
            </Block>


            <Block title={`ฉากที่ใช้พลังนี้ (${uses.length})`} hint="พลังแก้ปัญหาได้แค่ไหน ขึ้นกับว่าผู้อ่านรู้กฎแล้วหรือยัง ฉากที่ใช้ก่อนผู้อ่านรู้ ควรใช้สร้างปัญหามากกว่าแก้ปัญหา">
                <ReadTrack chapters={chapters.length} knownIndex={knownIdx} flag="ผู้อ่านรู้กฎ" scenes={sceneDots} />
                {uses.length === 0 && <p className="text-sm text-muted-foreground">ยังไม่มีฉากไหนใส่พลังนี้เป็นผู้เข้าร่วม (ใส่ได้ที่กระดานโครงเรื่อง)</p>}
                <ul className="space-y-1">
                    {uses.map((u, i) => {
                        const ci = u.chapterId ? order.get(u.chapterId) : undefined;
                        const warn = u.status === "early" || u.status === "unrevealed";
                        return (
                            <li key={`${u.sceneId}-${i}`} className={cn("rounded-md border px-2 py-1.5 text-sm", warn ? "border-[var(--primary)]/50" : "border-border")}>
                                <div className="flex items-center gap-2">
                                    <span className="font-mono text-xs tabular-nums text-muted-foreground">{ci !== undefined ? `บท ${ci + 1}` : "ไม่มีบท"}</span>
                                    <span className="min-w-0 flex-1 truncate">{u.title}</span>
                                    <span className={cn("text-xs", warn ? "text-[var(--primary)]" : "text-muted-foreground")}>
                                        {u.status === "early" ? "ใช้ก่อนผู้อ่านรู้กฎ" : u.status === "unrevealed" ? "ผู้อ่านยังไม่เคยรู้กฎ" : u.status === "ok" ? "ผู้อ่านรู้กฎแล้ว" : "ฉากยังไม่ผูกบท"}
                                    </span>
                                </div>
                                {u.how && <p className="text-xs text-muted-foreground">ใช้ยังไง: {u.how}</p>}
                                {warn && hardness !== undefined && hardness >= 70 && <p className="text-xs text-muted-foreground">ระบบนี้เป็น Hard ถ้าฉากนี้ใช้พลังแก้ปัญหา ผู้อ่านอาจรู้สึกว่าโกง</p>}
                            </li>
                        );
                    })}
                </ul>
            </Block>

            <Block title={`ขั้นการพัฒนา (${levels.length})`} defaultOpen={false}>
                {levels.length === 0 && <p className="text-sm text-muted-foreground">ยังไม่มีขั้น</p>}
                <ol className="space-y-1.5">
                    {levels.map((l) => (
                        <li key={l.id} className="rounded-md border border-border px-2 py-1.5 text-sm">
                            <span className="font-mono text-xs tabular-nums text-muted-foreground">ขั้น {l.level}</span> {l.name}
                            {l.description && <p className="text-xs text-muted-foreground">{l.description}</p>}
                        </li>
                    ))}
                </ol>
                <Button asChild size="sm" variant="outline"><Link href={`/dashboard/project/${novelId}/powers/${id}`}><ExternalLink className="size-3.5" /> แก้ขั้นการพัฒนา</Link></Button>
            </Block>

            <Block title={`ผู้ใช้พลัง (${holders.length})`} hint="ใครมีพลังนี้ ผู้อ่านรู้ตั้งแต่บทไหน และตัวละครไหนรู้ความลับนี้" defaultOpen={false}>
                {holders.map((h) => <HolderRow key={h.id} h={h} tree={tree} novelId={novelId} chapters={chapters} characters={characters} run={run} />)}
                <div className="flex gap-1.5">
                    <select aria-label="เพิ่มผู้ใช้พลัง" className="h-8 min-w-0 flex-1 rounded-md border border-input bg-background px-2 text-sm" value={addChar} onChange={(e) => setAddChar(e.target.value)}>
                        <option value="">เลือกตัวละคร…</option>
                        {characters.filter((c) => !holders.some((h) => h.characterId === c.id)).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                    <Button size="sm" className="h-8" disabled={!addChar}
                        onClick={async () => { const r = await run(assignPowerToCharacter({ characterId: addChar, powerId: id }) as Promise<{ success: boolean; error?: string }>, "เพิ่มผู้ใช้ไม่สำเร็จ"); if (r.success) setAddChar(""); }}>
                        <UserPlus className="size-4" /> เพิ่ม
                    </Button>
                </div>
            </Block>

            <div className="border-t border-border pt-4">
                <ConfirmDelete label="ลบพลัง" detail={`ขั้นการพัฒนา ${levels.length} ขั้น และการผูกกับตัวละคร ${holders.length} คนจะถูกลบไปด้วย ย้อนกลับไม่ได้`}
                    onConfirm={async () => { const r = await run(deletePower(id) as Promise<{ success: boolean; error?: string }>, "ลบพลังไม่สำเร็จ"); if (r.success) onDeleted(); }} />
            </div>
        </div>
    );
}

function HolderRow({ h, tree, novelId, chapters, characters, run }: {
    h: Tree["holders"][number]; tree: Tree; novelId: string; chapters: ChapterOpt[]; characters: Props["characters"]; run: Run;
}) {
    const [open, setOpen] = useState(false);
    const [knower, setKnower] = useState("");
    const [vow, setVow] = useState("");
    const knows = tree.knowledge.filter((k) => k.characterPowerId === h.id);
    const vows = h.vows ?? [];
    const name = (cid: string) => characters.find((c) => c.id === cid)?.name ?? "ตัวละคร";
    const saveCp = (patch: Parameters<typeof updateCharacterPower>[1]) => run(updateCharacterPower(h.id, patch) as Promise<{ success: boolean; error?: string }>);

    return (
        <div className="rounded-md border border-border">
            <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex w-full items-center gap-2 px-2 py-1.5 text-left text-sm hover:bg-accent/50">
                <span className="flex-1">{h.characterName}</span>
                <span className="text-xs text-muted-foreground">{h.revealedChapterId ? "ผู้อ่านรู้แล้ว" : "ผู้อ่านยังไม่รู้"} · รู้ {knows.length} คน</span>
            </button>
            {open && (
                <div className="space-y-3 border-t border-border p-2">
                    <ChapterSelect label="ผู้อ่านรู้ว่าตัวละครนี้มีพลังนี้ตั้งแต่บท" chapters={chapters} value={h.revealedChapterId} onChange={(v) => saveCp({ revealedChapterId: v })} />

                    <div className="space-y-1.5">
                        <p className="text-xs font-medium">คำสาบานส่วนตัว</p>
                        {vows.map((v, i) => (
                            <div key={i} className="flex items-center gap-2 text-xs">
                                <span className={cn("flex-1", v.status === "broken" && "line-through text-muted-foreground")}>{v.text}{v.boost ? ` → ${v.boost}` : ""}{v.penalty ? ` · ผิดคำสาบาน: ${v.penalty}` : ""}</span>
                                <button type="button" className="text-muted-foreground hover:text-foreground"
                                    onClick={() => saveCp({ vows: vows.map((x, j) => (j === i ? { ...x, status: x.status === "kept" ? "broken" : "kept" } : x)) })}>
                                    {v.status === "kept" ? "ยังรักษาอยู่" : "ผิดคำสาบานแล้ว"}
                                </button>
                                <button type="button" aria-label="ลบคำสาบาน" className="text-muted-foreground hover:text-destructive" onClick={() => saveCp({ vows: vows.filter((_, j) => j !== i) })}><Trash2 className="size-3.5" /></button>
                            </div>
                        ))}
                        <div className="flex gap-1.5">
                            <Input value={vow} onChange={(e) => setVow(e.target.value)} placeholder="สาบานว่า…" className="h-7 text-xs" aria-label="คำสาบานใหม่" />
                            <Button size="sm" variant="outline" className="h-7 text-xs" disabled={!vow.trim()}
                                onClick={async () => { const r = await saveCp({ vows: [...vows, { text: vow.trim(), status: "kept" }] }); if (r.success) setVow(""); }}>เพิ่ม</Button>
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <p className="text-xs font-medium">ใครรู้ความลับนี้</p>
                        {knows.map((k) => (
                            <div key={k.id} className="grid grid-cols-[1fr_auto_auto] items-center gap-2 text-xs">
                                <span>{name(k.knowerId)} · {k.depth === "full" ? "รู้ทั้งเงื่อนไขและจุดอ่อน" : "รู้แค่ว่ามีพลัง"} · {chapters.findIndex((c) => c.id === k.learnedChapterId) >= 0 ? `ตั้งแต่บทที่ ${chapters.findIndex((c) => c.id === k.learnedChapterId) + 1}` : "ไม่ระบุบท"}</span>
                                <button type="button" className="text-muted-foreground hover:text-foreground"
                                    onClick={() => run(upsertPowerKnowledge(novelId, { characterPowerId: h.id, knowerId: k.knowerId, depth: k.depth === "full" ? "exists" : "full", learnedChapterId: k.learnedChapterId, how: k.how }))}>
                                    {k.depth === "full" ? "ลดเป็นรู้แค่ว่ามี" : "รู้ทั้งหมด"}
                                </button>
                                <button type="button" aria-label="ลบ" className="text-muted-foreground hover:text-destructive" onClick={() => run(deletePowerKnowledge(k.id, novelId))}><Trash2 className="size-3.5" /></button>
                            </div>
                        ))}
                        <KnowAdd chapters={chapters} options={characters.filter((c) => c.id !== h.characterId && !knows.some((k) => k.knowerId === c.id))} knower={knower} setKnower={setKnower}
                            onAdd={async (chapterId, depth) => { const r = await run(upsertPowerKnowledge(novelId, { characterPowerId: h.id, knowerId: knower, depth, learnedChapterId: chapterId })); if (r.success) setKnower(""); }} />
                    </div>
                </div>
            )}
        </div>
    );
}

function KnowAdd({ options, chapters, knower, setKnower, onAdd }: {
    options: { id: string; name: string }[]; chapters: ChapterOpt[]; knower: string; setKnower: (v: string) => void; onAdd: (chapterId: string | null, depth: string) => void;
}) {
    const [chapterId, setChapterId] = useState<string | null>(null);
    const [depth, setDepth] = useState("exists");
    return (
        <div className="grid gap-1.5 rounded-md bg-muted/30 p-1.5 sm:grid-cols-[1fr_1fr_auto_auto] sm:items-end">
            <SelectField label="ตัวละคร" value={knower} options={[{ value: "", label: "เลือก…" }, ...options.map((c) => ({ value: c.id, label: c.name }))]} onChange={(v) => setKnower(v ?? "")} />
            <ChapterSelect label="รู้ตั้งแต่บท" chapters={chapters} value={chapterId} onChange={setChapterId} emptyLabel="ไม่ระบุ" />
            <SelectField label="รู้แค่ไหน" value={depth} options={[{ value: "exists", label: "รู้ว่ามี" }, { value: "full", label: "รู้ทั้งหมด" }]} onChange={(v) => setDepth(v ?? "exists")} />
            <Button size="sm" className="h-8" disabled={!knower} onClick={() => onAdd(chapterId, depth)}>เพิ่ม</Button>
        </div>
    );
}
