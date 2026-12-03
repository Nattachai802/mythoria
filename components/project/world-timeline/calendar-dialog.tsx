"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { ArrowDown, ArrowUp, CalendarDays, Plus, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { Pick } from "./pick"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import {
    AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
    AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { saveWorldCalendar } from "@/server/world-timeline"
import { createEra, deleteEra, reorderEras, updateEra } from "@/server/eras"
import { yearLength, type EraYear, type WorldCalendar } from "@/lib/world-calendar"

/** ยุคสำหรับจัดการ — count = ของบนแกนที่วางอยู่ในยุคนี้ (รวมที่อนุมานจากปี) */
export interface EraMeta { id: string; name: string; color: string | null; orderIndex: number | null; count: number }

interface Props {
    novelId: string
    calendar: WorldCalendar
    eras: EraYear[]
    eraMeta: EraMeta[]
}

const DEFAULT_ERA_COLOR = "#8b5cf6"

const num = (v: string) => (v.trim() === "" ? null : Number(v))

export function CalendarDialog({ novelId, calendar, eras, eraMeta }: Props) {
    const router = useRouter()
    const [open, setOpen] = useState(false)
    const [isPending, startTransition] = useTransition()
    const [months, setMonths] = useState(calendar.months)
    const [anchor, setAnchor] = useState(calendar.anchor)
    const [eraYears, setEraYears] = useState<Record<string, string>>(
        () => Object.fromEntries(eras.map(e => [e.id, e.startYear == null ? "" : String(e.startYear)])),
    )

    // ชื่อ/สียุคที่แก้ค้างไว้ — บันทึกพร้อมปุ่ม "บันทึก" · เพิ่ม/ลบ/เรียงยุคมีผลทันที (ต้องได้ id จาก DB)
    const [eraEdits, setEraEdits] = useState<Record<string, { name?: string; color?: string }>>({})
    const [pendingDelete, setPendingDelete] = useState<EraMeta | null>(null)
    const sortedEras = [...eraMeta].sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0))

    // เปิดใหม่ทุกครั้ง = เริ่มจากค่าที่บันทึกไว้ ไม่ค้างค่าที่พิมพ์แล้วกดยกเลิก
    const reset = () => {
        setMonths(calendar.months)
        setAnchor(calendar.anchor)
        setEraYears(Object.fromEntries(eras.map(e => [e.id, e.startYear == null ? "" : String(e.startYear)])))
        setEraEdits({})
    }

    const editEra = (id: string, patch: { name?: string; color?: string }) =>
        setEraEdits(m => ({ ...m, [id]: { ...m[id], ...patch } }))

    const runEra = (fn: () => Promise<{ success: boolean; error?: string }>, ok: string) => {
        startTransition(async () => {
            const res = await fn()
            if (!res.success) {
                toast.error(res.error ?? "ทำรายการไม่สำเร็จ")
                return
            }
            toast.success(ok)
            router.refresh()
        })
    }
    const addEra = () => runEra(
        () => createEra({ novelId, name: `ยุคที่ ${eraMeta.length + 1}`, color: DEFAULT_ERA_COLOR }),
        "เพิ่มยุคแล้ว",
    )
    const moveEra = (idx: number, dir: -1 | 1) => {
        const ids = sortedEras.map(e => e.id)
        const j = idx + dir
        if (j < 0 || j >= ids.length) return
        ;[ids[idx], ids[j]] = [ids[j], ids[idx]]
        runEra(() => reorderEras(novelId, ids), "เรียงยุคใหม่แล้ว")
    }
    const confirmDelete = () => {
        if (!pendingDelete) return
        const id = pendingDelete.id
        setPendingDelete(null)
        runEra(() => deleteEra(id), "ลบยุคแล้ว")
    }

    const changed = JSON.stringify(months) !== JSON.stringify(calendar.months)
    const save = () => {
        startTransition(async () => {
            for (const [id, patch] of Object.entries(eraEdits)) {
                const name = patch.name?.trim()
                if (patch.name !== undefined && !name) {
                    toast.error("ชื่อยุคว่างไม่ได้")
                    return
                }
                if (!eraMeta.some(e => e.id === id)) continue // ยุคถูกลบไประหว่างแก้
                const r = await updateEra(id, { ...(name ? { name } : {}), ...(patch.color ? { color: patch.color } : {}) })
                if (!r.success) {
                    toast.error(r.error ?? "บันทึกยุคไม่สำเร็จ")
                    return
                }
            }
            const res = await saveWorldCalendar(
                novelId,
                { months, anchor },
                Object.fromEntries(Object.entries(eraYears).map(([id, v]) => [id, num(v)])),
            )
            if (!res.success) {
                toast.error(res.error ?? "บันทึกไม่สำเร็จ")
                return
            }
            toast.success("บันทึกปฏิทินแล้ว")
            setOpen(false)
            router.refresh()
        })
    }

    return (
        <Dialog open={open} onOpenChange={o => { if (o) reset(); setOpen(o) }}>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="gap-1.5">
                    <CalendarDays className="size-4" /> ปฏิทินโลก
                </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>ปฏิทินของโลก</DialogTitle>
                    <DialogDescription>
                        ใช้วางยุค lore และฉากบนแกนเวลาเดียวกัน ทุกปียาวเท่ากัน ({yearLength({ months, anchor })} วัน)
                    </DialogDescription>
                </DialogHeader>

                <section className="space-y-2">
                    <h3 className="text-sm font-medium">เดือน</h3>
                    {months.map((m, i) => (
                        <div key={i} className="flex items-center gap-2">
                            <span className="w-6 text-right text-xs text-muted-foreground">{i + 1}</span>
                            <Input
                                value={m.name}
                                onChange={e => setMonths(ms => ms.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))}
                                aria-label={`ชื่อเดือนที่ ${i + 1}`}
                            />
                            <Input
                                type="number" min={1} max={400} className="w-20"
                                value={m.days}
                                onChange={e => setMonths(ms => ms.map((x, j) => (j === i ? { ...x, days: Number(e.target.value) || 1 } : x)))}
                                aria-label={`จำนวนวันของเดือนที่ ${i + 1}`}
                            />
                            <span className="text-xs text-muted-foreground">วัน</span>
                            <Button
                                variant="ghost" size="icon" disabled={months.length <= 1}
                                onClick={() => setMonths(ms => ms.filter((_, j) => j !== i))}
                                aria-label={`ลบเดือนที่ ${i + 1}`}
                            >
                                <Trash2 className="size-4" />
                            </Button>
                        </div>
                    ))}
                    <Button variant="outline" size="sm" className="gap-1" onClick={() => setMonths(ms => [...ms, { name: `เดือน ${ms.length + 1}`, days: 30 }])}>
                        <Plus className="size-4" /> เพิ่มเดือน
                    </Button>
                    {changed && (
                        <p className="text-xs text-amber-700 dark:text-amber-300">
                            เปลี่ยนจำนวนเดือนหรือวัน: lore ที่ตั้งเวลาไว้แล้วจะแสดงเป็นวันที่ต่างไปจากที่กรอก (ลำดับก่อน/หลังยังเหมือนเดิม)
                        </p>
                    )}
                </section>

                <section className="space-y-2">
                    <h3 className="text-sm font-medium">ยุค</h3>
                    {sortedEras.length === 0 && (
                        <p className="text-xs text-muted-foreground">ยังไม่มียุค เพิ่มยุคแรกเพื่อเริ่มจัดเหตุการณ์ตามยุค</p>
                    )}
                    {sortedEras.map((e, i) => (
                        <div key={e.id} className="flex items-center gap-1.5 text-sm">
                            <input
                                type="color"
                                value={eraEdits[e.id]?.color ?? e.color ?? DEFAULT_ERA_COLOR}
                                onChange={ev => editEra(e.id, { color: ev.target.value })}
                                className="size-7 shrink-0 cursor-pointer rounded border bg-transparent p-0.5"
                                aria-label={`สีของยุค ${e.name}`}
                            />
                            <Input
                                value={eraEdits[e.id]?.name ?? e.name}
                                onChange={ev => editEra(e.id, { name: ev.target.value })}
                                aria-label={`ชื่อยุค ${e.name}`}
                                className="min-w-0 flex-1"
                            />
                            <Input
                                type="number" className="w-24" placeholder="ปีเริ่ม"
                                value={eraYears[e.id] ?? ""}
                                onChange={ev => setEraYears(y => ({ ...y, [e.id]: ev.target.value }))}
                                aria-label={`ปีที่ 1 ของยุค ${e.name}`}
                            />
                            <Button variant="ghost" size="icon" disabled={isPending || i === 0}
                                onClick={() => moveEra(i, -1)} aria-label={`เลื่อนยุค ${e.name} ขึ้น`}>
                                <ArrowUp className="size-4" />
                            </Button>
                            <Button variant="ghost" size="icon" disabled={isPending || i === sortedEras.length - 1}
                                onClick={() => moveEra(i, 1)} aria-label={`เลื่อนยุค ${e.name} ลง`}>
                                <ArrowDown className="size-4" />
                            </Button>
                            <Button variant="ghost" size="icon" disabled={isPending}
                                onClick={() => setPendingDelete(e)} aria-label={`ลบยุค ${e.name}`}>
                                <Trash2 className="size-4" />
                            </Button>
                        </div>
                    ))}
                    <Button variant="outline" size="sm" className="gap-1" disabled={isPending} onClick={addEra}>
                        <Plus className="size-4" /> เพิ่มยุค
                    </Button>
                    <p className="text-xs text-muted-foreground">
                        ช่องตัวเลข = ปีที่ 1 ของยุคในปฏิทินโลก นับต่อเนื่องทั้งโลก ติดลบได้ เช่น ยุคแรกเริ่มปี −1000 ยุคเพลิงเริ่มปี 1 ·
                        เพิ่ม ลบ และเรียงยุคมีผลทันที ชื่อ สี และปีบันทึกเมื่อกด &quot;บันทึก&quot;
                    </p>
                </section>

                <section className="space-y-2">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium">Day 1 ของฉาก</h3>
                        <Switch
                            checked={anchor != null}
                            onCheckedChange={on => setAnchor(on ? { year: 1, month: 1, day: 1 } : null)}
                            aria-label="ผูกวันที่ของฉากกับปฏิทินโลก"
                        />
                    </div>
                    <p className="text-xs text-muted-foreground">
                        ฉากที่ตั้ง "Day N" ไว้บนกระดานพล็อต จะถูกวางบนแกนเวลาจริงนับจากวันนี้
                    </p>
                    {anchor && (
                        <div className="flex items-center gap-2 text-sm">
                            <span className="text-xs text-muted-foreground">ปี</span>
                            <Input type="number" className="w-24" value={anchor.year}
                                onChange={e => setAnchor({ ...anchor, year: Number(e.target.value) || 0 })} />
                            <Pick
                                ariaLabel="เดือนของ Day 1" className="w-36"
                                value={String(anchor.month)}
                                onChange={v => setAnchor({ ...anchor, month: Number(v) })}
                                options={months.map((m, i) => ({ value: String(i + 1), label: m.name }))}
                            />
                            <span className="text-xs text-muted-foreground">วันที่</span>
                            <Input type="number" min={1} className="w-20" value={anchor.day}
                                onChange={e => setAnchor({ ...anchor, day: Number(e.target.value) || 1 })} />
                        </div>
                    )}
                </section>

                <DialogFooter>
                    <Button variant="outline" onClick={() => setOpen(false)}>ยกเลิก</Button>
                    <Button onClick={save} disabled={isPending}>{isPending ? "กำลังบันทึก…" : "บันทึก"}</Button>
                </DialogFooter>
            </DialogContent>

            <AlertDialog open={pendingDelete != null} onOpenChange={o => { if (!o) setPendingDelete(null) }}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>ลบยุค &quot;{pendingDelete?.name}&quot;?</AlertDialogTitle>
                        <AlertDialogDescription>
                            {pendingDelete && pendingDelete.count > 0
                                ? `บนแกนมี lore และฉาก ${pendingDelete.count} รายการวางอยู่ในยุคนี้ ตัวที่ผูกยุคนี้ไว้จะกลายเป็น "ไม่ระบุยุค" (ตัวที่ตั้งปีไว้ยังถูกวางตามปี) เนื้อหาไม่หาย`
                                : "ยังไม่มี lore หรือฉากในยุคนี้"}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>ยกเลิก</AlertDialogCancel>
                        <AlertDialogAction onClick={confirmDelete}>ลบยุค</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </Dialog>
    )
}
