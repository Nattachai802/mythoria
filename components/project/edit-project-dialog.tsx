"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { Pencil, Save } from "lucide-react";
import { updateNovel } from "@/server/novel";

interface EditProjectDialogProps {
    novelId: string;
    initialTitle: string;
    initialDescription: string;
    trigger?: React.ReactNode;
}

export function EditProjectDialog({
    novelId,
    initialTitle,
    initialDescription,
    trigger,
}: EditProjectDialogProps) {
    const router = useRouter();
    const [open, setOpen] = useState(false);
    const [title, setTitle] = useState(initialTitle);
    const [description, setDescription] = useState(initialDescription);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!title.trim()) {
            toast.error("ต้องมีชื่อ");
            return;
        }

        setIsSubmitting(true);

        try {
            const result = await updateNovel(novelId, {
                title: title.trim(),
                description: description.trim() || null,
            });

            if (result.success) {
                toast.success("บันทึกนิยายแล้ว");
                setOpen(false);
                router.refresh();
            } else {
                toast.error(result.message || "Failed to update project");
            }
        } catch (error) {
            console.error("Update error:", error);
            toast.error("บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleOpenChange = (newOpen: boolean) => {
        setOpen(newOpen);
        if (newOpen) {
            // Reset form when opening
            setTitle(initialTitle);
            setDescription(initialDescription);
        }
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                {trigger || (
                    <Button variant="outline">
                        <Pencil className="mr-2 h-4 w-4" />
                        แก้ไขรายละเอียด
                    </Button>
                )}
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>แก้ไขนิยาย</DialogTitle>
                    <DialogDescription>
                        แก้ชื่อเรื่องและคำอธิบาย
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="title">ชื่อเรื่อง</Label>
                        <Input
                            id="title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="ชื่อเรื่อง"
                            disabled={isSubmitting}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description">คำอธิบาย</Label>
                        <Textarea
                            id="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="เรื่องนี้เกี่ยวกับอะไร"
                            rows={4}
                            disabled={isSubmitting}
                        />
                        <p className="text-sm text-muted-foreground">
                            A brief summary of your project
                        </p>
                    </div>

                    <div className="flex justify-end gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setOpen(false)}
                            disabled={isSubmitting}
                        >
                            ยกเลิก
                        </Button>
                        <Button type="submit" disabled={isSubmitting}>
                            <Save className="h-4 w-4 mr-2" />
                            {isSubmitting ? "Saving..." : "บันทึก"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
