"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

/**
 * กันงานหายตอนออกจากหน้าขณะยังไม่บันทึก
 * - ปิดแท็บ/รีเฟรช → เบราว์เซอร์ถามยืนยัน (beforeunload)
 * - ซ่อนแท็บ/สลับแอป → flush ทันที
 * - กดลิงก์ภายในแอป → flush ก่อน แล้วค่อยไป (Next ไม่มี API ดักการเปลี่ยนหน้า จึงดักที่ click ของ <a>)
 * flush ต้องคืน Promise ที่ resolve เมื่อบันทึกเสร็จ
 */
export function useUnsavedGuard(dirty: boolean, flush: () => Promise<unknown>) {
    const router = useRouter();
    const state = useRef({ dirty, flush, router });
    state.current = { dirty, flush, router };

    useEffect(() => {
        const onBeforeUnload = (e: BeforeUnloadEvent) => {
            if (!state.current.dirty) return;
            void state.current.flush();
            e.preventDefault();
            e.returnValue = ""; // Chrome ต้องมีถึงจะถาม
        };
        const onHide = () => { if (document.visibilityState === "hidden" && state.current.dirty) void state.current.flush(); };
        const onClick = (e: MouseEvent) => {
            if (!state.current.dirty || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const a = (e.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
            if (!a || a.target === "_blank" || a.origin !== window.location.origin) return;
            if (a.pathname === window.location.pathname && a.search === window.location.search) return;
            e.preventDefault();
            e.stopPropagation();
            const to = a.pathname + a.search + a.hash;
            const { flush, router } = state.current;
            flush().finally(() => router.push(to));
        };
        window.addEventListener("beforeunload", onBeforeUnload);
        document.addEventListener("visibilitychange", onHide);
        document.addEventListener("click", onClick, true); // capture: ก่อน next/link จะพาไป
        return () => {
            window.removeEventListener("beforeunload", onBeforeUnload);
            document.removeEventListener("visibilitychange", onHide);
            document.removeEventListener("click", onClick, true);
        };
    }, []);
}
