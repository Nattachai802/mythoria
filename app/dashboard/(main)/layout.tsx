import { ReactNode } from "react"
import { headers } from "next/headers"
import { and, desc, eq, isNull } from "drizzle-orm"

import { AppSidebar, type SidebarRecentNovel } from "@/components/app-sidebar"
import { SidebarProvider } from "@/components/ui/sidebar"
import { auth } from "@/lib/auth"
import { db } from "@/db/drizzle"
import { novels } from "@/db/schema"

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  let recentNovels: SidebarRecentNovel[] = []
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    })
    if (session?.user?.id) {
      recentNovels = await db.query.novels.findMany({
        where: and(
          eq(novels.userId, session.user.id),
          isNull(novels.deletedAt)
        ),
        orderBy: [desc(novels.updatedAt)],
        limit: 3,
        columns: {
          id: true,
          title: true,
          status: true,
          wordCount: true,
        },
      })
    }
  } catch {
    recentNovels = []
  }

  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar recentNovels={recentNovels} />
      <main className="flex flex-1 flex-col min-w-0">
        {children}
      </main>
    </SidebarProvider>
  )
}
