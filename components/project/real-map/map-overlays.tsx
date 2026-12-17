"use client"

import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    Collapsible,
    CollapsibleChevron,
    CollapsiblePanel,
    CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { usePersistedOpen } from "@/lib/use-persisted-open"
import { cn } from "@/lib/utils"

export type MapLegendItem = {
    key: string
    color: string
    label: string
    n?: number
}

interface MapOverlaysProps {
    hint: string | null
    onCancelHint: () => void
    eras: { id: string; name: string }[]
    era: string | null
    onSelectEra: (eraId: string | null) => void
    legendTitle?: string | null
    legend: MapLegendItem[]
}

export function MapOverlays({
    hint,
    onCancelHint,
    eras,
    era,
    onSelectEra,
    legendTitle,
    legend,
}: MapOverlaysProps) {
    const [legendOpen, setLegendOpen] = usePersistedOpen("world:map-legend", true)

    return (
        <>
            {hint && (
                <div
                    role="status"
                    className="absolute top-4 left-1/2 z-10 flex max-w-[60%] -translate-x-1/2 items-center gap-2 rounded-lg border border-border bg-background/95 px-3 py-1.5 text-sm shadow-lg backdrop-blur-sm"
                >
                    <span className="truncate">{hint}</span>
                    <kbd className="shrink-0 rounded border border-border px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                        Esc
                    </kbd>
                    <Button
                        size="icon"
                        variant="ghost"
                        className="size-6 shrink-0"
                        aria-label="เลิก"
                        onClick={onCancelHint}
                    >
                        <X className="size-3.5" />
                    </Button>
                </div>
            )}

            {legend.length > 0 && (
                <div
                    aria-label="คำอธิบายสี"
                    className="absolute bottom-4 left-4 z-10 max-w-56 rounded-lg border border-border bg-background/95 shadow-lg backdrop-blur-sm"
                >
                    <Collapsible open={legendOpen} onOpenChange={setLegendOpen}>
                        <CollapsibleTrigger asChild>
                            <button
                                type="button"
                                data-state={legendOpen ? "open" : "closed"}
                                className="flex w-full items-center gap-2 px-3 py-2 text-xs font-medium text-foreground"
                            >
                                <CollapsibleChevron open={legendOpen} className="size-3" />
                                <span className="truncate">
                                    {legendTitle ?? "คำอธิบายสี"}
                                </span>
                            </button>
                        </CollapsibleTrigger>
                        <CollapsiblePanel>
                            <ul className="space-y-1 px-3 pb-2.5 text-xs">
                                {legend.map((x) => (
                                    <li key={x.key} className="flex items-center gap-2">
                                        <span
                                            aria-hidden="true"
                                            className="size-2.5 shrink-0 rounded-[2px]"
                                            style={{ background: x.color }}
                                        />
                                        <span className="min-w-0 flex-1 truncate text-muted-foreground">
                                            {x.label}
                                        </span>
                                        {x.n !== undefined && (
                                            <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                                                {x.n}
                                            </span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </CollapsiblePanel>
                    </Collapsible>
                </div>
            )}

            {eras.length > 0 && (
                <div
                    role="group"
                    aria-label="ไม้บรรทัดยุค"
                    className="absolute bottom-4 left-1/2 z-10 flex max-w-[calc(100%-2rem)] -translate-x-1/2 items-stretch overflow-x-auto rounded-lg border border-border bg-background/95 p-1 shadow-lg backdrop-blur-sm"
                >
                    <EraTab
                        label="ทุกยุค"
                        active={era === null}
                        first
                        onClick={() => onSelectEra(null)}
                    />
                    {eras.map((x) => (
                        <EraTab
                            key={x.id}
                            label={x.name}
                            active={era === x.id}
                            onClick={() => onSelectEra(x.id)}
                        />
                    ))}
                </div>
            )}
        </>
    )
}

function EraTab({
    label,
    active,
    first = false,
    onClick,
}: {
    label: string
    active: boolean
    first?: boolean
    onClick: () => void
}) {
    return (
        <button
            type="button"
            aria-pressed={active}
            onClick={onClick}
            className={cn(
                "relative shrink-0 rounded-md px-3.5 py-1.5 text-[13px] transition-colors",
                !first &&
                    "before:absolute before:left-0 before:top-2 before:bottom-2 before:w-px before:bg-border",
                active
                    ? "text-foreground font-medium"
                    : "text-muted-foreground hover:bg-foreground/[0.05] hover:text-foreground"
            )}
        >
            {label}
            {active && (
                <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-[var(--forge-gold)]"
                />
            )}
        </button>
    )
}
