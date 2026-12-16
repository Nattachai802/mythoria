// รันบนเซิร์ฟเวอร์ (Node runtime) — จับ error จาก server actions, API routes, RSC
import * as Sentry from "@sentry/nextjs";

Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    enabled: process.env.NODE_ENV === "production",
    tracesSampleRate: 0.1,
    // MCP รับ API key ทาง header Authorization — ห้ามให้ติดไปกับ error/trace ไม่พึ่งค่าเริ่มต้นของ Sentry
    beforeSend: scrubAuth,
    beforeSendTransaction: scrubAuth,
});

function scrubAuth<T extends { request?: { headers?: Record<string, unknown> } }>(event: T): T {
    const h = event.request?.headers;
    if (h) for (const k of Object.keys(h)) if (k.toLowerCase() === "authorization") delete h[k];
    return event;
}
