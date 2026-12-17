"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { checkGoogleConnected } from "@/server/drive-sync";
import { Button } from "@/components/ui/button";
import { Cloud, CheckCircle2, RefreshCw } from "lucide-react";
import { toast } from "sonner";

export function GoogleDriveSettingsCard({
  onStatusChange,
}: {
  onStatusChange?: (connected: boolean) => void;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<{ connected: boolean; googleEmail?: string } | null>(null);
  const searchParams = useSearchParams();

  useEffect(() => {
    const driveStatus = searchParams.get("drive_status");
    if (driveStatus === "connected") {
      toast.success("เชื่อมต่อ Google Drive สำเร็จ!");
    } else if (driveStatus === "cancelled") {
      toast.info("ยกเลิกการเชื่อมต่อ Google Drive");
    } else if (driveStatus === "error") {
      toast.error("เกิดข้อผิดพลาดในการเชื่อมต่อ Google Drive");
    }

    checkGoogleConnected()
      .then((result) => {
        setStatus(result);
        onStatusChange?.(result.connected);
      })
      .catch(() => {
        setStatus({ connected: false });
        onStatusChange?.(false);
      });
  }, [searchParams, onStatusChange]);

  const handleConnect = () => {
    setIsLoading(true);
    window.location.href = "/api/google-drive/auth";
  };

  const handleReconnect = () => {
    setIsLoading(true);
    window.location.href = "/api/google-drive/auth";
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
        คุณสามารถเชื่อมต่อ Google Drive ด้วย Google account ใดก็ได้ ไม่จำเป็นต้องเป็น email เดียวกับที่ใช้ login
      </div>

      {status === null ? (
        <Button disabled className="opacity-50 gap-2">
          <RefreshCw className="w-4 h-4 animate-spin" />
          กำลังตรวจสอบสถานะ...
        </Button>
      ) : status.connected ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3">
          <div className="flex items-center gap-2.5 text-sm">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-[oklch(0.72_0.12_160)]" />
            <div>
              <p className="font-medium text-foreground">เชื่อมต่อ Google Drive แล้ว</p>
              {status.googleEmail && (
                <p className="text-xs text-muted-foreground">{status.googleEmail}</p>
              )}
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleReconnect}
            disabled={isLoading}
            className="gap-2"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            เปลี่ยน Google Account
          </Button>
        </div>
      ) : (
        <Button
          onClick={handleConnect}
          disabled={isLoading}
          className="bg-[var(--forge-gold)] text-[oklch(0.14_0.02_250)] hover:bg-[oklch(0.79_0.17_85)] gap-2"
        >
          <Cloud className="w-4 h-4" />
          {isLoading ? "กำลังเปิดหน้าต่าง..." : "เชื่อมต่อ Google Drive"}
        </Button>
      )}
    </div>
  );
}
