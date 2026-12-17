"use client"

import Link from "next/link"
import { ActivityCalendar } from "@/components/analytics/activity-calendar"
import {
  Collapsible,
  CollapsibleChevron,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { useCountUp } from "@/lib/use-count-up"
import { usePersistedOpen } from "@/lib/use-persisted-open"

export interface AnalyticsActivityPoint {
  date: string
  count: number
  words: number
}

export interface AnalyticsPortfolioItem {
  id: string
  title: string
  status: string
  wordCount: number
  chaptersCount: number
  targetWordCount: number | null
  progress: number
}

interface AnalyticsViewProps {
  totals: {
    words: number
    novels: number
    chapters: number
    activeDays: number
  }
  streak: {
    current: number
    best: number
  }
  activity: AnalyticsActivityPoint[]
  portfolio: AnalyticsPortfolioItem[]
}

function CountNumber({ value }: { value: number }) {
  const animated = useCountUp(value)
  return (
    <span aria-label={value.toLocaleString("th-TH")} className="tabular-nums">
      {animated.toLocaleString("th-TH")}
    </span>
  )
}

export function AnalyticsView({
  totals,
  streak,
  activity,
  portfolio,
}: AnalyticsViewProps) {
  const [calendarOpen, setCalendarOpen] = usePersistedOpen(
    "analytics:calendar",
    false
  )

  const recent30 = activity.slice(-30)
  const prev30 = activity.length >= 60 ? activity.slice(-60, -30) : []
  const recent30Words = recent30.reduce((sum, d) => sum + d.words, 0)
  const prev30Words = prev30.reduce((sum, d) => sum + d.words, 0)
  const hasMonthComparison = prev30.length === 30 && prev30Words > 0
  const monthDeltaPct = hasMonthComparison
    ? Math.round(((recent30Words - prev30Words) / prev30Words) * 100)
    : null

  const maxDailyWords = recent30.reduce((m, d) => Math.max(m, d.words), 0)
  const rankedBooks = [...portfolio].sort((a, b) => b.wordCount - a.wordCount)
  const maxBookWords = rankedBooks[0]?.wordCount || 1

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 md:py-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display font-medium text-[28px] leading-[1.2] tracking-[-0.01em] text-foreground">
          สถิติการเขียน
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          ภาพรวมการเขียน 90 วันล่าสุด · เดือนนี้{" "}
          <span className="tabular-nums text-foreground font-medium">
            {recent30Words.toLocaleString("th-TH")}
          </span>{" "}
          คำ
        </p>
      </div>

      {/* 4-column unified stat strip */}
      <div className="rounded-xl border border-border bg-card grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border">
        <div className="p-5">
          <div className="text-[13px] text-muted-foreground">คำทั้งหมด</div>
          <div className="mt-2 font-display font-medium text-[28px] leading-[1.1]">
            <CountNumber value={totals.words} />
          </div>
          {monthDeltaPct !== null && (
            <div className="mt-1.5 text-xs text-muted-foreground">
              <span
                className={
                  monthDeltaPct >= 0
                    ? "text-[oklch(0.78_0.12_160)]"
                    : "text-[oklch(0.74_0.13_25)]"
                }
              >
                {monthDeltaPct >= 0 ? `+${monthDeltaPct}%` : `${monthDeltaPct}%`}
              </span>{" "}
              เทียบ 30 วันก่อนหน้า
            </div>
          )}
        </div>

        <div className="p-5">
          <div className="text-[13px] text-muted-foreground">นิยาย</div>
          <div className="mt-2 font-display font-medium text-[28px] leading-[1.1]">
            <CountNumber value={totals.novels} />
          </div>
          <div className="mt-1.5 text-xs text-muted-foreground">
            <span className="tabular-nums">{totals.chapters.toLocaleString("th-TH")}</span>{" "}
            บททั้งหมด
          </div>
        </div>

        <div className="p-5">
          <div className="text-[13px] text-muted-foreground">วันที่ลงมือเขียน</div>
          <div className="mt-2 font-display font-medium text-[28px] leading-[1.1]">
            <CountNumber value={totals.activeDays} />
          </div>
          <div className="mt-1.5 text-xs text-muted-foreground">จาก 90 วันล่าสุด</div>
        </div>

        <div className="p-5">
          <div className="text-[13px] text-muted-foreground">เขียนต่อเนื่อง</div>
          <div className="mt-2 font-display font-medium text-[28px] leading-[1.1] text-[var(--forge-gold)]">
            <CountNumber value={streak.current} />
            <span className="ml-1.5 text-sm font-normal text-muted-foreground">
              วัน
            </span>
          </div>
          <div className="mt-1.5 text-xs text-muted-foreground">
            สถิติสูงสุด{" "}
            <span className="tabular-nums">{streak.best.toLocaleString("th-TH")}</span>{" "}
            วัน
          </div>
        </div>
      </div>

      {/* Split: Words per day + Words by book */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
        {/* Daily chart */}
        <section className="rounded-xl border border-border bg-card p-5 md:p-6 flex flex-col">
          <div>
            <h3 className="font-display font-medium text-base text-foreground">
              คำต่อวัน
            </h3>
            <p className="text-[13px] text-muted-foreground mt-0.5">
              30 วันล่าสุด · แท่งสีทองคือวันนี้
            </p>
          </div>

          {maxDailyWords === 0 ? (
            <div className="flex-1 min-h-[200px] flex items-center justify-center text-sm text-muted-foreground">
              ยังไม่มีการเขียนในเดือนนี้
            </div>
          ) : (
            <div className="mt-5 flex-1 flex flex-col justify-end">
              <svg
                viewBox={`0 0 ${recent30.length * 16} 140`}
                className="w-full h-44 overflow-visible"
                role="img"
                aria-label="กราฟจำนวนคำต่อวัน 30 วันล่าสุด"
              >
                {recent30.map((pt, i) => {
                  const h = Math.max(
                    pt.words > 0 ? 4 : 1,
                    Math.round((pt.words / maxDailyWords) * 116)
                  )
                  const isToday = i === recent30.length - 1
                  return (
                    <g key={pt.date}>
                      <title>
                        {pt.date}: {pt.words.toLocaleString("th-TH")} คำ
                      </title>
                      <rect
                        x={i * 16 + 2}
                        y={128 - h}
                        width={11}
                        height={h}
                        rx={2}
                        className="animate-grow"
                        style={{
                          animationDelay: `${Math.min(i * 12, 240)}ms`,
                          fill: isToday
                            ? "var(--forge-gold)"
                            : pt.words > 0
                              ? "oklch(0.60 0.02 250)"
                              : "oklch(0.93 0.01 85 / 0.08)",
                        }}
                      />
                    </g>
                  )
                })}
              </svg>
              <div className="mt-2 flex items-center justify-between text-[11px] font-mono text-muted-foreground tabular-nums">
                <span>{recent30[0]?.date}</span>
                <span>สูงสุด {maxDailyWords.toLocaleString("th-TH")} คำ/วัน</span>
                <span>วันนี้</span>
              </div>
            </div>
          )}
        </section>

        {/* Words by book */}
        <section className="rounded-xl border border-border bg-card p-5 md:p-6">
          <h3 className="font-display font-medium text-base text-foreground">
            คำตามเล่ม
          </h3>
          <p className="text-[13px] text-muted-foreground mt-0.5">
            เรียงตามจำนวนคำทั้งหมด
          </p>

          {rankedBooks.length === 0 ? (
            <p className="mt-8 text-sm text-muted-foreground text-center">
              ยังไม่มีนิยาย
            </p>
          ) : (
            <div className="mt-4 flex flex-col gap-3.5">
              {rankedBooks.map((book, idx) => {
                const pct = Math.max(
                  2,
                  Math.round((book.wordCount / maxBookWords) * 100)
                )
                return (
                  <Link
                    key={book.id}
                    href={`/dashboard/project/${book.id}`}
                    className="group grid grid-cols-[1fr_auto] gap-x-3 gap-y-1.5 text-[13px]"
                  >
                    <span className="truncate text-foreground group-hover:text-[var(--forge-gold)] transition-colors">
                      {book.title}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      {book.wordCount.toLocaleString("th-TH")}
                    </span>
                    <span className="col-span-2 h-1 rounded-full bg-foreground/[0.07] overflow-hidden">
                      <span
                        className="block h-full rounded-full animate-fillx"
                        style={{
                          width: `${pct}%`,
                          background:
                            idx === 0
                              ? "var(--forge-gold)"
                              : "oklch(0.55 0.02 250)",
                        }}
                      />
                    </span>
                  </Link>
                )
              })}
            </div>
          )}
        </section>
      </div>

      {/* Collapsible 90-day ActivityCalendar */}
      <Collapsible open={calendarOpen} onOpenChange={setCalendarOpen}>
        <CollapsibleTrigger asChild>
          <button
            type="button"
            data-state={calendarOpen ? "open" : "closed"}
            className="flex w-full items-center gap-2.5 h-11 px-4 rounded-xl border border-border bg-card/60 hover:bg-card text-left transition-colors"
          >
            <CollapsibleChevron open={calendarOpen} />
            <span className="text-sm font-medium text-foreground">
              ปฏิทินกิจกรรม 90 วัน
            </span>
            <span className="ml-auto text-xs text-muted-foreground">
              {calendarOpen ? "ซ่อน" : "แสดง"}
            </span>
          </button>
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <div className="mt-2 rounded-xl border border-border bg-card p-5 overflow-x-auto">
            <ActivityCalendar activity={activity} large />
          </div>
        </CollapsiblePanel>
      </Collapsible>
    </div>
  )
}
