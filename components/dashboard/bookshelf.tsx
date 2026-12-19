"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { NovelActions } from "@/components/dashboard/novel-actions"
import { NOVEL_STATUS, novelBindingColor } from "@/lib/novel-theme"
import { BookOpen, PenTool, Search } from "lucide-react"
import { BookOpenOverlay } from "@/components/dashboard/book-open-overlay"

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
const SPINE_H = 264
const ROW_GAP = 32
const MIN_W = 60
const MAX_W = 120

function spineWidth(wordCount: number) {
    // 0 คำ → MIN, ~120k คำ → MAX
    const t = Math.min(1, wordCount / 120000)
    return Math.round(MIN_W + t * (MAX_W - MIN_W))
}

function BookSpine({ novel, isLast }: { novel: ShelfNovel; isLast: boolean }) {
    const router = useRouter()
    const [opening, setOpening] = useState<DOMRect | null>(null)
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
        setOpening(e.currentTarget.getBoundingClientRect())
        // ไม่ให้รอแอนิเมชัน: เริ่มเปลี่ยนหน้าทันที ปกเปิด (~250ms) เล่นระหว่างโหลด
        router.push(href)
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
                        aria-disabled={!!opening}
                        className={`relative block rounded-t-[3px] rounded-b-[1px] overflow-hidden outline-none ring-offset-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-[var(--forge-gold)] shadow-[inset_-8px_0_12px_rgb(0_0_0/0.28),inset_1px_0_0_oklch(1_0_0/0.1),0_1px_0_rgb(0_0_0/0.4)] ${
                            opening ? "opacity-0 pointer-events-none" : ""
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
                            <span className="inline-block max-w-[200px] -rotate-90 whitespace-nowrap overflow-hidden text-ellipsis font-display font-semibold text-[15px] tracking-tight text-white/90">
                                {novel.title}
                            </span>
                        </div>

                        {/* foot plate — chapter count */}
                        <div className="absolute bottom-0 inset-x-0 h-8 z-10 flex items-center justify-center border-t border-white/10 bg-black/15">
                            <span className="font-technical text-[11px] tabular-nums text-white/70">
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
                            <span className="text-[11px] text-muted-foreground tabular-nums">แก้ไข {updated}</span>
                        </div>
                    </div>
                </TooltipContent>
            </Tooltip>

            {/* actions — sibling of the link so clicks don't navigate */}
            <div className="absolute top-1 right-0.5 z-20 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                <NovelActions novelId={novel.id} novelTitle={novel.title} />
            </div>

            {opening && (
                <BookOpenOverlay from={opening} title={novel.title} binding={binding} headband={status.color} />
            )}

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

    const [q, setQ] = useState("")
    const [sort, setSort] = useState<"updated" | "title" | "words">("updated")
    const shown = novels
        .filter((n) => !q.trim() || n.title.toLowerCase().includes(q.trim().toLowerCase()))
        .sort((a, b) => sort === "title" ? a.title.localeCompare(b.title, "th")
            : sort === "words" ? b.wordCount - a.wordCount
            : b.updatedAt.localeCompare(a.updatedAt))

    return (
        <TooltipProvider delayDuration={120}>
            <div className="mt-10 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    {novels.length > 6 ? (
                        <div className="flex flex-wrap items-center gap-2">
                            <div className="relative">
                                <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
                                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="หาเล่ม" aria-label="ค้นหานิยายบนชั้น"
                                    className="h-9 w-56 rounded-md border border-input bg-background pl-8 pr-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                            </div>
                            <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="เรียงเล่ม"
                                className="h-9 rounded-md border border-input bg-background px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">
                                <option value="updated">แก้ล่าสุดก่อน</option>
                                <option value="title">ตามชื่อ</option>
                                <option value="words">คำมากสุดก่อน</option>
                            </select>
                        </div>
                    ) : <span />}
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
                            {shown.map((novel) => (
                                <BookSpine
                                    key={novel.id}
                                    novel={novel}
                                    isLast={novel.id === lastOpenedId}
                                />
                            ))}
                            {!q && newSlot}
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
