"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import {
  LayoutDashboard,
  Settings,
  BarChart3,
  LogOut,
  ChevronsUpDown,
  Trash2,
  Bot,
  History,
  PanelLeft,
} from "lucide-react"
import { CURRENT_VERSION } from "@/lib/changelog"
import { readSeenVersion } from "@/lib/changelog-seen"
import { usePersistedOpen } from "@/lib/use-persisted-open"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar"
import {
  Collapsible,
  CollapsibleChevron,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { authClient } from "@/lib/auth-client"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export interface SidebarRecentNovel {
  id: string
  title: string
  status: string
  wordCount: number
}

const navItems = [
  { title: "ชั้นหนังสือ", href: "/dashboard", icon: LayoutDashboard },
  { title: "สถิติการเขียน", href: "/dashboard/analytics", icon: BarChart3 },
  { title: "ควบคุม AI", href: "/dashboard/ai-control", icon: Bot },
  { title: "มีอะไรใหม่", href: "/dashboard/changelog", icon: History },
  { title: "ถังขยะ", href: "/dashboard/trash", icon: Trash2 },
  { title: "ตั้งค่า", href: "/dashboard/settings", icon: Settings },
]

const STATUS_COLOR: Record<string, string> = {
  draft: "oklch(0.60 0.02 250)",
  in_progress: "var(--forge-gold)",
  completed: "var(--chart-4)",
  published: "var(--chart-3)",
  archived: "oklch(0.50 0.01 250)",
}

function formatCompactWords(words: number): string {
  if (words >= 1000) {
    return `${Math.round(words / 1000)}k`
  }
  return String(words)
}

/** จุดทองบนเมนู "มีอะไรใหม่" — ขึ้นเมื่อยังไม่เคยเปิดอ่านรุ่นปัจจุบัน */
function useHasUnreadChangelog() {
  const [unread, setUnread] = useState(false)
  useEffect(() => {
    const sync = () => setUnread(readSeenVersion() !== CURRENT_VERSION)
    sync()
    window.addEventListener("storage", sync)
    window.addEventListener("mythoria:changelog-seen", sync)
    return () => {
      window.removeEventListener("storage", sync)
      window.removeEventListener("mythoria:changelog-seen", sync)
    }
  }, [])
  return unread
}

export function AppSidebar({
  recentNovels = [],
}: {
  recentNovels?: SidebarRecentNovel[]
}) {
  const pathname = usePathname()
  const router = useRouter()
  const { data: session } = authClient.useSession()
  const hasUnreadChangelog = useHasUnreadChangelog()
  const { toggleSidebar } = useSidebar()
  const [recentOpen, setRecentOpen] = usePersistedOpen("sidebar:recent", true)

  const handleLogout = async () => {
    await authClient.signOut()
    router.push("/")
  }

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border bg-sidebar">
      <SidebarHeader className="pt-4 pb-2">
        <div className="flex items-center gap-2.5 px-2 h-9 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
          <button
            type="button"
            onClick={toggleSidebar}
            title="ย่อ/ขยายแถบข้าง (Ctrl+B)"
            className="flex size-7 shrink-0 items-center justify-center rounded-md border border-border/70 bg-card overflow-hidden hover:border-[var(--forge-gold)]/60 transition-colors"
          >
            <img
              src="/Gemini_Generated_Image_o3cvbro3cvbro3cv.png"
              alt="Mythoria Logo"
              className="h-full w-full object-cover"
            />
          </button>
          <span className="font-display font-medium text-[17px] tracking-[0.01em] text-foreground truncate group-data-[collapsible=icon]:hidden">
            Mythoria
          </span>
          <button
            type="button"
            onClick={toggleSidebar}
            aria-label="ย่อแถบข้าง"
            title="ย่อแถบข้าง (Ctrl+B)"
            className="ml-auto flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-sidebar-accent hover:text-foreground transition-colors group-data-[collapsible=icon]:hidden"
          >
            <PanelLeft className="size-4" />
          </button>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.title}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.title}</span>
                    {item.href === "/dashboard/changelog" && hasUnreadChangelog && (
                      <span
                        className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--forge-gold)]"
                        title={`มีรุ่นใหม่ v${CURRENT_VERSION} ที่ยังไม่ได้อ่าน`}
                      />
                    )}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        {recentNovels.length > 0 && (
          <SidebarGroup>
            <Collapsible open={recentOpen} onOpenChange={setRecentOpen}>
              <CollapsibleTrigger asChild>
                <button
                  type="button"
                  data-state={recentOpen ? "open" : "closed"}
                  className="group flex w-full items-center gap-1.5 px-2 h-6 text-xs text-muted-foreground hover:text-foreground transition-colors group-data-[collapsible=icon]:hidden"
                >
                  <CollapsibleChevron open={recentOpen} className="size-3" />
                  <span>เล่มล่าสุด</span>
                </button>
              </CollapsibleTrigger>
              <CollapsiblePanel>
                <SidebarMenu className="mt-1">
                  {recentNovels.map((novel) => {
                    const color = STATUS_COLOR[novel.status] ?? STATUS_COLOR.draft
                    const href = `/dashboard/project/${novel.id}`
                    return (
                      <SidebarMenuItem key={novel.id}>
                        <SidebarMenuButton
                          asChild
                          isActive={pathname.startsWith(href)}
                          tooltip={novel.title}
                          className="h-8"
                        >
                          <Link href={href} title={novel.title}>
                            <span
                              aria-hidden="true"
                              className="h-3.5 w-[3px] shrink-0 rounded-[2px]"
                              style={{ background: color }}
                            />
                            <span className="truncate text-[13px]">{novel.title}</span>
                            <span className="ml-auto font-mono text-[11px] tabular-nums text-muted-foreground group-data-[collapsible=icon]:hidden">
                              {formatCompactWords(novel.wordCount)}
                            </span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    )
                  })}
                </SidebarMenu>
              </CollapsiblePanel>
            </Collapsible>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            {session?.user && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton
                    size="lg"
                    className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                  >
                    <Avatar className="h-7 w-7 rounded-full">
                      <AvatarImage src={session.user.image || ""} alt={session.user.name} />
                      <AvatarFallback className="rounded-full text-xs">
                        {session.user.name?.charAt(0).toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <span className="truncate text-[13px] font-medium flex-1 text-left">
                      {session.user.name}
                    </span>
                    <ChevronsUpDown className="ml-auto size-4 text-muted-foreground" />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
                  side="right"
                  align="end"
                  sideOffset={4}
                >
                  <DropdownMenuLabel className="p-0 font-normal">
                    <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                      <Avatar className="h-8 w-8 rounded-full">
                        <AvatarImage src={session.user.image || ""} alt={session.user.name} />
                        <AvatarFallback className="rounded-full">
                          {session.user.name?.charAt(0).toUpperCase() || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="grid flex-1 text-left text-sm leading-tight">
                        <span className="truncate font-semibold">{session.user.name}</span>
                        <span className="truncate text-xs text-muted-foreground">{session.user.email}</span>
                      </div>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="text-red-500 focus:text-red-500 focus:bg-red-500/10 cursor-pointer"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>ออกจากระบบ</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
