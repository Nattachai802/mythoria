"use client"
import { confirmAction } from "@/components/project/choice-dialog";

/**
 * ฟอร์มจดไอเดียหลายช่อง (หน้า /idea)
 * - ซ้าย = ตัวไอเดีย: หัวเรื่อง* / เนื้อหา / สาระสำคัญ / สรุป
 * - ขวา = บริบท พับได้: สถานะ / น่าจะใช้ยังไง / เอามาจากไหน
 * ตอนว่างและไม่ได้โฟกัส = เหลือช่องหัวเรื่องช่องเดียว (ไม่กินที่หน้ารายการ)
 * ร่างเก็บใน localStorage ต่อนิยาย — ปิดหน้าไปก่อนบันทึกก็ไม่หาย · บันทึกสำเร็จ = ล้างร่าง
 */

import { useEffect, useRef, useState } from "react"
import { toast } from "sonner"
import { BookOpen, Check, ChevronDown, FileUp, Loader2, Target, type LucideIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import {
    NOTE_STATUSES, NOTE_STATUS_LABEL, SOURCE_KINDS, SOURCE_KIND_LABEL, USAGE_AS, USAGE_AS_LABEL,
    headlineOf, type IdeaScope, type NoteStatus, type SourceKind, type UsageAs, type VaultLinkTarget,
} from "@/lib/idea-scopes"
import { createVaultNote, type VaultNoteView } from "@/server/idea-vault"
import { ChoiceChips, KeyPointsEditor, LinkChip, STATUS_ICON, ScopeToggles, VaultLinkPicker } from "./vault-ui"

const TITLE_MAX = 120
const SUMMARY_MAX = 140

interface Draft {
    title: string
    body: string
    keyPoints: string[]
    summary: string
    status: NoteStatus[]
    scopes: IdeaScope[]
    usageAs: UsageAs[]
    links: { type: VaultLinkTarget; id: string; title: string; href: string | null }[]
    usageNote: string
    sourceKind: SourceKind[]
    source: string
}
const EMPTY: Draft = { title: "", body: "", keyPoints: [], summary: "", status: [], scopes: [], usageAs: [], links: [], usageNote: "", sourceKind: [], source: "" }
const isEmpty = (d: Draft) =>
    !d.title.trim() && !d.body.trim() && !d.keyPoints.some(k => k.trim()) && !d.summary.trim() && !d.usageNote.trim()
    && !d.source.trim() && !d.status.length && !d.scopes.length && !d.usageAs.length && !d.links.length && !d.sourceKind.length

function Section({ icon: Icon, title, preview, defaultOpen, children }: {
    icon: LucideIcon; title: string; preview: string; defaultOpen?: boolean; children: React.ReactNode
}) {
    const [open, setOpen] = useState(!!defaultOpen)
    return (
        <div className="border-t py-2 first:border-t-0 first:pt-0">
            <button type="button" aria-expanded={open} onClick={() => setOpen(o => !o)}
                className="flex min-h-9 w-full items-center gap-2 text-left text-sm">
                <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none", !open && "-rotate-90")} aria-hidden />
                <Icon className="h-4 w-4 text-muted-foreground" aria-hidden />
                <span className="font-medium">{title}</span>
                {!open && <span className="ml-auto max-w-[55%] truncate text-xs text-muted-foreground">{preview || "ยังไม่ระบุ"}</span>}
            </button>
            {open && <div className="space-y-2 pb-1 pl-6 pt-1">{children}</div>}
        </div>
    )
}

export function VaultCapture({ novelId, onSaved, onImport }: {
    novelId: string
    onSaved: (note: VaultNoteView) => void
    onImport: (p: { text?: string; files?: File[] }) => void
}) {
    const key = `idea-vault-draft:${novelId}`
    const [d, setD] = useState<Draft>(EMPTY)
    const [expanded, setExpanded] = useState(false)
    const [err, setErr] = useState("")
    const [saving, setSaving] = useState(false)
    const titleRef = useRef<HTMLInputElement>(null)
    const loaded = useRef(false)
    const set = <K extends keyof Draft>(k: K, v: Draft[K]) => { setD(p => ({ ...p, [k]: v })); if (k === "title") setErr("") }

    // โหลดร่าง (หลัง mount — กัน hydration mismatch) แล้วค่อยเริ่มเขียนกลับ
    useEffect(() => {
        const t = setTimeout(() => {
            try {
                const raw = localStorage.getItem(key)
                if (raw) { const saved = { ...EMPTY, ...JSON.parse(raw) } as Draft; if (!isEmpty(saved)) { setD(saved); setExpanded(true) } }
            } catch { /* ร่างเสีย = เริ่มใหม่ */ }
            loaded.current = true
        }, 0)
        return () => clearTimeout(t)
    }, [key])
    useEffect(() => {
        if (!loaded.current) return
        const t = setTimeout(() => { try { if (isEmpty(d)) localStorage.removeItem(key); else localStorage.setItem(key, JSON.stringify(d)) } catch { /* เต็ม/ปิด storage */ } }, 300)
        return () => clearTimeout(t)
    }, [d, key])

    const save = async () => {
        if (!d.title.trim()) { setErr("ใส่หัวเรื่องก่อน สั้น ๆ ก็ได้"); setExpanded(true); titleRef.current?.focus(); return }
        if (saving) return
        setSaving(true)
        const res = await createVaultNote({
            novelId,
            text: d.title,
            body: d.body,
            summary: d.summary,
            source: d.source,
            scopes: d.scopes,
            fields: { keyPoints: d.keyPoints, usageAs: d.usageAs, usageNote: d.usageNote, sourceKind: d.sourceKind[0], status: d.status[0] },
            links: d.links.map(l => ({ targetType: l.type, targetId: l.id })),
        })
        setSaving(false)
        if (!res.success) { toast.error(res.error); return }
        if (res.isDuplicate) toast.info("มีโน้ตนี้อยู่แล้ว")
        else { onSaved(res.data); toast.success("บันทึกลงคลังแล้ว") }
        setD(EMPTY)
        titleRef.current?.focus()
    }

    const clear = async () => {
        if (!isEmpty(d) && !(await confirmAction("ล้างทุกช่องในฟอร์ม?", "", "ล้าง"))) return
        setD(EMPTY); setErr(""); setExpanded(false)
    }

    const usagePreview = [...d.usageAs.map(u => USAGE_AS_LABEL[u]), ...d.links.map(l => l.title)].join(", ")
    const sourcePreview = [d.sourceKind[0] && SOURCE_KIND_LABEL[d.sourceKind[0]], d.source.trim()].filter(Boolean).join(" · ")

    return (
        <form
            className="relative rounded-xl border bg-card p-4"
            onSubmit={e => { e.preventDefault(); save() }}
            onKeyDown={e => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); save() } }}
            onBlur={e => { if (isEmpty(d) && !e.currentTarget.contains(e.relatedTarget as Node)) setExpanded(false) }}
            onDragOver={e => { if (e.dataTransfer.types.includes("Files")) e.preventDefault() }}
            onDrop={e => {
                const files = Array.from(e.dataTransfer.files)
                if (files.length === 0) return
                e.preventDefault()
                if (files.length > 1) toast.info(`นำเข้า ${files.length} ไฟล์ — เปิดให้ตรวจทีละไฟล์`)
                onImport({ files })
            }}
        >
            {/* ขีดอำพันบนหัวฟอร์ม — แยกโซน "จด" ออกจากรายการ (ไม่ใช้ border-t เพราะชนมุมโค้ง) */}
            <span aria-hidden className="absolute inset-x-5 top-0 h-0.5 rounded-b-full bg-forge-amber" />
            <div className="mb-1.5 flex items-center gap-2">
                <label htmlFor="vault-title" className="flex-1 font-display text-sm font-medium text-muted-foreground">
                    จดไอเดีย{expanded && <span className="text-destructive"> *</span>}
                </label>
                {expanded && <span className="text-xs tabular-nums text-muted-foreground">{d.title.length}/{TITLE_MAX}</span>}
                <Button type="button" variant="outline" size="sm" className="h-7 gap-1.5 text-xs" onClick={() => onImport({})}>
                    <FileUp className="h-3.5 w-3.5" />นำเข้าเอกสาร
                </Button>
            </div>
            <Input
                id="vault-title"
                ref={titleRef}
                value={d.title}
                maxLength={TITLE_MAX}
                onChange={e => set("title", e.target.value)}
                onFocus={() => setExpanded(true)}
                onPaste={e => {
                    // วางข้อความยาว/หลายบรรทัดในช่องหัวเรื่อง = ย้ายลงเนื้อหา + หัวเรื่องจากบรรทัดแรก
                    const t = e.clipboardData.getData("text")
                    if (t.length <= TITLE_MAX && !t.includes("\n")) return
                    e.preventDefault()
                    setD(p => ({ ...p, title: p.title || headlineOf(t), body: p.body ? `${p.body}\n${t}` : t }))
                    setExpanded(true)
                }}
                placeholder="ไอเดียนี้คืออะไร ในหนึ่งประโยค"
                aria-invalid={!!err}
                aria-describedby={err ? "vault-title-err" : undefined}
                className={cn(
                    "font-reading text-sm",
                    // กางแล้ว = เส้นใต้แบบหน้ากระดาษ แทนกล่อง
                    expanded && "h-11 rounded-none border-0 border-b bg-transparent px-0 text-lg font-medium shadow-none focus-visible:border-forge-amber focus-visible:ring-0 dark:bg-transparent",
                )}
            />
            {err && <p id="vault-title-err" role="alert" className="mt-1.5 text-[13px] text-destructive">{err}</p>}

            {expanded && (
                <>
                    <div className="mt-4 grid items-start gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
                        <div className="space-y-4">
                            <div className="space-y-1.5">
                                <div className="flex items-baseline justify-between">
                                    <label htmlFor="vault-body" className="text-[13px] text-muted-foreground">เนื้อหา</label>
                                    <span className="text-xs text-muted-foreground">ขึ้นบรรทัดได้ ยาวได้</span>
                                </div>
                                <Textarea id="vault-body" value={d.body} onChange={e => set("body", e.target.value)} rows={5}
                                    placeholder="เล่ารายละเอียดของไอเดีย" className="text-sm leading-relaxed" />
                            </div>
                            <div className="space-y-1.5">
                                <div className="flex items-baseline justify-between">
                                    <label htmlFor="vault-kp" className="text-[13px] text-muted-foreground">สาระสำคัญ</label>
                                    <span className="text-xs text-muted-foreground">Enter เพิ่มข้อ</span>
                                </div>
                                <KeyPointsEditor idPrefix="vault-kp" value={d.keyPoints} onChange={v => set("keyPoints", v)} />
                            </div>
                            <div className="space-y-1.5">
                                <div className="flex items-baseline justify-between">
                                    <label htmlFor="vault-sum" className="text-[13px] text-muted-foreground">สรุป</label>
                                    <span className="text-xs tabular-nums text-muted-foreground">{d.summary.length}/{SUMMARY_MAX}</span>
                                </div>
                                <Input id="vault-sum" value={d.summary} maxLength={SUMMARY_MAX} onChange={e => set("summary", e.target.value)}
                                    placeholder="หนึ่งบรรทัดที่อยากเห็นในรายการ" aria-describedby="vault-sum-hint" className="text-sm" />
                                <p id="vault-sum-hint" className="text-xs text-muted-foreground">แสดงในรายการและบนการ์ดฉาก</p>
                            </div>
                        </div>

                        <div className="rounded-lg bg-muted/40 p-3">
                            <Section icon={STATUS_ICON[d.status[0] ?? "raw"]} title="สถานะ" preview={NOTE_STATUS_LABEL[d.status[0] ?? "raw"]} defaultOpen>
                                <ChoiceChips label="สถานะ" single items={NOTE_STATUSES} labels={NOTE_STATUS_LABEL} icons={STATUS_ICON}
                                    value={d.status} onChange={v => set("status", v)} />
                            </Section>
                            <Section icon={Target} title="น่าจะใช้ยังไง" preview={usagePreview} defaultOpen>
                                <p className="text-xs text-muted-foreground">ใช้เป็น</p>
                                <ChoiceChips label="ใช้เป็น" items={USAGE_AS} labels={USAGE_AS_LABEL} value={d.usageAs} onChange={v => set("usageAs", v)} />
                                <p className="pt-1 text-xs text-muted-foreground">ใช้ในส่วนไหนของเรื่อง</p>
                                <ScopeToggles value={d.scopes} onToggle={k => set("scopes", d.scopes.includes(k) ? d.scopes.filter(x => x !== k) : [...d.scopes, k])} />
                                <p className="pt-1 text-xs text-muted-foreground">ใช้กับ</p>
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {d.links.map(l => (
                                        <LinkChip key={`${l.type}:${l.id}`} type={l.type} title={l.title} href={null}
                                            onRemove={() => set("links", d.links.filter(x => x !== l))} />
                                    ))}
                                    <VaultLinkPicker novelId={novelId} label="ผูก" exclude={new Set(d.links.map(l => `${l.type}:${l.id}`))}
                                        onPick={o => set("links", [...d.links, { type: o.type, id: o.id, title: o.title, href: o.href }])} />
                                </div>
                                <label htmlFor="vault-usage" className="block pt-1 text-xs text-muted-foreground">ใช้ตรงไหน ยังไง</label>
                                <Textarea id="vault-usage" value={d.usageNote} onChange={e => set("usageNote", e.target.value)} rows={2}
                                    placeholder="เฉลยกลางเรื่อง ตอนพระเอกเจออาจารย์อีกครั้ง" className="text-[13px] leading-relaxed" />
                            </Section>
                            <Section icon={BookOpen} title="เอามาจากไหน" preview={sourcePreview}>
                                <ChoiceChips label="ประเภทแหล่งที่มา" single items={SOURCE_KINDS} labels={SOURCE_KIND_LABEL}
                                    value={d.sourceKind} onChange={v => set("sourceKind", v)} />
                                <Input value={d.source} onChange={e => set("source", e.target.value)} aria-label="รายละเอียดแหล่งที่มา"
                                    placeholder="ชื่อเรื่อง ลิงก์ หรือใครพูด" className="h-9 text-[13px]" />
                            </Section>
                        </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span className="text-xs text-muted-foreground">กรอกแค่หัวเรื่องก็บันทึกได้ · ร่างเก็บไว้ในเครื่องอัตโนมัติ</span>
                        <span className="flex-1" />
                        <span className="hidden text-xs text-muted-foreground sm:inline">⌘/Ctrl + Enter บันทึก</span>
                        <Button type="button" variant="ghost" size="sm" onClick={clear}>ล้าง</Button>
                        <Button type="submit" size="sm" disabled={saving} className="min-w-24 gap-1.5">
                            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}{saving ? "กำลังบันทึก…" : "บันทึก"}
                        </Button>
                    </div>
                </>
            )}
        </form>
    )
}
