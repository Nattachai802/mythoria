"use client";

import { AlertCircle, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type SaveStatus = "idle" | "dirty" | "saving" | "saved" | "error";

/** ตัวบอกสถานะบันทึกแบบเดียวทั้งแอป · error มีปุ่มลองใหม่ */
export function SaveState({ status, onRetry, className }: { status: SaveStatus; onRetry?: () => void; className?: string }) {
    if (status === "idle") return null;
    return (
        <span role="status" aria-live="polite" className={cn("inline-flex items-center gap-1.5 text-label text-muted-foreground", status === "error" && "text-destructive", className)}>
            {status === "saving" && <><Loader2 className="size-3 animate-spin motion-reduce:animate-none" aria-hidden />กำลังบันทึก</>}
            {status === "dirty" && <><span className="size-1.5 rounded-full bg-muted-foreground" aria-hidden />ยังไม่บันทึก</>}
            {status === "saved" && <><Check className="size-3 text-success" aria-hidden />บันทึกแล้ว</>}
            {status === "error" && (
                <>
                    <AlertCircle className="size-3" aria-hidden />บันทึกไม่สำเร็จ
                    {onRetry && <button type="button" onClick={onRetry} className="underline underline-offset-2 hover:text-foreground">ลองใหม่</button>}
                </>
            )}
        </span>
    );
}
