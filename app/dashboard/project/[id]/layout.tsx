import { cookies } from "next/headers"
import { ReactNode } from "react"
import { notFound } from "next/navigation"
import { getNovelByIdSimple } from "@/server/novel"
import { ProjectSidebar } from "@/components/project-sidebar"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"


type Props = {
    params: Promise<{ id: string }>
    children: ReactNode
}

export default async function ProjectLayout({ params, children }: Props) {
    const { id } = await params

    // Query ข้อมูล novel แบบ simple (ใช้แค่ title สำหรับ sidebar)
    const result = await getNovelByIdSimple(id)

    // ถ้าไม่เจอให้แสดง 404
    if (!result.success || !result.novel) {
        notFound()
    }

    return (
        <SidebarProvider defaultOpen={(await cookies()).get("sidebar_state")?.value !== "false"}>
            <ProjectSidebar
                projectId={id}
                projectTitle={result.novel.title}
                hasContent={(result.novel.wordCount ?? 0) > 0}
            />
            <SidebarInset className="min-w-0">
                <div className="flex flex-1 flex-col gap-4 p-4 min-w-0">
                    <SidebarTrigger className="-ml-1 -mb-2 size-8 text-muted-foreground" aria-label="เปิด/ปิดแถบเมนู" />
                    {children}
                </div>
                {/* ปุ่มลอย "ผู้ช่วยจัดการข้อมูล" (AssistantLauncher) ถอดออกชั่วคราว — รกตา รอหาที่วางที่เหมาะกว่า · ตัวคอมโพเนนต์ยังอยู่ */}
            </SidebarInset>
        </SidebarProvider>
    )
}