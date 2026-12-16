// รันบน Edge runtime (middleware ถ้ามีในอนาคต)
import * as Sentry from "@sentry/nextjs";

Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    enabled: process.env.NODE_ENV === "production",
    tracesSampleRate: 0.1,
    // ดู sentry.server.config.ts — ตัด header Authorization (API key ของ MCP) ออกเสมอ
    beforeSend: scrubAuth,
    beforeSendTransaction: scrubAuth,
});

function scrubAuth<T extends { request?: { headers?: Record<string, unknown> } }>(event: T): T {
    const h = event.request?.headers;
    if (h) for (const k of Object.keys(h)) if (k.toLowerCase() === "authorization") delete h[k];
    return event;
}
