"use client"

/**
 * หน้าคลังโน้ตไอเดีย (/idea) — จดเร็ว + วางเอกสาร, ค้น, กรอง, ผูกกับของจริง, ดูว่าใช้ไปที่ไหน
 * แหล่งข้อมูล = idea_vault + idea_vault_links (server/idea-vault.ts) · state รายการอยู่ในหน้าจอ แหล่งจริงคือ DB
 * รอบนี้ไม่มี AI — สรุปผู้ใช้เขียนเอง (ช่อง summarySource เตรียมไว้ให้รอบ AI)
 */

import { useEffect, useMemo, useRef, useState } from "react"
import { toast } from "sonner"
import {
    Archive, ArchiveRestore, CheckCheck, ChevronDown, CircleCheck, CircleDashed, Clapperboard,
    FileText, Layers, Lightbulb, Paperclip, Pencil, Search, Sparkles, Trash2,
} from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import {
    AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
    AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { cn } from "@/lib/utils"
import {
    IDEA_SCOPES, IDEA_SCOPE_LABEL, NOTE_STATUSES, NOTE_STATUS_LABEL, SOURCE_KINDS, SOURCE_KIND_LABEL, USAGE_AS, USAGE_AS_LABEL,
    cleanScopes, fieldsOf, type IdeaScope, type VaultFields,
} from "@/lib/idea-scopes"
import {
    acceptDetectedNotes, addVaultLink, deleteVaultNotes, removeVaultLink, updateVaultNote,
    type VaultNoteView,
} from "@/server/idea-vault"
import { VaultImportSheet } from "./vault-import-sheet"
import { VaultCapture } from "./vault-capture"
import {
    ChoiceChips, FieldTags, KeyPointsEditor, LinkChip, SCOPE_ICON, STATUS_ICON, STATUS_TONE, ScopeTags, ScopeToggles, VaultLinkPicker,
    effectiveScopes, isUsedNote,
} from "./vault-ui"

type Status = "unused" | "used" | "all" | "archived"
type Kind = "all" | "jot" | "doc"
type Facet = "all" | IdeaScope | "none"

const rtf = new Intl.RelativeTimeFormat("th", { numeric: "auto" })
function ago(d: Date | string) {
    const s = (new Date(d).getTime() - Date.now()) / 1000
    const steps: [number, Intl.RelativeTimeFormatUnit][] = [[60, "second"], [60, "minute"], [24, "hour"], [7, "day"], [4.35, "week"], [12, "month"], [Infinity, "year"]]
    let v = s
    for (const [n, unit] of steps) {
        if (Math.abs(v) < n) return rtf.format(Math.round(v), unit)
        v /= n
    }
    return ""
}

const statusOk = (n: VaultNoteView, s: Status) =>
    s === "archived" ? n.isArchived : !n.isArchived && (s === "all" || (s === "used") === isUsedNote(n))
const kindOk = (n: VaultNoteView, k: Kind) => k === "all" || (k === "doc") === !!n.body
const facetOk = (n: VaultNoteView, f: Facet) => {
    if (f === "all") return true
    const sc = effectiveScopes(n)
    return f === "none" ? sc.length === 0 : sc.includes(f)
}

function Seg<T extends string>({ value, onChange, items, label }: { value: T; onChange: (v: T) => void; items: [T, string, number][]; label: string }) {
    return (
        <div role="group" aria-label={label} className="inline-flex overflow-hidden rounded-md border">
            {items.map(([k, l, c]) => (
                <button
                    key={k}
                    type="button"
                    aria-pressed={value === k}
                    onClick={() => onChange(k)}
                    className={cn(
                        "h-8 px-3 text-[13px] transition-colors duration-150 motion-reduce:transition-none",
                        value === k ? "bg-forge-amber/15 font-medium text-foreground" : "text-muted-foreground hover:bg-muted/50",
                    )}
                >
                    {l} <span className="font-display text-muted-foreground tabular-nums">{c}</span>
                </button>
            ))}
        </div>
    )
}

export function VaultView({ novelId, initialNotes }: { novelId: string; initialNotes: VaultNoteView[] }) {
    const [notes, setNotes] = useState<VaultNoteView[]>(initialNotes)
    const patchLocal = (id: string, p: Partial<VaultNoteView>) => setNotes(prev => prev.map(n => (n.id === id ? { ...n, ...p } : n)))

    // แผงนำเข้าเอกสาร — ไฟล์ที่ลากมาหลายไฟล์เข้าคิว เปิดทีละไฟล์ · key เปลี่ยน = แผงเริ่มใหม่สะอาด
    const [imp, setImp] = useState<{ key: number; text?: string; files: File[] } | null>(null)
    const impSeq = useRef(0)
    const openImport = (p: { text?: string; files?: File[] }) => setImp({ key: ++impSeq.current, text: p.text, files: p.files ?? [] })
    const nextImport = () => setImp(cur => (cur && cur.files.length > 1 ? { key: ++impSeq.current, files: cur.files.slice(1) } : null))
    const onImported = (note: VaultNoteView) => {
        setNotes(prev => [note, ...prev])
        setStatus("unused"); setFacet("all"); setKind("all"); openNote(note.id)
        nextImport()
    }
    // จดจากฟอร์ม: ไม่เปิดโน้ตขยายเอง · รีเซ็ตตัวกรองเฉพาะตอนที่มันจะซ่อนโน้ตใหม่
    const onCaptured = (note: VaultNoteView) => {
        setNotes(prev => [note, ...prev])
        if (!(statusOk(note, status) && kindOk(note, kind) && facetOk(note, facet) && qOk(note))) {
            setStatus("unused"); setFacet("all"); setKind("all"); setQ("")
        }
    }

    // ---------- ตัวกรอง ----------
    const [q, setQ] = useState("")
    const [status, setStatus] = useState<Status>("unused")
    const [kind, setKind] = useState<Kind>("all")
    const [facet, setFacet] = useState<Facet>("all")
    const [openId, setOpenId] = useState<string | null>(null)
    // shownId ค้างโน้ตล่าสุดไว้ ให้แผงยังมีเนื้อหาระหว่างเลื่อนปิด
    const [shownId, setShownId] = useState<string | null>(null)
    const openNote = (id: string) => { setOpenId(id); setShownId(id) }
    const current = openId ? notes.find(n => n.id === openId) : undefined
    const shown = notes.find(n => n.id === shownId)

    const vaultNotes = useMemo(() => notes.filter(n => !n.isDetected), [notes])
    const detected = useMemo(() => notes.filter(n => n.isDetected), [notes])
    const query = q.trim().toLowerCase()
    const qOk = (n: VaultNoteView) => {
        if (!query) return true
        const f = fieldsOf(n)
        return [n.text, n.summary, n.body, n.source, f.usageNote, ...(f.keyPoints ?? [])].some(x => x?.toLowerCase().includes(query))
    }
    const visible = vaultNotes.filter(n => statusOk(n, status) && kindOk(n, kind) && facetOk(n, facet) && qOk(n))
    const facetCount = (f: Facet) => vaultNotes.filter(n => statusOk(n, status) && kindOk(n, kind) && facetOk(n, f)).length

    // ---------- การกระทำบนโน้ต ----------
    const setArchived = async (n: VaultNoteView, isArchived: boolean) => {
        patchLocal(n.id, { isArchived })
        if (openId === n.id) setOpenId(null)
        const res = await updateVaultNote(n.id, { isArchived })
        if (!res.success) { patchLocal(n.id, { isArchived: !isArchived }); toast.error(res.error); return }
        if (isArchived) toast("เก็บเข้ากรุแล้ว", { action: { label: "เลิกทำ", onClick: () => setArchived(n, false) } })
    }

    const toggleScope = async (n: VaultNoteView, k: IdeaScope) => {
        const own = cleanScopes(n.scopes)
        const next = own.includes(k) ? own.filter(x => x !== k) : [...own, k]
        patchLocal(n.id, { scopes: next })
        const res = await updateVaultNote(n.id, { scopes: next })
        if (!res.success) { patchLocal(n.id, { scopes: own }); toast.error(res.error) }
    }

    const saveField = async (n: VaultNoteView, field: "text" | "summary" | "source" | "body", value: string) => {
        const prev = n[field]
        if ((prev ?? "") === value.trim()) return true
        const res = await updateVaultNote(n.id, { [field]: value })
        if (!res.success) { toast.error(res.error); return false }
        patchLocal(n.id, { text: res.data.text, summary: res.data.summary, summarySource: res.data.summarySource, source: res.data.source, body: res.data.body })
        return true
    }

    const saveFields = async (n: VaultNoteView, f: VaultFields) => {
        const prev = n.fields
        patchLocal(n.id, { fields: f })
        const res = await updateVaultNote(n.id, { fields: f })
        if (!res.success) { patchLocal(n.id, { fields: prev }); toast.error(res.error) }
    }

    const link = async (n: VaultNoteView, o: { type: VaultNoteView["links"][number]["targetType"]; id: string; title: string; href: string }) => {
        const res = await addVaultLink(n.id, o.type, o.id)
        if (!res.success) { toast.error(res.error); return }
        patchLocal(n.id, { links: [...n.links, { id: `${o.type}:${o.id}`, targetType: o.type, targetId: o.id, relation: "about", title: o.title, href: o.href }] })
    }
    const unlink = async (n: VaultNoteView, l: VaultNoteView["links"][number]) => {
        patchLocal(n.id, { links: n.links.filter(x => x !== l) })
        const res = await removeVaultLink(n.id, l.targetType, l.targetId, "about")
        if (!res.success) { patchLocal(n.id, { links: n.links }); toast.error(res.error) }
    }

    const removeForever = async (ids: string[]) => {
        const res = await deleteVaultNotes(novelId, ids)
        if (!res.success) { toast.error(res.error); return }
        setNotes(prev => prev.filter(n => !ids.includes(n.id)))
        toast.success(`ลบแล้ว ${res.data} โน้ต`)
    }

    // ---------- รออนุมัติ ----------
    const [picked, setPicked] = useState<Set<string>>(new Set())
    const accept = async (ids: string[]) => {
        const res = await acceptDetectedNotes(novelId, ids)
        if (!res.success) { toast.error(res.error); return }
        setNotes(prev => prev.map(n => (ids.includes(n.id) ? { ...n, isDetected: false } : n)))
        setPicked(new Set())
        toast.success(`ย้ายเข้าคลัง ${res.data} โน้ต`)
    }

    return (
        <Tabs defaultValue="vault" className="w-full">
            <TabsList className="mb-4">
                <TabsTrigger value="vault" className="gap-2"><Lightbulb className="h-4 w-4" />คลัง <span className="tabular-nums text-muted-foreground">{vaultNotes.filter(n => !n.isArchived).length}</span></TabsTrigger>
                <TabsTrigger value="detected" className="gap-2"><Sparkles className="h-4 w-4" />รออนุมัติ <span className="tabular-nums text-muted-foreground">{detected.length}</span></TabsTrigger>
            </TabsList>

            <TabsContent value="vault" className="mt-0 space-y-4">
                <VaultCapture novelId={novelId} onSaved={onCaptured} onImport={openImport} />

                {/* ค้น + สถานะ + ชนิด */}
                <div className="flex flex-wrap items-center gap-2">
                    <div className="relative min-w-[200px] flex-1">
                        <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" aria-hidden />
                        <Input value={q} onChange={e => setQ(e.target.value)} placeholder="ค้นในหัวเรื่อง สรุป และต้นฉบับ" aria-label="ค้นหาโน้ต" className="pl-8" />
                    </div>
                    <Seg label="สถานะ" value={status} onChange={setStatus} items={[
                        ["unused", "ยังไม่ใช้", vaultNotes.filter(n => statusOk(n, "unused")).length],
                        ["used", "ใช้แล้ว", vaultNotes.filter(n => statusOk(n, "used")).length],
                        ["all", "ทั้งหมด", vaultNotes.filter(n => statusOk(n, "all")).length],
                        ["archived", "กรุ", vaultNotes.filter(n => n.isArchived).length],
                    ]} />
                    <Seg label="ชนิด" value={kind} onChange={setKind} items={[
                        ["all", "ทุกแบบ", vaultNotes.filter(n => statusOk(n, status)).length],
                        ["jot", "โน้ตสั้น", vaultNotes.filter(n => statusOk(n, status) && !n.body).length],
                        ["doc", "เอกสาร", vaultNotes.filter(n => statusOk(n, status) && !!n.body).length],
                    ]} />
                </div>

                <div className="grid gap-4 md:grid-cols-[170px_minmax(0,1fr)]">
                    {/* หมวด */}
                    <nav aria-label="กรองตามที่ใช้" className="flex flex-row gap-1 overflow-x-auto md:flex-col">
                        <p className="hidden px-2.5 pb-1 font-display text-xs font-medium text-muted-foreground md:block">หมวด</p>
                        {([["all", Layers, "ทุกที่"], ...IDEA_SCOPES.map(k => [k, SCOPE_ICON[k], IDEA_SCOPE_LABEL[k]] as const), ["none", CircleDashed, "ยังไม่ระบุ"]] as const).map(([k, Icon, label]) => (
                            <button
                                key={k}
                                type="button"
                                aria-pressed={facet === k}
                                onClick={() => setFacet(k as Facet)}
                                className={cn(
                                    "flex h-9 shrink-0 items-center gap-2 rounded-md px-2.5 text-left text-[13px] transition-colors duration-150 motion-reduce:transition-none",
                                    facet === k
                                        ? "bg-forge-amber/10 font-medium text-foreground shadow-[inset_2px_0_0_var(--forge-gold)]"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
                                )}
                            >
                                <Icon className={cn("h-4 w-4", facet === k && "text-forge-amber")} aria-hidden />
                                <span className="flex-1">{label}</span>
                                <span className="font-display text-xs tabular-nums text-muted-foreground">{facetCount(k as Facet)}</span>
                            </button>
                        ))}
                    </nav>

                    {/* รายการ */}
                    <div className="overflow-hidden rounded-xl border bg-card">
                        {visible.length === 0 ? (
                            <div className="px-4 py-10 text-center">
                                <Lightbulb className="mx-auto h-6 w-6 text-forge-amber" aria-hidden />
                                <p className="mt-2 font-display text-sm font-medium">{vaultNotes.length === 0 ? "เริ่มจดไอเดียแรก" : "ไม่มีโน้ตในมุมนี้"}</p>
                                <p className="mt-0.5 text-[13px] text-muted-foreground">{vaultNotes.length === 0 ? "นึกอะไรได้ก็จดไว้ก่อน แล้วค่อยติดแท็กว่าจะใช้ที่ไหน" : "ลองเปลี่ยนตัวกรอง หรือจดไอเดียของหมวดนี้"}</p>
                                <Button variant="outline" size="sm" className="mt-3" onClick={() => document.getElementById("vault-title")?.focus()}>จดไอเดีย</Button>
                            </div>
                        ) : visible.map(n => (
                            <NoteRow key={n.id} note={n} open={openId === n.id} onOpen={() => openNote(n.id)} />
                        ))}
                    </div>
                </div>
            </TabsContent>

            <TabsContent value="detected" className="mt-0">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                    <p className="flex-1 text-sm text-muted-foreground">ชื่อที่ AI สกัดได้จากเนื้อเรื่อง — อนุมัติแล้วจะเข้าคลัง</p>
                    <Button variant="outline" size="sm" onClick={() => setPicked(picked.size === detected.length ? new Set() : new Set(detected.map(n => n.id)))} disabled={detected.length === 0}>
                        {picked.size === detected.length && detected.length > 0 ? "ยกเลิกที่เลือก" : "เลือกทั้งหมด"}
                    </Button>
                    <Button size="sm" className="gap-1.5" onClick={() => accept([...picked])} disabled={picked.size === 0}><CheckCheck className="h-4 w-4" />อนุมัติ {picked.size || ""}</Button>
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="outline" size="sm" className="gap-1.5 text-destructive" disabled={picked.size === 0}><Trash2 className="h-4 w-4" />ลบ {picked.size || ""}</Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>ลบ {picked.size} รายการถาวร?</AlertDialogTitle>
                                <AlertDialogDescription>ลบออกจากคลังแล้วกู้คืนไม่ได้</AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>ยกเลิก</AlertDialogCancel>
                                <AlertDialogAction onClick={() => { removeForever([...picked]); setPicked(new Set()) }}>ลบ</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
                <div className="overflow-hidden rounded-xl border bg-card">
                    {detected.length === 0 ? (
                        <p className="px-4 py-10 text-center text-sm text-muted-foreground">ไม่มีรายการรออนุมัติ</p>
                    ) : detected.map(n => (
                        <label key={n.id} className="flex cursor-pointer items-center gap-3 border-b px-3 py-2.5 last:border-b-0 hover:bg-muted/40">
                            <Checkbox
                                checked={picked.has(n.id)}
                                onCheckedChange={c => setPicked(s => { const x = new Set(s); if (c) x.add(n.id); else x.delete(n.id); return x })}
                            />
                            <span className="flex-1 text-sm">{n.text}</span>
                            <ScopeTags scopes={effectiveScopes(n)} />
                            <button type="button" onClick={e => { e.preventDefault(); accept([n.id]) }} className="rounded px-2 py-1 text-xs text-primary hover:bg-primary/10">อนุมัติ</button>
                        </label>
                    ))}
                </div>
            </TabsContent>
            <Sheet open={!!current} onOpenChange={o => { if (!o) setOpenId(null) }}>
                <SheetContent side="right" className="w-full gap-0 p-0 sm:max-w-3xl">
                    {shown && (
                        <NoteEditor
                            key={shown.id}
                            note={shown}
                            novelId={novelId}
                            onScope={k => toggleScope(shown, k)}
                            onSave={(f, v) => saveField(shown, f, v)}
                            onFields={f => saveFields(shown, f)}
                            onLink={o => link(shown, o)}
                            onUnlink={l => unlink(shown, l)}
                            onArchive={a => setArchived(shown, a)}
                            onDelete={() => { setOpenId(null); removeForever([shown.id]) }}
                        />
                    )}
                </SheetContent>
            </Sheet>
            {imp && (
                <VaultImportSheet
                    key={imp.key}
                    novelId={novelId}
                    open
                    onClose={nextImport}
                    initialText={imp.text}
                    initialFile={imp.files[0]}
                    onSaved={onImported}
                />
            )}
        </Tabs>
    )
}

/** แถวในรายการ — อ่านอย่างเดียว กดแล้วเปิดแผงแก้ไขด้านข้าง · แถบซ้ายบอกสถานะ */
function NoteRow({ note: n, open, onOpen }: { note: VaultNoteView; open: boolean; onOpen: () => void }) {
    const f = fieldsOf(n)
    const about = n.links.filter(l => l.relation === "about")
    const usedIn = n.links.filter(l => l.relation === "used_in")
    return (
        <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            aria-expanded={open}
            className={cn(
                "block w-full border-b px-3 py-3 text-left transition-colors duration-150 last:border-b-0 motion-reduce:transition-none",
                open ? "bg-forge-amber/[0.07]" : "hover:bg-muted/40",
            )}
        >
            <div className="flex items-start gap-2">
                {n.body ? <FileText className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden /> : <Lightbulb className="mt-1 h-4 w-4 shrink-0 text-forge-amber" aria-hidden />}
                <p className="flex-1 font-reading text-[15px] leading-snug">{n.text}</p>
                {f.status && <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[11px]", STATUS_TONE[f.status].chip)}>{NOTE_STATUS_LABEL[f.status]}</span>}
                <span className="shrink-0 whitespace-nowrap pt-0.5 text-xs text-muted-foreground">{ago(n.createdAt)}</span>
            </div>
            {n.summary && <p className="ml-6 mt-1 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">{n.summary}</p>}
            {f.keyPoints?.length ? (
                <ul className="ml-10 mt-1 list-disc space-y-0.5 text-[13px] leading-relaxed text-muted-foreground marker:text-forge-amber/70">
                    {f.keyPoints.slice(0, 3).map((k, i) => <li key={i} className="line-clamp-1">{k}</li>)}
                    {f.keyPoints.length > 3 && <li className="list-none text-xs">+ อีก {f.keyPoints.length - 3} ข้อ</li>}
                </ul>
            ) : null}
            {/* ป้ายทั้งหมดบรรทัดเดียว ล้นแล้วตัด — ดูครบในแผงแก้ไข */}
            <div className="ml-6 mt-1.5 flex min-w-0 items-center gap-x-2 overflow-hidden whitespace-nowrap">
                <span className="shrink-0"><FieldTags fields={f} /></span>
                <ScopeTags scopes={effectiveScopes(n)} className="shrink-0 flex-nowrap" />
                {about.length > 0 && <span className="min-w-0 truncate text-xs text-muted-foreground">· {about.map(l => l.title).join(", ")}</span>}
                {usedIn.length > 0 && <span className="ml-auto inline-flex shrink-0 items-center gap-1 text-xs text-[oklch(0.48_0.12_80)] dark:text-forge-gold"><CircleCheck className="h-3.5 w-3.5" aria-hidden />ใช้แล้ว {usedIn.length} ที่</span>}
            </div>
        </button>
    )
}

/** แผงแก้ไขโน้ต (ใน Sheet ด้านขวา) — ช่องพิมพ์บันทึกตอน blur · ชิปบันทึกทันที */
function NoteEditor({ note: n, novelId, onScope, onSave, onFields, onLink, onUnlink, onArchive, onDelete }: {
    note: VaultNoteView
    novelId: string
    onScope: (k: IdeaScope) => void
    onSave: (f: "text" | "summary" | "source" | "body", v: string) => Promise<boolean>
    onFields: (f: VaultFields) => void
    onLink: (o: { type: VaultNoteView["links"][number]["targetType"]; id: string; title: string; href: string }) => void
    onUnlink: (l: VaultNoteView["links"][number]) => void
    onArchive: (archived: boolean) => void
    onDelete: () => void
}) {
    const about = n.links.filter(l => l.relation === "about")
    const usedIn = n.links.filter(l => l.relation === "used_in")
    const f = fieldsOf(n)
    const [editText, setEditText] = useState<string | null>(null)
    const [editBody, setEditBody] = useState<string | null>(null)
    const [summary, setSummary] = useState(n.summary ?? "")
    const [source, setSource] = useState(n.source ?? "")
    const [keyPoints, setKeyPoints] = useState(f.keyPoints ?? [])
    const [usageNote, setUsageNote] = useState(f.usageNote ?? "")
    const commit = (patch: Partial<VaultFields>) => onFields({ ...f, keyPoints, usageNote, ...patch })

    // ปิดแผง (Esc / คลิกนอก / เปลี่ยนโน้ต) ตอนเคอร์เซอร์ยังอยู่ในช่อง = ไม่มี blur → เก็บค่าที่ค้างตอน unmount
    const latest = useRef({ n, summary, source, keyPoints, usageNote, onSave, onFields })
    useEffect(() => { latest.current = { n, summary, source, keyPoints, usageNote, onSave, onFields } })
    useEffect(() => () => {
        const c = latest.current
        if ((c.n.summary ?? "") !== c.summary.trim()) c.onSave("summary", c.summary)
        if ((c.n.source ?? "") !== c.source.trim()) c.onSave("source", c.source)
        const f0 = fieldsOf(c.n)
        if ((f0.usageNote ?? "") !== c.usageNote.trim() || JSON.stringify(f0.keyPoints ?? []) !== JSON.stringify(c.keyPoints)) {
            c.onFields({ ...f0, keyPoints: c.keyPoints, usageNote: c.usageNote })
        }
    }, [])

    const label = "font-display text-xs font-medium text-muted-foreground"
    const saveTitle = async () => { if (editText !== null && await onSave("text", editText)) setEditText(null) }

    return (
        <>
            <SheetHeader className="gap-2 border-b px-5 py-4 pr-12">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    {n.body ? <FileText className="h-3.5 w-3.5" aria-hidden /> : <Lightbulb className="h-3.5 w-3.5 text-forge-amber" aria-hidden />}
                    <span>{n.body ? "เอกสาร" : "โน้ตสั้น"} · จดเมื่อ {ago(n.createdAt)}{n.isArchived ? " · อยู่ในกรุ" : ""}</span>
                    <span className="ml-1"><FieldTags fields={f} /></span>
                </div>
                <div className={cn("flex items-start gap-2", editText !== null && "sr-only")}>
                    <SheetTitle className="flex-1 font-reading text-lg font-medium leading-snug">{n.text}</SheetTitle>
                    <Button size="icon" variant="ghost" className="h-8 w-8 shrink-0" aria-label="แก้หัวเรื่อง" onClick={() => setEditText(n.text)}>
                        <Pencil className="h-3.5 w-3.5" />
                    </Button>
                </div>
                {editText !== null && (
                    <div className="flex gap-2">
                        <Input value={editText} onChange={e => setEditText(e.target.value)} aria-label="หัวเรื่อง" autoFocus maxLength={500}
                            className="font-reading text-base"
                            onKeyDown={e => { if (e.key === "Enter") saveTitle(); else if (e.key === "Escape") { e.stopPropagation(); setEditText(null) } }} />
                        <Button size="sm" onClick={saveTitle}>บันทึก</Button>
                        <Button size="sm" variant="ghost" onClick={() => setEditText(null)}>ยกเลิก</Button>
                    </div>
                )}
                <SheetDescription className="sr-only">แก้รายละเอียดโน้ต ช่องพิมพ์บันทึกเองเมื่อออกจากช่อง</SheetDescription>
            </SheetHeader>

            <div className="flex-1 overflow-y-auto px-5 py-4">
                <div className="grid items-start gap-5 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
                    <div className="space-y-5">
                        <section className="space-y-1.5">
                            <label htmlFor={`sum-${n.id}`} className={label}>สรุป</label>
                            <Textarea id={`sum-${n.id}`} value={summary} onChange={e => setSummary(e.target.value)} onBlur={() => onSave("summary", summary)}
                                rows={2} placeholder="หนึ่งบรรทัดที่อยากเห็นในรายการ" className="font-reading text-sm leading-relaxed" />
                        </section>

                        <section className="space-y-1.5">
                            <label htmlFor={`kp-${n.id}`} className={label}>สาระสำคัญ</label>
                            <KeyPointsEditor idPrefix={`kp-${n.id}`} value={keyPoints} onChange={setKeyPoints} onBlur={() => commit({})} />
                        </section>

                        <section className="space-y-1.5">
                            <p className={label}>เนื้อหา</p>
                            {editBody !== null ? (
                                <div className="space-y-2">
                                    <Textarea value={editBody} onChange={e => setEditBody(e.target.value)} rows={12} aria-label="เนื้อหา" autoFocus className="font-reading text-sm leading-relaxed" />
                                    <div className="flex justify-end gap-2">
                                        <Button size="sm" variant="ghost" onClick={() => setEditBody(null)}>ยกเลิก</Button>
                                        <Button size="sm" onClick={async () => { if (await onSave("body", editBody)) setEditBody(null) }}>บันทึกเนื้อหา</Button>
                                    </div>
                                </div>
                            ) : n.body ? (
                                <details className="group" open={n.body.length < 1200}>
                                    <summary className="flex cursor-pointer list-none items-center gap-1 text-[13px] text-muted-foreground hover:text-foreground">
                                        <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden />
                                        {n.body.length.toLocaleString()} ตัวอักษร
                                    </summary>
                                    <p className="mt-2 whitespace-pre-line border-l-2 border-forge-amber/40 pl-3 font-reading text-sm leading-relaxed text-foreground/85">{n.body}</p>
                                    <Button size="sm" variant="ghost" className="mt-1 h-7 gap-1 text-xs" onClick={() => setEditBody(n.body ?? "")}><Pencil className="h-3 w-3" />แก้เนื้อหา</Button>
                                </details>
                            ) : (
                                <Button size="sm" variant="outline" className="h-8 gap-1 text-xs" onClick={() => setEditBody("")}><Pencil className="h-3 w-3" />เขียนเนื้อหา</Button>
                            )}
                        </section>
                    </div>

                    <div className="space-y-4 rounded-lg bg-muted/40 p-3">
                        <section className="space-y-1.5">
                            <p className={label}>สถานะ</p>
                            <ChoiceChips label="สถานะ" single items={NOTE_STATUSES} labels={NOTE_STATUS_LABEL} icons={STATUS_ICON}
                                value={f.status ? [f.status] : []} onChange={v => commit({ status: v[0] })} />
                        </section>
                        <section className="space-y-1.5">
                            <p className={label}>ใช้เป็น</p>
                            <ChoiceChips label="ใช้เป็น" items={USAGE_AS} labels={USAGE_AS_LABEL} value={f.usageAs ?? []} onChange={v => commit({ usageAs: v })} />
                        </section>
                        <section className="space-y-1.5">
                            <p className={label}>ใช้ในส่วนไหนของเรื่อง</p>
                            <ScopeToggles value={cleanScopes(n.scopes)} onToggle={onScope} />
                        </section>
                        <section className="space-y-1.5">
                            <p className={label}>ใช้กับ</p>
                            <div className="flex flex-wrap items-center gap-1.5">
                                {about.map(l => <LinkChip key={l.id} type={l.targetType} title={l.title} href={l.href} onRemove={() => onUnlink(l)} />)}
                                <VaultLinkPicker novelId={novelId} exclude={new Set(about.map(l => `${l.targetType}:${l.targetId}`))} onPick={o => onLink(o)} />
                            </div>
                        </section>
                        <section className="space-y-1.5">
                            <label htmlFor={`use-${n.id}`} className={label}>ใช้ตรงไหน ยังไง</label>
                            <Textarea id={`use-${n.id}`} value={usageNote} onChange={e => setUsageNote(e.target.value)} onBlur={() => { if ((f.usageNote ?? "") !== usageNote.trim()) commit({}) }}
                                rows={2} placeholder="เฉลยกลางเรื่อง ตอนพระเอกเจออาจารย์อีกครั้ง" className="bg-background text-[13px] leading-relaxed" />
                        </section>
                        <section className="space-y-1.5">
                            <p className={label}>เอามาจากไหน</p>
                            <ChoiceChips label="ประเภทแหล่งที่มา" single items={SOURCE_KINDS} labels={SOURCE_KIND_LABEL}
                                value={f.sourceKind ? [f.sourceKind] : []} onChange={v => commit({ sourceKind: v[0] })} />
                            <div className="flex items-center gap-2">
                                <Paperclip className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
                                <Input value={source} onChange={e => setSource(e.target.value)} onBlur={() => onSave("source", source)}
                                    placeholder="ชื่อเรื่อง ลิงก์ หรือใครพูด" aria-label="รายละเอียดแหล่งที่มา" className="h-8 bg-background text-[13px]" />
                            </div>
                        </section>
                        <section className="space-y-1.5">
                            <p className={label}>ใช้ไปแล้วที่</p>
                            {usedIn.length === 0 ? (
                                <p className="text-[13px] text-muted-foreground">ยังไม่ได้ใช้ — ลากจากถาดไอเดียบนกระดานพล็อตลงบทได้</p>
                            ) : (
                                <ul className="space-y-1">
                                    {usedIn.map(l => (
                                        <li key={l.id}>
                                            <a href={l.href ?? "#"} className="inline-flex items-center gap-1.5 text-[13px] text-foreground underline-offset-2 hover:underline"><Clapperboard className="h-3.5 w-3.5 text-forge-amber" aria-hidden />{l.title}</a>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </section>
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap justify-end gap-2 border-t px-5 py-3">
                {n.isArchived ? (
                    <>
                        <Button size="sm" variant="outline" className="gap-1.5" onClick={() => onArchive(false)}><ArchiveRestore className="h-3.5 w-3.5" />เอาออกจากกรุ</Button>
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button size="sm" variant="outline" className="gap-1.5 text-destructive"><Trash2 className="h-3.5 w-3.5" />ลบถาวร</Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>ลบโน้ตนี้ถาวร?</AlertDialogTitle>
                                    <AlertDialogDescription>กู้คืนไม่ได้ · การ์ดในฉากที่เคยคัดลอกจากโน้ตนี้ยังอยู่</AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>ยกเลิก</AlertDialogCancel>
                                    <AlertDialogAction onClick={onDelete}>ลบ</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </>
                ) : (
                    <Button size="sm" variant="outline" className="gap-1.5" onClick={() => onArchive(true)}><Archive className="h-3.5 w-3.5" />เก็บเข้ากรุ</Button>
                )}
            </div>
        </>
    )
}
