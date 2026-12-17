"use client";

import { useEffect, useState } from "react";
import { getActiveFeatureKeys } from "@/server/ai-control";
import type { AiFeatureView } from "@/server/ai-control";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

const POLL_MS = 4000;

export function LiveFeatureGrids({
    groups,
}: {
    groups: Array<{ heading: string; features: AiFeatureView[] }>;
}) {
    const visibleGroups = groups.filter((g) => g.features.length > 0);
    const [activeTab, setActiveTab] = useState(visibleGroups[0]?.heading ?? "");
    const allFeatures = visibleGroups.flatMap((g) => g.features);

    const [active, setActive] = useState<Record<string, string>>(() =>
        Object.fromEntries(
            allFeatures
                .filter((f) => f.activeSince)
                .map((f) => [f.key, f.activeSince as string])
        )
    );

    useEffect(() => {
        const id = setInterval(async () => {
            if (document.visibilityState !== "visible") return;
            try {
                setActive(await getActiveFeatureKeys());
            } catch {
                // Ignore transient poll errors
            }
        }, POLL_MS);
        return () => clearInterval(id);
    }, []);

    const currentGroup =
        visibleGroups.find((g) => g.heading === activeTab) ?? visibleGroups[0];
    if (!currentGroup) return null;

    return (
        <section className="space-y-3">
            <div className="flex items-center justify-between gap-4 flex-wrap">
                <h2 className="font-display font-medium text-base text-foreground">
                    สถานะฟีเจอร์ AI
                </h2>
                {visibleGroups.length > 1 && (
                    <div
                        role="tablist"
                        aria-label="กลุ่มฟีเจอร์ AI"
                        className="inline-flex p-[3px] gap-0.5 rounded-lg bg-card border border-border"
                    >
                        {visibleGroups.map((g) => {
                            const selected = g.heading === currentGroup.heading;
                            return (
                                <button
                                    key={g.heading}
                                    type="button"
                                    role="tab"
                                    aria-selected={selected}
                                    onClick={() => setActiveTab(g.heading)}
                                    className={`h-7 px-3 rounded-md text-[13px] transition-colors ${
                                        selected
                                            ? "bg-accent text-foreground shadow-[inset_0_0_0_1px_var(--border)]"
                                            : "text-muted-foreground hover:text-foreground"
                                    }`}
                                >
                                    {g.heading} ({g.features.length})
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>

            <div className="rounded-xl border border-border bg-card overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>ฟีเจอร์</TableHead>
                            <TableHead>โมเดล</TableHead>
                            <TableHead className="w-52">โควตาวันนี้</TableHead>
                            <TableHead className="w-28 text-right">สถานะ</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody key={currentGroup.heading} className="animate-fade">
                        {currentGroup.features.map((f) => {
                            const isRunning = Boolean(active[f.key]);
                            const primaryStep = f.steps[0];
                            const limit = f.dailyLimit;
                            const pct =
                                limit && limit > 0
                                    ? Math.min(100, Math.round((f.usedToday / limit) * 100))
                                    : 0;
                            const isHot = limit !== null && limit > 0 && pct >= 80;

                            return (
                                <TableRow
                                    key={f.key}
                                    className={f.enabled ? "" : "opacity-60"}
                                >
                                    <TableCell>
                                        <div className="font-medium text-sm text-foreground">
                                            {f.label}
                                        </div>
                                        <div className="text-xs text-muted-foreground line-clamp-1">
                                            {f.description}
                                        </div>
                                    </TableCell>
                                    <TableCell className="font-mono text-xs text-muted-foreground">
                                        {primaryStep
                                            ? `${primaryStep.provider}/${primaryStep.model}`
                                            : "—"}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <span className="font-mono text-[11px] tabular-nums text-muted-foreground w-16 shrink-0">
                                                {limit !== null
                                                    ? `${f.usedToday}/${limit}`
                                                    : `${f.usedToday}/∞`}
                                            </span>
                                            {limit !== null && limit > 0 && (
                                                <span className="flex-1 h-1 rounded-full bg-foreground/[0.08] overflow-hidden">
                                                    <span
                                                        className="block h-full rounded-full animate-fillx"
                                                        style={{
                                                            width: `${pct}%`,
                                                            background: isHot
                                                                ? "var(--forge-gold)"
                                                                : "oklch(0.60 0.02 250)",
                                                        }}
                                                    />
                                                </span>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        {isRunning ? (
                                            <span className="inline-flex items-center gap-1.5 text-[13px] text-[var(--forge-gold)]">
                                                <span className="h-1.5 w-1.5 rounded-full bg-[var(--forge-gold)] animate-pulse" />
                                                กำลังทำงาน
                                            </span>
                                        ) : f.enabled ? (
                                            <span className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground">
                                                <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.72_0.12_160)]" />
                                                เปิด
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground">
                                                <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />
                                                ปิด
                                            </span>
                                        )}
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </div>
        </section>
    );
}
