"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Collapsible,
    CollapsibleChevron,
    CollapsiblePanel,
    CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { PROVIDER_STYLE } from "./feature-card";
import { usePersistedOpen } from "@/lib/use-persisted-open";
import type { AiFeatureView } from "@/server/ai-control";

export function ModelMapSection({ features }: { features: AiFeatureView[] }) {
    const [open, setOpen] = usePersistedOpen("ai:model-map", false);
    const providerCount = new Set(features.flatMap((f) => f.steps.map((s) => s.provider))).size;

    return (
        <Collapsible open={open} onOpenChange={setOpen}>
            <section>
                <CollapsibleTrigger asChild>
                    <button
                        type="button"
                        data-state={open ? "open" : "closed"}
                        className="flex w-full items-center gap-2.5 h-11 px-4 rounded-xl border border-border bg-card/60 hover:bg-card text-left transition-colors"
                    >
                        <CollapsibleChevron open={open} />
                        <h2 className="text-sm font-medium text-foreground">
                            แผนผังโมเดล — ฟังก์ชันไหนใช้ AI ตัวไหน
                        </h2>
                        <span className="ml-auto text-xs text-muted-foreground tabular-nums">
                            {features.length} ฟีเจอร์ · {providerCount} providers
                        </span>
                    </button>
                </CollapsibleTrigger>

                <CollapsiblePanel className="mt-3">
                    <Card>
                        <CardContent className="p-0">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-56">ฟังก์ชัน</TableHead>
                                        <TableHead className="w-28">ลำดับ</TableHead>
                                        <TableHead className="w-24">Provider</TableHead>
                                        <TableHead>Model</TableHead>
                                        <TableHead className="w-20 text-right">Temp</TableHead>
                                        <TableHead className="w-24 text-right">Max Tokens</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {features.flatMap((f) =>
                                        f.steps.map((s, i) => (
                                            <TableRow key={`${f.key}:${i}`} className={i > 0 ? "border-t-dashed" : ""}>
                                                <TableCell className="text-xs font-medium">
                                                    {i === 0 ? f.label : <span className="sr-only">{f.label}</span>}
                                                </TableCell>
                                                <TableCell className="text-xs text-muted-foreground">{s.order}</TableCell>
                                                <TableCell>
                                                    <Badge
                                                        variant="secondary"
                                                        className={`text-[11px] font-mono ${PROVIDER_STYLE[s.provider] ?? ""}`}
                                                    >
                                                        {s.provider}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-xs font-mono">{s.model}</TableCell>
                                                <TableCell className="text-right text-xs tabular-nums text-muted-foreground">
                                                    {s.temperature ?? "—"}
                                                </TableCell>
                                                <TableCell className="text-right text-xs tabular-nums text-muted-foreground">
                                                    {s.maxTokens?.toLocaleString() ?? "—"}
                                                </TableCell>
                                            </TableRow>
                                        )),
                                    )}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                    <p className="text-xs text-muted-foreground mt-2">
                        &quot;สำรอง&quot; = fallback เมื่อตัวหลักล้ม (เดินอัตโนมัติที่ gateway) ·
                        &quot;ภายใน Python&quot; = pythonservice เรียกเองข้างใน (gate ผ่าน gateway, execution ฝั่ง Python)
                    </p>
                </CollapsiblePanel>
            </section>
        </Collapsible>
    );
}
