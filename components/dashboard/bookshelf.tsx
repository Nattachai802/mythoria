"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { NovelActions } from "@/components/dashboard/novel-actions"
import { BookOpen, PenTool } from "lucide-react"

export interface ShelfNovel {
    id: string
    title: string
    description: string | null
    wordCount: number
    chaptersCount: number
    status: string
    updatedAt: string // ISO
}

// Spine geometry
const SPINE_H = 208
const ROW_GAP = 28
const MIN_W = 48
const MAX_W = 96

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

export function novelBindingColor(id: string) {
    return BINDINGS[hashIndex(id, BINDINGS.length)]
}

function hashIndex(id: string, mod: number) {
    let h = 0
    for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0
    return h % mod
}

function spineWidth(wordCount: number) {
    // 0 คำ → MIN, ~120k คำ → MAX
    const t = Math.min(1, wordCount / 120000)
    return Math.round(MIN_W + t * (MAX_W - MIN_W))
}

function BookSpine({ novel, isLast }: { novel: ShelfNovel; isLast: boolean }) {
    const router = useRouter()
    const [opening, setOpening] = useState(false)
    const href = `/dashboard/project/${novel.id}`

    const binding = novelBindingColor(novel.id)
    const status = NOVEL_STATUS[novel.status] ?? NOVEL_STATUS.draft
    const width = spineWidth(novel.wordCount)
    const updated = new Date(novel.updatedAt).toLocaleDateString("th-TH", {
        day: "numeric", month: "short", year: "numeric",
    })

    const handleOpen = (e: React.MouseEvent<HTMLAnchorElement>) => {
        // let modifier / middle clicks open a new tab normally
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
        e.preventDefault()
        if (opening) return
        const reduce = typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        if (reduce) {
            router.push(href)
            return
        }
        setOpening(true)
        // pull the book off the shelf, then navigate
        setTimeout(() => router.push(href), 300)
    }

    return (
        <div
            className={`group relative shrink-0 transition-transform duration-200 ease-[var(--ease-out-quart)] hover:-translate-y-1.5 focus-within:-translate-y-1.5 motion-reduce:transform-none ${opening ? "z-30" : ""}`}
            style={{ width }}
        >
            <Tooltip>
                <TooltipTrigger asChild>
                    <Link
                        href={href}
                        onClick={handleOpen}
                        aria-disabled={opening}
                        className={`relative block rounded-t-[3px] rounded-b-[1px] overflow-hidden outline-none ring-offset-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-[var(--forge-gold)] shadow-[inset_-8px_0_12px_rgb(0_0_0/0.28),inset_1px_0_0_oklch(1_0_0/0.1),0_1px_0_rgb(0_0_0/0.4)] transition-[transform,opacity] duration-300 ease-out ${
                            opening
                                ? "-translate-y-6 scale-105 opacity-0 pointer-events-none"
                                : ""
                        }`}
                        style={{ height: SPINE_H, background: binding }}
                    >
                        {/* headband — status color */}
                        <div className="absolute top-0 inset-x-0 h-1.5 z-10" style={{ background: status.color }} />
                        {/* subtle binding seams */}
                        <div className="absolute top-3 inset-x-1 h-px bg-white/10 z-10" />
                        <div className="absolute bottom-9 inset-x-1 h-px bg-white/10 z-10" />

                        {/* vertical title */}
                        <div className="absolute inset-x-0 top-1.5 bottom-8 z-10 flex items-center justify-center">
                            <span className="inline-block max-w-[150px] -rotate-90 whitespace-nowrap overflow-hidden text-ellipsis font-display font-semibold text-[13px] tracking-tight text-white/90">
                                {novel.title}
                            </span>
                        </div>

                        {/* foot plate — chapter count */}
                        <div className="absolute bottom-0 inset-x-0 h-8 z-10 flex items-center justify-center border-t border-white/10 bg-black/15">
                            <span className="font-technical text-[10px] tabular-nums text-white/70">
                                {novel.chaptersCount} บท
                            </span>
                        </div>
                    </Link>
                </TooltipTrigger>

                <TooltipContent side="top" sideOffset={12} className="w-64 p-0 overflow-hidden border-border">
                    <div className="p-3 space-y-2">
                        <h3 className="font-display font-semibold text-sm leading-tight text-balance">{novel.title}</h3>
                        <p className="text-xs text-muted-foreground line-clamp-2">
                            {novel.description || "ยังไม่มีคำอธิบาย"}
                        </p>
                        <div className="flex items-center gap-4 text-xs pt-0.5">
                            <span className="flex items-center gap-1 text-muted-foreground">
                                <BookOpen className="h-3 w-3" />
                                <span className="tabular-nums font-medium text-foreground">{novel.chaptersCount}</span> บท
                            </span>
                            <span className="flex items-center gap-1 text-muted-foreground">
                                <PenTool className="h-3 w-3" />
                                <span className="tabular-nums font-medium text-foreground">{novel.wordCount.toLocaleString()}</span> คำ
                            </span>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-border/60">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium">
                                <span className="h-1.5 w-1.5 rounded-full" style={{ background: status.color }} />
                                {status.label}
                            </span>
                            <span className="text-[10px] text-muted-foreground tabular-nums">แก้ไข {updated}</span>
                        </div>
                    </div>
                </TooltipContent>
            </Tooltip>

            {/* actions — sibling of the link so clicks don't navigate */}
            <div className="absolute top-1 right-0.5 z-20 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                <NovelActions novelId={novel.id} novelTitle={novel.title} />
            </div>

            {isLast && (
                <span
                    aria-label="เล่มที่เปิดล่าสุด"
                    title="เล่มที่แก้ล่าสุด"
                    className="pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-[var(--forge-gold)]"
                />
            )}
        </div>
    )
}

export function Bookshelf({
    novels,
    lastOpenedId,
    newSlot,
}: {
    novels: ShelfNovel[]
    lastOpenedId?: string
    newSlot?: React.ReactNode
}) {
    // Forged-steel ledge drawn once per wrapped row via a repeating background.
    const period = SPINE_H + ROW_GAP
    const shelfBg = `repeating-linear-gradient(to bottom,
        transparent 0px,
        transparent ${SPINE_H}px,
        oklch(0.62 0.02 255) ${SPINE_H}px,
        oklch(0.62 0.02 255) ${SPINE_H + 1.5}px,
        oklch(0.42 0.02 255) ${SPINE_H + 1.5}px,
        oklch(0.42 0.02 255) ${SPINE_H + 6}px,
        oklch(0.18 0.02 255) ${SPINE_H + 6}px,
        oklch(0.18 0.02 255) ${SPINE_H + 9}px,
        transparent ${SPINE_H + 9}px,
        transparent ${period}px)`

    return (
        <TooltipProvider delayDuration={120}>
            <div className="mt-10 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-display font-medium text-base text-foreground">
                        ชั้นหนังสือ
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                        {Object.entries(NOVEL_STATUS).map(([key, item]) => (
                            <span key={key} className="inline-flex items-center gap-1.5">
                                <span
                                    aria-hidden="true"
                                    className="inline-block w-2.5 h-[3px] rounded-full"
                                    style={{ background: item.color }}
                                />
                                {item.label}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Cabinet frame */}
                <div className="rounded-xl border border-border bg-card/40 [box-shadow:inset_0_10px_24px_rgb(0_0_0_/_0.3)] overflow-hidden">
                    <div className="px-4 pt-6 pb-3">
                        <div
                            className="flex flex-wrap items-start gap-x-2"
                            style={{ rowGap: ROW_GAP, backgroundImage: shelfBg }}
                        >
                            {novels.map((novel) => (
                                <BookSpine
                                    key={novel.id}
                                    novel={novel}
                                    isLast={novel.id === lastOpenedId}
                                />
                            ))}
                            {newSlot}
                        </div>
                    </div>
                </div>

                <p className="text-xs text-muted-foreground">
                    จุดสีทองใต้สันหนังสือคือเล่มที่แก้ล่าสุด · คลิกกลางเมาส์เพื่อเปิดในแท็บใหม่
                </p>
            </div>
        </TooltipProvider>
    )
}
