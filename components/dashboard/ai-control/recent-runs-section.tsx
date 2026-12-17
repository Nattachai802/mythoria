"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import type { AiOverviewData } from "@/server/ai-control";

const STATUS_META: Record<string, { label: string; dot: string; text: string }> = {
    success: {
        label: "สำเร็จ",
        dot: "bg-[oklch(0.72_0.12_160)]",
        text: "text-muted-foreground",
    },
    error: {
        label: "ผิดพลาด",
        dot: "bg-[oklch(0.62_0.19_25)]",
        text: "text-[oklch(0.78_0.12_25)]",
    },
    blocked: {
        label: "ถูกบล็อก",
        dot: "bg-[var(--forge-gold)]",
        text: "text-[var(--forge-gold)]",
    },
    parse_error: {
        label: "อ่านผลไม่ได้",
        dot: "bg-orange-500",
        text: "text-orange-500",
    },
};

const VISIBLE_DEFAULT = 10;

// เดิมกาง 40 แถวเต็มเสมอ + ไม่มีตัวนับ error เลย ต้องไล่อ่านเองว่าอะไรพัง
export function RecentRunsSection({ runs }: { runs: AiOverviewData["recentRuns"] }) {
    const [showAll, setShowAll] = useState(false);
    const errorCount = runs.filter((r) => r.status === "error").length;
    const visible = showAll ? runs : runs.slice(0, VISIBLE_DEFAULT);

    return (
        <section>
            <div className="mb-3 flex items-center gap-2">
                <h2 className="text-sm font-medium">AI runs ล่าสุด</h2>
                {errorCount > 0 && (
                    <Badge variant="destructive" className="text-[10px]">
                        {errorCount} ข้อผิดพลาด
                    </Badge>
                )}
            </div>
            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-36">ฟีเจอร์</TableHead>
                                <TableHead>โมเดล</TableHead>
                                <TableHead className="w-28">สถานะ</TableHead>
                                <TableHead className="w-24 text-right">โทเค็น</TableHead>
                                <TableHead className="w-20 text-right">เวลาตอบ</TableHead>
                                <TableHead className="w-24 text-right">เวลา</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {visible.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                                        ยังไม่มีการเรียก AI — log จะปรากฏที่นี่หลังใช้งานฟีเจอร์ AI ใดๆ
                                    </TableCell>
                                </TableRow>
                            )}
                            {visible.map((r) => (
                                <TableRow key={r.id}>
                                    <TableCell className="text-xs font-medium">{r.feature}</TableCell>
                                    <TableCell className="text-xs font-mono text-muted-foreground truncate max-w-52">
                                        {r.provider}/{r.model}
                                        {r.errorDetail && (
                                            <span className="block text-destructive truncate max-w-52" title={r.errorDetail}>
                                                {r.errorDetail}
                                            </span>
                                        )}
                                        {/* คำตอบดิบตอนอ่านไม่ออก — ชี้เพื่อดูเต็ม ไม่กางในตารางเพราะยาวได้ถึง 4000 ตัวอักษร */}
                                        {r.rawResponse && (
                                            <span
                                                className="block text-orange-600 dark:text-orange-400 truncate max-w-52 cursor-help"
                                                title={r.rawResponse}
                                            >
                                                คำตอบดิบ: {r.rawResponse}
                                            </span>
                                        )}
                                    </TableCell>
                                    <TableCell className="text-xs">
                                        {(() => {
                                            const meta = STATUS_META[r.status] ?? {
                                                label: r.status,
                                                dot: "bg-muted-foreground",
                                                text: "text-muted-foreground",
                                            };
                                            return (
                                                <span className={`inline-flex items-center gap-1.5 ${meta.text}`}>
                                                    <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                                                    {meta.label}
                                                </span>
                                            );
                                        })()}
                                    </TableCell>
                                    <TableCell className="text-right text-xs tabular-nums">
                                        {(r.promptTokens + r.completionTokens).toLocaleString()}
                                    </TableCell>
                                    <TableCell className="text-right text-xs tabular-nums text-muted-foreground">
                                        {r.latencyMs != null ? `${(r.latencyMs / 1000).toFixed(1)}s` : "—"}
                                    </TableCell>
                                    <TableCell className="text-right text-xs text-muted-foreground">
                                        {new Date(r.createdAt).toLocaleTimeString("th-TH", {
                                            hour: "2-digit",
                                            minute: "2-digit",
                                        })}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
            {runs.length > VISIBLE_DEFAULT && (
                <Button
                    variant="ghost"
                    size="sm"
                    className="mt-2 h-7 text-xs text-muted-foreground"
                    onClick={() => setShowAll((v) => !v)}
                >
                    {showAll ? "แสดงน้อยลง" : `แสดงทั้งหมด (${runs.length})`}
                </Button>
            )}
        </section>
    );
}
