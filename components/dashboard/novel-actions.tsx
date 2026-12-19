"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { MoreVertical, Pencil, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { deleteNovel } from "@/server/novel"
import { restoreFromTrash } from "@/server/trash"

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"

interface NovelActionsProps {
    novelId: string
    novelTitle: string
}

export function NovelActions({ novelId, novelTitle }: NovelActionsProps) {
    const router = useRouter()
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
    const [isDeleting, setIsDeleting] = useState(false)

    const handleDelete = async () => {
        setIsDeleting(true)
        try {
            const result = await deleteNovel(novelId)
            if (result.success) {
                // ลบ = ย้ายลงถังขยะ (deletedAt) จึงเลิกทำได้ทันที และกู้จากถังขยะได้ภายหลัง
                toast.success(`ย้าย "${novelTitle}" ไปถังขยะแล้ว`, {
                    description: "กู้คืนได้ภายใน 7 วันที่หน้าถังขยะ",
                    action: {
                        label: "เลิกทำ",
                        onClick: async () => {
                            const r = await restoreFromTrash("novel", novelId)
                            if (r.success) { toast.success("กู้คืนแล้ว"); router.refresh() }
                            else toast.error("กู้คืนไม่สำเร็จ ลองที่หน้าถังขยะ")
                        },
                    },
                })
                router.refresh()
            } else {
                toast.error(result.message || "ย้ายไปถังขยะไม่สำเร็จ")
            }
        } catch {
            toast.error("ย้ายไปถังขยะไม่สำเร็จ ลองใหม่อีกครั้ง")
        } finally {
            setIsDeleting(false)
            setIsDeleteDialogOpen(false)
        }
    }

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="-mr-2 h-8 w-8" aria-label={`ตัวเลือกของ ${novelTitle}`}>
                        <MoreVertical className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => router.push(`/dashboard/project/${novelId}`)}>
                        <Pencil className="mr-2 h-4 w-4" />
                        เปิดเรื่อง
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        className="text-destructive focus:text-destructive"
                        onClick={() => setIsDeleteDialogOpen(true)}
                    >
                        <Trash2 className="mr-2 h-4 w-4" />
                        ย้ายไปถังขยะ
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>ย้าย &ldquo;{novelTitle}&rdquo; ไปถังขยะ?</DialogTitle>
                        <DialogDescription>
                            นิยายและทุกบทจะหายจากชั้นหนังสือ กู้คืนได้ภายใน 7 วันที่หน้าถังขยะ หลังจากนั้นจะถูกลบถาวร
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setIsDeleteDialogOpen(false)}
                            disabled={isDeleting}
                        >
                            ยกเลิก
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={handleDelete}
                            disabled={isDeleting}
                        >
                            {isDeleting ? "กำลังย้าย…" : "ย้ายไปถังขยะ"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    )
}
