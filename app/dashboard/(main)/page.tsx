import Link from "next/link"
import { headers } from "next/headers"
import { auth } from "@/lib/auth"
import { getNovelsByUserId } from "@/server/novel"
import { PageWrapper } from "@/components/page-warpper"
import { BookOpen, Globe2, PenLine, Plus } from "lucide-react"
import { CreateProjectButton } from "@/components/dashboard/create-project-button"
import { Bookshelf, type ShelfNovel } from "@/components/dashboard/bookshelf"
import { NOVEL_STATUS, novelBindingColor } from "@/lib/novel-theme"
import { Button } from "@/components/ui/button"

function formatRelativeTime(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime()
  const mins = Math.max(1, Math.floor(diffMs / 60_000))
  if (mins < 60) return `${mins} นาทีที่แล้ว`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours} ชั่วโมงที่แล้ว`
  const days = Math.floor(hours / 24)
  if (days < 30) return `${days} วันที่แล้ว`
  return new Date(iso).toLocaleDateString("th-TH", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session) {
    return <div>เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่</div>
  }

  const { novels } = await getNovelsByUserId(session.user.id)

  const shelfNovels: ShelfNovel[] = (novels ?? []).map(
    (novel: (NonNullable<typeof novels>)[number]) => ({
      id: novel.id,
      title: novel.title,
      description: novel.description,
      wordCount: novel.wordCount,
      chaptersCount: novel.chapters?.length || 0,
      status: novel.status,
      updatedAt: new Date(novel.updatedAt).toISOString(),
    })
  )

  const totalWords = shelfNovels.reduce((sum, n) => sum + n.wordCount, 0)
  const latestNovel = shelfNovels[0]
  const resumeNovel =
    shelfNovels.find((n) => n.status !== "archived") ?? latestNovel

  return (
    <PageWrapper breadcrumbs={[{ label: "ชั้นหนังสือ", href: "/dashboard" }]}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 md:py-8">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div>
            <h1 className="font-display font-medium text-[32px] leading-[1.2] tracking-[-0.01em] text-foreground">
              ชั้นหนังสือ
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {shelfNovels.length > 0 ? (
                <>
                  <span className="tabular-nums">{shelfNovels.length}</span> เล่ม
                  <span className="mx-1.5 text-muted-foreground/60">·</span>
                  <span className="tabular-nums">
                    {totalWords.toLocaleString("th-TH")}
                  </span>{" "}
                  คำ
                  {latestNovel && (
                    <>
                      <span className="mx-1.5 text-muted-foreground/60">·</span>
                      แก้ล่าสุด {formatRelativeTime(latestNovel.updatedAt)}
                    </>
                  )}
                </>
              ) : (
                "ยังไม่มีเล่มบนชั้น"
              )}
            </p>
          </div>
          {/* ปุ่มสร้างเล่มใหม่อยู่ที่ช่องว่างท้ายชั้นแล้ว — ไม่ซ้ำที่หัว */}
        </div>

        {resumeNovel && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-[auto_1fr_auto] items-center gap-6 rounded-xl border border-border bg-card p-5 md:px-6">
            <div
              aria-hidden="true"
              className="hidden md:block relative w-14 h-32 rounded-[3px] overflow-hidden shadow-[inset_-6px_0_10px_rgb(0_0_0/0.25),inset_1px_0_0_oklch(1_0_0/0.08)]"
              style={{ background: novelBindingColor(resumeNovel.id) }}
            >
              <span
                className="absolute inset-x-0 top-0 h-[5px]"
                style={{
                  background:
                    (NOVEL_STATUS[resumeNovel.status] ?? NOVEL_STATUS.draft)
                      .color,
                }}
              />
            </div>

            <div className="min-w-0">
              <div className="text-[13px] text-muted-foreground">
                เขียนต่อจากครั้งก่อน
              </div>
              <h2 className="mt-0.5 font-display font-medium text-2xl leading-snug text-foreground truncate">
                {resumeNovel.title}
              </h2>
              {resumeNovel.description && (
                <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2 max-w-[68ch]">
                  {resumeNovel.description}
                </p>
              )}
              <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] text-muted-foreground">
                <span>
                  <b className="font-medium text-foreground tabular-nums">
                    {resumeNovel.chaptersCount}
                  </b>{" "}
                  บท
                </span>
                <span>
                  <b className="font-medium text-foreground tabular-nums">
                    {resumeNovel.wordCount.toLocaleString("th-TH")}
                  </b>{" "}
                  คำ
                </span>
                <span>
                  {(NOVEL_STATUS[resumeNovel.status] ?? NOVEL_STATUS.draft).label}
                </span>
                <span>แก้ล่าสุด {formatRelativeTime(resumeNovel.updatedAt)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                asChild
                className="bg-[var(--forge-gold)] text-[oklch(0.14_0.02_250)] hover:bg-[oklch(0.79_0.17_85)] font-medium"
              >
                <Link href={`/dashboard/project/${resumeNovel.id}`}>
                  <PenLine className="mr-1.5 h-4 w-4" />
                  เขียนต่อ
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link
                  href={`/dashboard/project/${resumeNovel.id}/worldbuilding`}
                >
                  <Globe2 className="mr-1.5 h-4 w-4" />
                  สร้างโลก
                </Link>
              </Button>
            </div>
          </div>
        )}

        {shelfNovels.length > 0 ? (
          <Bookshelf
            novels={shelfNovels}
            lastOpenedId={resumeNovel?.id}
            newSlot={
              <CreateProjectButton
                userId={session.user.id}
                trigger={
                  <button
                    type="button"
                    title="เริ่มเล่มใหม่"
                    aria-label="เริ่มเล่มใหม่"
                    className="ml-2 h-[264px] w-16 shrink-0 rounded-[3px] border border-dashed border-border/80 grid place-items-center text-muted-foreground hover:border-[var(--forge-gold)] hover:text-[var(--forge-gold)] transition-colors"
                  >
                    <Plus className="h-5 w-5" />
                  </button>
                }
              />
            }
          />
        ) : (
          <div className="mt-8 flex min-h-[360px] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/40 p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--forge-gold)]/10">
              <BookOpen className="h-6 w-6 text-[var(--forge-gold)]" />
            </div>
            <h3 className="mt-4 text-lg font-display font-medium">
              ชั้นหนังสือยังว่างเปล่า
            </h3>
            <p className="mb-5 mt-1.5 text-sm text-muted-foreground max-w-sm">
              ยังไม่มีเล่มไหนบนชั้น เริ่มเข้าเล่มนิยายเรื่องแรกของคุณวันนี้
            </p>
            <CreateProjectButton userId={session.user.id} />
          </div>
        )}
      </div>
    </PageWrapper>
  )
}
