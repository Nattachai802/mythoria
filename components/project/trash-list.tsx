"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { BookText, FileText, Notebook, RotateCcw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { restoreFromTrash, purgeFromTrash } from "@/server/trash";
import { deleteNovel } from "@/server/novel";
import { deleteChapter } from "@/server/chapter";
import { deleteNote } from "@/server/note";
import { TRASH_RETENTION_DAYS, type TrashEntry } from "@/lib/trash";
import { cn } from "@/lib/utils";

const KIND_LABEL: Record<TrashEntry["kind"], string> = {
    novel: "นิยาย",
    chapter: "บท",
    note: "โน้ต",
};

const KIND_ICON = {
    novel: BookText,
    chapter: FileText,
    note: Notebook,
};

export function TrashList({ items }: { items: TrashEntry[] }) {
    const router = useRouter();
    const [pending, startTransition] = useTransition();
    const [confirming, setConfirming] = useState<TrashEntry | null>(null);
    const [armedKey, setArmedKey] = useState<string | null>(null);
    const [removedKeys, setRemovedKeys] = useState<Set<string>>(() => new Set());

    useEffect(() => {
        if (!armedKey) return;
        const timer = setTimeout(() => setArmedKey(null), 3000);
        return () => clearTimeout(timer);
    }, [armedKey]);

    const run = (
        fn: () => Promise<{ success: boolean; message?: string }>,
        onSuccess?: () => void
    ) => {
        startTransition(async () => {
            const res = await fn();
            if (res.success) {
                onSuccess?.();
                toast.success(res.message);
                router.refresh();
            } else {
                toast.error(res.message ?? "ทำรายการไม่สำเร็จ");
            }
        });
    };

    // กู้คืนแล้วมีปุ่ม "เลิกทำ" = ย้ายกลับลงถัง (นับ 7 วันใหม่)
    const backToTrash = (kind: TrashEntry["kind"], id: string): Promise<{ success: boolean }> =>
        kind === "novel" ? deleteNovel(id) : kind === "chapter" ? deleteChapter(id) : deleteNote(id);
    const restore = (item: TrashEntry, key: string) => {
        startTransition(async () => {
            const res = await restoreFromTrash(item.kind, item.id);
            if (!res.success) { toast.error(res.message ?? "กู้คืนไม่สำเร็จ"); return; }
            setRemovedKeys((prev) => new Set(prev).add(key));
            toast.success(`กู้คืน "${item.title}" แล้ว`, {
                action: {
                    label: "เลิกทำ",
                    onClick: async () => {
                        const r = await backToTrash(item.kind, item.id);
                        if (r.success) {
                            setRemovedKeys((prev) => { const n = new Set(prev); n.delete(key); return n; });
                            toast.success("ย้ายกลับไปถังขยะแล้ว");
                            router.refresh();
                        } else toast.error("ย้ายกลับไม่สำเร็จ");
                    },
                },
            });
            router.refresh();
        });
    };

    const sortedItems = [...items]
        .filter((item) => !removedKeys.has(`${item.kind}-${item.id}`))
        .sort((a, b) => a.daysLeft - b.daysLeft);

    if (sortedItems.length === 0) {
        return (
            <p className="text-sm text-muted-foreground border border-dashed border-border rounded-xl p-10 text-center bg-card/40">
                ถังขยะว่าง
            </p>
        );
    }

    return (
        <>
            <ul className="divide-y divide-border rounded-xl border border-border bg-card overflow-hidden">
                {sortedItems.map((item) => {
                    const key = `${item.kind}-${item.id}`;
                    const Icon = KIND_ICON[item.kind];
                    const soon = item.daysLeft <= 1;
                    const pct = Math.min(
                        100,
                        Math.max(8, Math.round((item.daysLeft / TRASH_RETENTION_DAYS) * 100))
                    );
                    const deletedLabel = new Date(item.deletedAt).toLocaleDateString("th-TH", {
                        day: "numeric",
                        month: "short",
                    });
                    const isArmed = armedKey === key;

                    return (
                        <li
                            key={key}
                            className="flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4 px-4 py-3"
                        >
                            <Icon className="w-4 h-4 shrink-0 text-muted-foreground" />
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium text-foreground">
                                    {item.title}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {KIND_LABEL[item.kind]} · ลบเมื่อ {deletedLabel}
                                </p>
                            </div>

                            <div className="w-28 flex flex-col gap-1.5 shrink-0">
                                <span
                                    className={cn(
                                        "font-mono text-[11px] tabular-nums",
                                        soon ? "text-warning" : "text-muted-foreground"
                                    )}
                                >
                                    เหลือ {item.daysLeft} วัน
                                </span>
                                <span className="h-1 rounded-full bg-foreground/[0.08] overflow-hidden">
                                    <span
                                        className="block h-full rounded-full animate-fillx"
                                        style={{
                                            width: `${pct}%`,
                                            background: soon
                                                ? "var(--warning)"
                                                : "oklch(0.60 0.02 250)",
                                        }}
                                    />
                                </span>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                                <Button
                                    size="sm"
                                    variant="ghost"
                                    disabled={pending}
                                    onClick={() => restore(item, key)}
                                >
                                    <RotateCcw className="w-3.5 h-3.5 mr-1" />
                                    กู้คืน
                                </Button>

                                {item.kind === "novel" ? (
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        disabled={pending}
                                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                                        onClick={() => setConfirming(item)}
                                    >
                                        <Trash2 className="w-3.5 h-3.5 mr-1" />
                                        ลบถาวร
                                    </Button>
                                ) : (
                                    <Button
                                        size="sm"
                                        variant={isArmed ? "destructive" : "ghost"}
                                        disabled={pending}
                                        className={
                                            isArmed
                                                ? ""
                                                : "text-destructive hover:text-destructive hover:bg-destructive/10"
                                        }
                                        onClick={() => {
                                            if (isArmed) {
                                                setArmedKey(null);
                                                run(
                                                    () => purgeFromTrash(item.kind, item.id),
                                                    () =>
                                                        setRemovedKeys((prev) =>
                                                            new Set(prev).add(key)
                                                        )
                                                );
                                            } else {
                                                setArmedKey(key);
                                            }
                                        }}
                                    >
                                        <Trash2 className="w-3.5 h-3.5 mr-1" />
                                        {isArmed ? "กดอีกครั้งเพื่อยืนยัน" : "ลบถาวร"}
                                    </Button>
                                )}
                            </div>
                        </li>
                    );
                })}
            </ul>

            <AlertDialog open={!!confirming} onOpenChange={(open) => !open && setConfirming(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>ลบถาวร?</AlertDialogTitle>
                        <AlertDialogDescription>
                            &ldquo;{confirming?.title}&rdquo; จะหายไปเลย กู้คืนไม่ได้อีก
                            {confirming?.kind === "novel" &&
                                " — บทและโน้ตทั้งหมดในนิยายเรื่องนี้จะหายไปด้วย"}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>ยกเลิก</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => {
                                if (confirming) {
                                    const target = confirming;
                                    run(
                                        () => purgeFromTrash(target.kind, target.id),
                                        () =>
                                            setRemovedKeys((prev) =>
                                                new Set(prev).add(`${target.kind}-${target.id}`)
                                            )
                                    );
                                }
                                setConfirming(null);
                            }}
                        >
                            ลบถาวร
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}
