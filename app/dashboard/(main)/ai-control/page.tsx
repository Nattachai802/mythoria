import { PageWrapper } from "@/components/page-warpper";
import { LiveFeatureGrids } from "@/components/dashboard/ai-control/live-feature-grid";
import { ModelMapSection } from "@/components/dashboard/ai-control/model-map-section";
import { RecentRunsSection } from "@/components/dashboard/ai-control/recent-runs-section";
import { getAiOverview, type AiFeatureView } from "@/server/ai-control";

export const dynamic = "force-dynamic";

const isPythonOnly = (f: AiFeatureView) =>
    f.steps.length > 0 && f.steps.every((s) => s.order === "ภายใน Python");

export default async function AiControlPage() {
    const data = await getAiOverview();

    if (data.isGuest) {
        return (
            <PageWrapper
                breadcrumbs={[
                    { label: "ชั้นหนังสือ", href: "/dashboard" },
                    { label: "ควบคุม AI", href: "/dashboard/ai-control" },
                ]}
            >
                <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 md:py-8 space-y-6">
                    <h1 className="font-display font-medium text-[32px] leading-[1.2] tracking-[-0.01em]">
                        ควบคุม AI
                    </h1>
                    <div className="rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
                        โหมดผู้เยี่ยมชมไม่สามารถดูแผงควบคุม AI ได้
                    </div>
                </div>
            </PageWrapper>
        );
    }

    const totalTokens = data.totalsToday.promptTokens + data.totalsToday.completionTokens;
    const errorCount = data.recentRuns.filter((r) => r.status === "error").length;
    const enabledCount = data.features.filter((f) => f.enabled).length;
    const nextjsFeatures = data.features.filter((f) => !isPythonOnly(f));
    const pythonFeatures = data.features.filter(isPythonOnly);

    return (
        <PageWrapper
            breadcrumbs={[
                { label: "ชั้นหนังสือ", href: "/dashboard" },
                { label: "ควบคุม AI", href: "/dashboard/ai-control" },
            ]}
        >
            <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 md:py-8 space-y-8">
                <div>
                    <h1 className="font-display font-medium text-[32px] leading-[1.2] tracking-[-0.01em]">
                        ควบคุม AI
                    </h1>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                        ภาพรวมการใช้ AI และโควตารายวันของบัญชีคุณ
                    </p>
                </div>

                {/* Summary strip */}
                <div className="rounded-xl border border-border bg-card grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
                    <div className="p-5">
                        <div className="text-[13px] text-muted-foreground">เรียกใช้ AI วันนี้</div>
                        <div className="mt-2 font-display font-medium text-[32px] leading-[1.1] tabular-nums">
                            {data.totalsToday.runs.toLocaleString("th-TH")}
                        </div>
                        <div className="mt-1.5 text-xs text-muted-foreground">
                            {errorCount > 0 ? (
                                <span className="text-[oklch(0.74_0.13_25)]">
                                    ผิดพลาด {errorCount} ครั้งล่าสุด
                                </span>
                            ) : (
                                "ไม่มีข้อผิดพลาดล่าสุด"
                            )}
                        </div>
                    </div>

                    <div className="p-5">
                        <div className="text-[13px] text-muted-foreground">โทเค็นวันนี้</div>
                        <div className="mt-2 font-display font-medium text-[32px] leading-[1.1] tabular-nums">
                            {totalTokens.toLocaleString("th-TH")}
                        </div>
                        <div className="mt-1.5 text-xs text-muted-foreground tabular-nums">
                            เข้า {data.totalsToday.promptTokens.toLocaleString("th-TH")} · ออก{" "}
                            {data.totalsToday.completionTokens.toLocaleString("th-TH")}
                        </div>
                    </div>

                    <div className="p-5">
                        <div className="text-[13px] text-muted-foreground">ฟีเจอร์ที่เปิดใช้งาน</div>
                        <div className="mt-2 font-display font-medium text-[32px] leading-[1.1] tabular-nums">
                            {enabledCount}
                            <span className="ml-1 text-base font-normal text-muted-foreground">
                                /{data.features.length}
                            </span>
                        </div>
                        <div className="mt-1.5 text-xs text-muted-foreground">
                            ปิดอยู่ {data.features.length - enabledCount} ฟีเจอร์
                        </div>
                    </div>
                </div>

                <LiveFeatureGrids groups={[{ heading: "ฟีเจอร์ AI ในแอป", features: nextjsFeatures }]} />

                <RecentRunsSection runs={data.recentRuns} />

                {/* ponytail: <details> ของเบราว์เซอร์พอ — ส่วนนักพัฒนาไม่ต้องโผล่ให้นักเขียนเห็นตั้งแต่แรก */}
                <details className="group rounded-lg border border-border">
                    <summary className="cursor-pointer select-none px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground">
                        สำหรับนักพัฒนา
                    </summary>
                    <div className="space-y-6 border-t border-border p-4">
                <LiveFeatureGrids groups={[{ heading: "งานเบื้องหลัง (Python)", features: pythonFeatures }]} />

                <ModelMapSection features={data.features} />

                <p className="text-xs text-muted-foreground">
                    แก้ flag หรือโควตาผ่าน{" "}
                    <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded border border-border bg-card text-foreground">
                        npm run ai list
                    </kbd>{" "}
                    · โควตารีเซ็ตที่เที่ยงคืน
                </p>
                    </div>
                </details>
            </div>
        </PageWrapper>
    );
}
