"use client"

import { useState } from "react"
import { Crosshair, MapPin, Pencil, X } from "lucide-react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
    Collapsible,
    CollapsibleChevron,
    CollapsiblePanel,
    CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { updateCultureText } from "@/server/location-world"
import { ItemCard } from "./item-card"
import { EntityCard } from "./entity-card"
import type { FullView, Picked } from "./world-index"
import type { StoryRefs } from "@/components/project/real-map/real-map-panel"

const KIND_LABEL: Record<string, string> = { language: "ภาษา", culture: "วัฒนธรรม", religion: "ศาสนา" }

type Props = {
    picked: NonNullable<Picked>
    items: any[]
    lore: any[]
    entities: any[]
    cultures: StoryRefs["cultures"]
    locCultures: StoryRefs["locCultures"]
    placeName: (id: string) => string | undefined
    onJump: (locationId: string) => void
    onClose: () => void
    onRefresh: () => void
    onEditItem: (item: any) => void
    onEditEntity: (entity: any) => void
    onEditLore: (entry: any) => void
    onOpenFull: (v: FullView) => void
}

const plain = (html?: string | null) => (html ?? "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()

// แผงขวาเมื่อเลือกของ/lore/สิ่งมีชีวิต/วัฒนธรรม — ใช้การ์ดและ dialog เดิม (แก้/ลบได้ครบ) แล้วเพิ่ม "อยู่ที่ไหนบนแผนที่"
export function WorldDetail(p: Props) {
    const { picked } = p
    const jumpBtn = (id: string) => (
        <Button key={id} size="sm" variant="outline" className="h-8 w-full justify-start gap-2" onClick={() => p.onJump(id)}>
            <MapPin className="size-3.5 text-amber-500" aria-hidden /> <span className="truncate">{p.placeName(id) ?? "สถานที่"}</span>
            <Crosshair className="ml-auto size-3.5 text-muted-foreground" aria-hidden />
        </Button>
    )

    let body: React.ReactNode = <p className="p-3 text-sm text-muted-foreground">ไม่พบรายการนี้ (อาจถูกลบแล้ว)</p>

    if (picked.kind === "item") {
        const it = p.items.find(x => x.id === picked.id)
        if (it) body = (
            <div className="space-y-3 p-3">
                <ItemCard item={it} onEdit={p.onEditItem} onDeleted={() => { p.onClose(); p.onRefresh() }} />
                <Section title="อยู่ที่">{it.locationId ? jumpBtn(it.locationId) : <Empty>ยังไม่ระบุสถานที่ — ตั้งได้ที่ “แก้ไข”</Empty>}</Section>
            </div>
        )
    }

    if (picked.kind === "entity") {
        const en = p.entities.find(x => x.id === picked.id)
        if (en) {
            const where: string[] = (en.locations ?? []).map((l: any) => l.locationId ?? l.location?.id).filter(Boolean)
            body = (
                <div className="space-y-3 p-3">
                    <EntityCard entity={en} onEdit={p.onEditEntity} onDeleted={() => { p.onClose(); p.onRefresh() }} />
                    <Section title={`พบที่ (${where.length})`}>
                        {where.length ? where.map(jumpBtn) : <Empty>ยังไม่ผูกกับสถานที่ — ผูกได้จากแผงของสถานที่</Empty>}
                    </Section>
                </div>
            )
        }
    }

    if (picked.kind === "lore") {
        const lo = p.lore.find(x => x.id === picked.id)
        if (lo) {
            const text = plain(lo.content)
            body = (
                <div className="space-y-3 p-3">
                    <div className="space-y-1.5">
                        <h3 className="text-base font-medium leading-snug">{lo.title}</h3>
                        <div className="flex flex-wrap gap-1.5">
                            {lo.type && <Badge variant="secondary">{lo.type}</Badge>}
                            {lo.era?.name && <Badge variant="outline">{lo.era.name}</Badge>}
                            <Badge variant="outline">{lo.locationId ? "ของสถานที่" : "ของโลก"}</Badge>
                        </div>
                    </div>
                    <p className="line-clamp-[12] whitespace-pre-line text-sm text-muted-foreground">{text || "ยังไม่มีเนื้อหา"}</p>
                    <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => p.onEditLore(lo)}><Pencil className="size-3.5" /> แก้ไข</Button>
                        <Button size="sm" variant="ghost" onClick={() => p.onOpenFull("lore")}>เปิดไทม์ไลน์ (ลบ/จัดกลุ่ม)</Button>
                    </div>
                    <Section title="เกิดที่">{lo.locationId ? jumpBtn(lo.locationId) : <Empty>ทั้งโลก — ใช้กับทุกสถานที่ในยุคนั้น</Empty>}</Section>
                </div>
            )
        }
    }

    if (picked.kind === "culture") {
        const c = p.cultures.find(x => x.id === picked.id)
        if (c) {
            const where = p.locCultures.filter(x => x.cultureId === c.id).map(x => x.locationId)
            body = (
                <div className="space-y-3 p-3">
                    <div className="space-y-1.5">
                        <h3 className="flex items-center gap-2 text-base font-medium"><span className="size-3 rounded-full" style={{ background: c.color }} aria-hidden />{c.name}</h3>
                        <Badge variant="secondary">{KIND_LABEL[c.kind] ?? c.kind}</Badge>
                    </div>
                    <CultureText key={c.id} id={c.id} initial={c.description ?? ""} />
                    <Section title={`ใช้ที่ (${where.length})`}>
                        {where.length ? where.map(jumpBtn) : <Empty>ยังไม่ผูกกับสถานที่ — ผูกได้จากแผงของสถานที่</Empty>}
                    </Section>
                </div>
            )
        }
    }

    return (
        <aside aria-label="รายละเอียด" className="flex w-80 shrink-0 flex-col border-l border-border bg-background">
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
                <span className="text-xs text-muted-foreground">รายละเอียด</span>
                <Button size="icon" variant="ghost" className="size-7" aria-label="ปิดรายละเอียด กลับไปที่แผนที่" onClick={p.onClose}><X className="size-4" /></Button>
            </div>
            <div key={`${picked.kind}:${picked.id}`} className="min-h-0 flex-1 overflow-y-auto animate-fade">{body}</div>
        </aside>
    )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    const [open, setOpen] = useState(true)
    return (
        <section className="border-t border-border pt-3">
            <Collapsible open={open} onOpenChange={setOpen}>
                <CollapsibleTrigger asChild>
                    <button
                        type="button"
                        data-state={open ? "open" : "closed"}
                        className="flex w-full items-center gap-2 text-left text-sm font-medium text-foreground"
                    >
                        <CollapsibleChevron open={open} />
                        <span>{title}</span>
                    </button>
                </CollapsibleTrigger>
                <CollapsiblePanel>
                    <div className="pt-2 space-y-1.5">{children}</div>
                </CollapsiblePanel>
            </Collapsible>
        </section>
    )
}
const Empty = ({ children }: { children: React.ReactNode }) => <p className="text-sm text-muted-foreground">{children}</p>

// แก้คำอธิบายวัฒนธรรมตรงนี้ บันทึกตอนออกจากช่อง (ชื่อ/ผูกสถานที่ทำที่แผงสถานที่)
function CultureText({ id, initial }: { id: string; initial: string }) {
    const [v, setV] = useState(initial)
    const [saved, setSaved] = useState(initial)
    return (
        <div className="space-y-1.5">
            <label htmlFor={`cu-${id}`} className="text-sm font-medium">คำอธิบาย</label>
            <Textarea id={`cu-${id}`} value={v} rows={5} maxLength={2000} placeholder="เล่าที่มา ธรรมเนียม ลักษณะเด่น…" onChange={e => setV(e.target.value)}
                onBlur={async () => {
                    if (v === saved) return
                    const r = await updateCultureText(id, { description: v })
                    if (r.success) { setSaved(v); toast.success("บันทึกคำอธิบายแล้ว") } else toast.error(r.error ?? "บันทึกไม่สำเร็จ")
                }} />
        </div>
    )
}
