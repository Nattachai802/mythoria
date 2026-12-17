"use client"

import { useEffect, useState } from "react"
import { Bug, Languages, MapPin, Package, Plus, ScrollText } from "lucide-react"
import { toast } from "sonner"
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "@/components/ui/command"
import { createItem } from "@/server/items"
import { createEntity } from "@/server/entities"
import { createLoreEntry } from "@/server/lore"
import type { Picked } from "./world-index"

type Row = { id: string; name: string }
type Props = {
    novelId: string
    open: boolean
    onOpenChange: (o: boolean) => void
    places: Row[]
    items: Row[]
    lore: Row[]
    entities: Row[]
    cultures: Row[]
    onJump: (locationId: string) => void
    onPick: (p: NonNullable<Picked>) => void
    onNewPlace: (name: string) => void
    onCreated: () => void
}

// Ctrl K: ค้นหาข้ามทุกชนิด และสร้างของ/Lore/สิ่งมีชีวิต/สถานที่จากชื่อที่พิมพ์ — สร้างแล้วเปิดแผงรายละเอียดให้แก้ต่อทันที
export function WorldCommand({ novelId, open, onOpenChange, places, items, lore, entities, cultures, onJump, onPick, onNewPlace, onCreated }: Props) {
    const [q, setQ] = useState("")
    useEffect(() => { if (!open) setQ("") }, [open])
    const name = q.trim().slice(0, 120)
    const done = () => onOpenChange(false)

    async function make(kind: "item" | "lore" | "entity") {
        done()
        const t = toast.loading(`กำลังสร้าง “${name}”…`)
        const r = kind === "item" ? await createItem({ novelId, name })
            : kind === "entity" ? await createEntity({ novelId, name })
            : await createLoreEntry({ novelId, title: name, scope: "world" })
        const created = (r as { success: boolean; data?: { id: string } | null; error?: string })
        if (!created.success || !created.data) { toast.error(created.error ?? "สร้างไม่สำเร็จ", { id: t }); return }
        toast.success(`สร้าง “${name}” แล้ว`, { id: t })
        onCreated()
        onPick({ kind, id: created.data.id })
    }

    const group = (heading: string, Icon: typeof Bug, rows: Row[], pick: (r: Row) => void) => rows.length > 0 && (
        <CommandGroup heading={heading}>
            {rows.map(r => (
                <CommandItem key={r.id} value={`${heading} ${r.name} ${r.id}`} onSelect={() => { done(); pick(r) }}>
                    <Icon className="size-4 text-muted-foreground" aria-hidden />
                    <span className="flex-1 truncate">{r.name}</span>
                    <span className="ml-auto text-xs text-muted-foreground">{heading}</span>
                </CommandItem>
            ))}
        </CommandGroup>
    )

    return (
        <CommandDialog open={open} onOpenChange={onOpenChange} title="ค้นหาหรือสร้าง" description="ค้นหาทุกอย่างในโลก หรือพิมพ์ชื่อเพื่อสร้างใหม่">
            <CommandInput value={q} onValueChange={setQ} placeholder="ค้นหา หรือพิมพ์ชื่อเพื่อสร้างใหม่…" />
            <CommandList>
                <CommandEmpty>ไม่พบ {name && "— เลือกสร้างด้านล่างได้"}</CommandEmpty>
                {group("สถานที่", MapPin, places, r => onJump(r.id))}
                {group("ของ", Package, items, r => onPick({ kind: "item", id: r.id }))}
                {group("ตำนาน", ScrollText, lore, r => onPick({ kind: "lore", id: r.id }))}
                {group("สิ่งมีชีวิต", Bug, entities, r => onPick({ kind: "entity", id: r.id }))}
                {group("ภาษา · วัฒนธรรม · ศาสนา", Languages, cultures, r => onPick({ kind: "culture", id: r.id }))}
                {name && (
                    <>
                        <CommandSeparator />
                        <CommandGroup heading="สร้างใหม่">
                            <CommandItem
                                forceMount
                                value={`__new_place ${name}`}
                                onSelect={() => { done(); onNewPlace(name) }}
                                className="text-[var(--forge-gold)]"
                            >
                                <Plus className="size-4 text-[var(--forge-gold)]" aria-hidden />
                                <span>สร้าง “{name}” เป็นสถานที่ใหม่</span>
                            </CommandItem>
                            <CommandItem forceMount value={`__new_item ${name}`} onSelect={() => make("item")}><Plus className="size-4" aria-hidden /> ของ “{name}”</CommandItem>
                            <CommandItem forceMount value={`__new_lore ${name}`} onSelect={() => make("lore")}><Plus className="size-4" aria-hidden /> ตำนานของโลก “{name}”</CommandItem>
                            <CommandItem forceMount value={`__new_entity ${name}`} onSelect={() => make("entity")}><Plus className="size-4" aria-hidden /> สิ่งมีชีวิต “{name}”</CommandItem>
                        </CommandGroup>
                    </>
                )}
            </CommandList>
        </CommandDialog>
    )
}
