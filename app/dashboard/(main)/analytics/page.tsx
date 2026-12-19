import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { getAccountAnalytics } from "@/server/analytics";
import { PageWrapper } from "@/components/page-warpper";
import { AnalyticsView } from "@/components/analytics/analytics-view";

export default async function AccountAnalyticsPage() {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) return <div className="p-8">เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่</div>;

    const result = await getAccountAnalytics(session.user.id);

    if (!result.success) {
        return (
            <PageWrapper breadcrumbs={[{ label: "ชั้นหนังสือ", href: "/dashboard" }, { label: "สถิติการเขียน", href: "/dashboard/analytics" }]}>
                <p className="p-8 text-destructive">โหลดสถิติไม่สำเร็จ</p>
            </PageWrapper>
        );
    }

    const { totals, streak, activity, portfolio } = result;

    return (
        <PageWrapper breadcrumbs={[{ label: "ชั้นหนังสือ", href: "/dashboard" }, { label: "สถิติการเขียน", href: "/dashboard/analytics" }]}>
            <AnalyticsView
                totals={totals}
                streak={streak}
                activity={activity}
                portfolio={portfolio}
            />
        </PageWrapper>
    );
}
