import { listTrash, purgeExpiredTrash } from "@/server/trash";
import { TRASH_RETENTION_DAYS } from "@/lib/trash";
import { TrashList } from "@/components/project/trash-list";
import { PageWrapper } from "@/components/page-warpper";

// หน้านี้ผูกกับ session เสมอ — บอก Next ตรง ๆ ไม่ต้องลอง prerender (ไม่งั้น listTrash จะกลืน
// DynamicServerError ของ Next ไว้ใน catch แล้วขึ้น log error กวนตอน build)
export const dynamic = "force-dynamic";

export default async function TrashPage() {
    // ล้างของหมดอายุตอนเปิดหน้า — ที่เดียวที่การันตีว่ามีคนรัน (ยังไม่มี cron)
    await purgeExpiredTrash().catch(() => { });
    const result = await listTrash();

    return (
        <PageWrapper breadcrumbs={[{ label: "ชั้นหนังสือ", href: "/dashboard" }, { label: "ถังขยะ", href: "/dashboard/trash" }]}>
            <div className="max-w-4xl mx-auto w-full px-4 md:px-6 py-4 md:py-6 space-y-6">
                <div>
                    <h1 className="font-display font-medium text-[28px] leading-[1.2] tracking-[-0.01em] text-foreground">
                        ถังขยะ
                    </h1>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                        ของที่ลบจะอยู่ที่นี่ {TRASH_RETENTION_DAYS} วัน กู้คืนได้ตลอดช่วงนั้น หลังจากนั้นระบบจะล้างถาวร
                    </p>
                </div>

                {result.success
                    ? <TrashList items={result.items ?? []} />
                    : <p className="text-sm text-destructive">{result.message}</p>}
            </div>
        </PageWrapper>
    );
}
