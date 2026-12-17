"use client"

import { useEffect, useState } from "react"
import {
    RELEASED,
    CHANGE_KINDS,
    CHANGE_KIND_LABEL,
    CURRENT_VERSION,
    type ChangeKind,
} from "@/lib/changelog"
import { readSeenVersion, markSeen } from "@/lib/changelog-seen"
import {
    Collapsible,
    CollapsibleChevron,
    CollapsiblePanel,
    CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { cn } from "@/lib/utils"

const KIND_DOT: Record<ChangeKind, string> = {
    added: "bg-[var(--forge-gold)]",
    changed: "bg-sky-400",
    fixed: "bg-emerald-400",
    removed: "bg-muted-foreground",
}

function ReleaseSection({
    release,
    defaultOpen,
    isUnread,
}: {
    release: (typeof RELEASED)[number]
    defaultOpen: boolean
    isUnread: boolean
}) {
    const [open, setOpen] = useState(defaultOpen)

    return (
        <section className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-3 md:gap-6 pt-6 border-t border-border">
            <div className="md:sticky md:top-6 self-start flex md:flex-col items-baseline md:items-start gap-x-3 gap-y-1">
                <span className="font-mono text-sm font-medium text-foreground">
                    v{release.version}
                </span>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {release.date}
                </span>
                {isUnread && (
                    <span className="text-xs font-medium text-[var(--forge-gold)] md:mt-1">
                        ยังไม่ได้อ่าน
                    </span>
                )}
            </div>

            <Collapsible open={open} onOpenChange={setOpen}>
                <CollapsibleTrigger asChild>
                    <button
                        type="button"
                        data-state={open ? "open" : "closed"}
                        className="flex w-full items-start gap-2.5 text-left group"
                    >
                        <CollapsibleChevron open={open} className="mt-1.5" />
                        <h2 className="flex-1 font-display font-medium text-lg leading-snug text-foreground group-hover:text-[var(--forge-gold)] transition-colors">
                            {release.title}
                        </h2>
                        {!open && (
                            <span className="text-xs text-muted-foreground tabular-nums shrink-0 mt-1">
                                {release.entries.length} รายการ
                            </span>
                        )}
                    </button>
                </CollapsibleTrigger>

                <CollapsiblePanel>
                    <ul className="mt-3 space-y-2.5 pl-6">
                        {release.entries.map((item, i) => (
                            <li
                                key={i}
                                className="flex items-baseline gap-3 text-sm leading-relaxed max-w-[68ch]"
                            >
                                <span
                                    aria-hidden="true"
                                    title={CHANGE_KIND_LABEL[item.kind]}
                                    className={cn(
                                        "h-1.5 w-1.5 shrink-0 rounded-full -translate-y-0.5",
                                        KIND_DOT[item.kind]
                                    )}
                                />
                                <div>
                                    <span className="text-foreground">{item.text}</span>
                                    {item.detail && (
                                        <span className="block text-[13px] text-muted-foreground mt-0.5">
                                            {item.detail}
                                        </span>
                                    )}
                                </div>
                            </li>
                        ))}
                    </ul>
                </CollapsiblePanel>
            </Collapsible>
        </section>
    )
}

export function ChangelogView() {
    const [seenBefore, setSeenBefore] = useState<string | null>(null)

    useEffect(() => {
        setSeenBefore(readSeenVersion())
        markSeen(CURRENT_VERSION)
        window.dispatchEvent(new Event("mythoria:changelog-seen"))
    }, [])

    return (
        <div className="mx-auto w-full max-w-4xl px-4 md:px-6 py-4 md:py-6">
            <div>
                <h1 className="font-display font-medium text-[28px] leading-[1.2] tracking-[-0.01em] text-foreground">
                    มีอะไรใหม่
                </h1>
                <p className="mt-1.5 text-sm text-muted-foreground">
                    บันทึกการเปลี่ยนแปลงของ Mythoria · รุ่นปัจจุบัน{" "}
                    <span className="font-mono text-foreground">v{CURRENT_VERSION}</span>
                </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                {CHANGE_KINDS.map((kind) => (
                    <span key={kind} className="inline-flex items-center gap-1.5">
                        <span
                            aria-hidden="true"
                            className={cn("h-1.5 w-1.5 rounded-full", KIND_DOT[kind])}
                        />
                        {CHANGE_KIND_LABEL[kind]}
                    </span>
                ))}
            </div>

            <div className="mt-6 space-y-6">
                {RELEASED.map((release, index) => {
                    const isUnread =
                        seenBefore !== null &&
                        seenBefore !== release.version &&
                        release.version === CURRENT_VERSION
                    return (
                        <ReleaseSection
                            key={release.version}
                            release={release}
                            defaultOpen={index === 0}
                            isUnread={isUnread}
                        />
                    )
                })}
            </div>
        </div>
    )
}
