"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { deleteChapter } from "@/server/chapter"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Chapter } from "@/db/schema"

interface DeleteChapterDialogProps {
    chapter: Chapter
    open: boolean
    onOpenChange: (open: boolean) => void
}

export function DeleteChapterDialog({ chapter, open, onOpenChange }: DeleteChapterDialogProps) {
    const router = useRouter()
    const [isPending, startTransition] = useTransition()

    const onDelete = () => {
        startTransition(async () => {
            const result = await deleteChapter(chapter.id)
            if (result.success) {
                toast.success("ลบบทแล้ว")
                onOpenChange(false)
                router.refresh()
            } else {
                toast.error("ลบไม่สำเร็จ")
            }
        })
    }

    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>แน่ใจไหม?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This will permanently delete "{chapter.title}".
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>ยกเลิก</AlertDialogCancel>
                    <AlertDialogAction
                        onClick={(e) => { e.preventDefault(); onDelete(); }}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        disabled={isPending}
                    >
                        ลบ
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}