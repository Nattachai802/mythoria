"use client";

import { useRouter } from "next/navigation";
import type { TimelineEvent } from "@/db/schema";
import type { ThreadWithBeats } from "@/server/plot-threads";
import type { ChapterForBoard } from "@/components/project/timeline/types";
import { useThreadWarnCount } from "@/components/project/timeline/plot-thread-ledger";

interface PlotPageTabsProps {
    novelId: string;
    activeTab: "board" | "threads";
    threads: ThreadWithBeats[];
    events: TimelineEvent[];
    chapters: ChapterForBoard[];
}

export function PlotPageTabs({ novelId, activeTab, threads, events, chapters }: PlotPageTabsProps) {
    const router = useRouter();
    const warnCount = useThreadWarnCount({ threads, events, chapters });

    const tabs = [
        { id: "board" as const, label: "กระดาน", href: `/dashboard/project/${novelId}/plot` },
        { id: "threads" as const, label: "ปมเรื่อง", href: `/dashboard/project/${novelId}/plot?tab=threads` },
    ];

    return (
        <div role="tablist" aria-label="โหมดหน้าพล็อต" className="flex gap-1" style={{ borderBottom: "1px solid var(--border)", paddingBottom: 0 }}>
            {tabs.map(tab => {
                const isActive = tab.id === activeTab;
                return (
                    <button
                        key={tab.id}
                        id={`plot-tab-${tab.id}`}
                        role="tab"
                        aria-selected={isActive}
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => router.push(tab.href)}
                        onKeyDown={(e) => {
                            // ลูกศรซ้าย/ขวาสลับแท็บ ตามแบบ tablist
                            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
                            const next = tabs[(tabs.findIndex((t) => t.id === tab.id) + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
                            router.push(next.href);
                            document.getElementById(`plot-tab-${next.id}`)?.focus();
                        }}
                        // หน้าเปลี่ยนแค่ ?tab= component ไม่ถูกสร้างใหม่ ปุ่มที่กดจึงถือ focus ค้าง — โชว์กรอบเฉพาะตอนใช้คีย์บอร์ด
                        className="outline-none focus-visible:ring-2 focus-visible:ring-[var(--forge-amber)] focus-visible:ring-offset-1 focus-visible:ring-offset-background"
                        style={{
                            padding: "8px 16px",
                            border: "none",
                            background: "transparent",
                            borderBottom: isActive ? "2px solid var(--forge-gold)" : "2px solid transparent",
                            color: isActive ? "var(--foreground)" : "var(--muted-foreground)",
                            fontFamily: "var(--font-technical)",
                            fontSize: 13,
                            fontWeight: isActive ? 600 : 400,
                            cursor: "pointer",
                            transition: "color 0.15s, border-color 0.15s",
                            marginBottom: -1,
                        }}
                    >
                        {tab.label}
                        {tab.id === "threads" && warnCount > 0 && (
                            <span className="ml-1.5 tabular-nums text-warning" aria-label={`${warnCount} ปมต้องดู`}>⚠{warnCount}</span>
                        )}
                    </button>
                );
            })}
        </div>
    );
}
