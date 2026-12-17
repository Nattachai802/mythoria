"use client";

import { useState, useTransition } from "react";
import { Link2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
    AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
    AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { setNovelExternalAccess, type ExternalMode } from "@/server/api-keys";
import { CONSENT_TEXT, MODE_HINT, MODE_LABEL } from "@/lib/external-ai-labels";

interface Props {
    novelId: string;
    initialEnabled: boolean;
    initialMode: ExternalMode;
    initialChapterId: string | null;
    chapters: { id: string; title: string; order: number }[];
}

/** เลือก "AI ดูถึงตอนไหน" — ใช้ทั้งใน dialog ตอนเปิดสวิตช์ และในการ์ดหลังเปิดแล้ว */
function WindowPicker({ mode, chapterId, chapters, onMode, onChapter, disabled }: {
    mode: ExternalMode; chapterId: string | null; chapters: Props["chapters"];
    onMode: (m: ExternalMode) => void; onChapter: (id: string) => void; disabled?: boolean;
}) {
    const chapterMissing = mode === "chapter" && (!chapterId || !chapters.some((c) => c.id === chapterId));
    return (
        <div className="space-y-3">
            <RadioGroup value={mode} onValueChange={(v) => onMode(v as ExternalMode)} disabled={disabled} className="gap-3">
                {(["all", "written", "chapter"] as const).map((m) => (
                    <div key={m} className="flex items-start gap-3">
                        <RadioGroupItem value={m} id={`ext-mode-${m}`} className="mt-1" />
                        <div className="space-y-0.5">
                            <Label htmlFor={`ext-mode-${m}`} className="font-medium">{MODE_LABEL[m]}</Label>
                            <p className="text-xs text-muted-foreground">{MODE_HINT[m]}</p>
                        </div>
                    </div>
                ))}
            </RadioGroup>
            {mode === "chapter" && (
                <div className="space-y-2 pl-7">
                    <Select value={chapterMissing ? "" : chapterId ?? ""} onValueChange={onChapter} disabled={disabled || !chapters.length}>
                        <SelectTrigger className="max-w-sm"><SelectValue placeholder={chapters.length ? "เลือกบทที่ AI เห็นถึง" : "ยังไม่มีบท"} /></SelectTrigger>
                        <SelectContent>
                            {chapters.map((c) => <SelectItem key={c.id} value={c.id}>{c.title || "(ไม่มีชื่อ)"}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    {chapterMissing && (
                        <p className="text-xs text-destructive">ยังไม่ได้เลือกบท หรือบทที่ตั้งไว้ถูกลบ — AI จะไม่เห็นอะไรเลยจนกว่าจะเลือกบทใหม่</p>
                    )}
                </div>
            )}
        </div>
    );
}

export function ExternalReadCard({ novelId, initialEnabled, initialMode, initialChapterId, chapters }: Props) {
    const [enabled, setEnabled] = useState(initialEnabled);
    const [mode, setMode] = useState<ExternalMode>(initialMode);
    const [chapterId, setChapterId] = useState<string | null>(initialChapterId);
    const [confirming, setConfirming] = useState(false);
    const [pending, startTransition] = useTransition();

    const save = (patch: { enabled?: boolean; mode?: ExternalMode; chapterId?: string | null }, onOk?: () => void) => {
        startTransition(async () => {
            const res = await setNovelExternalAccess({ novelId, ...patch });
            if (res.success) onOk?.();
            else toast.error(res.error);
        });
    };

    // เปิด = ต้องผ่าน dialog ยืนยัน (ตั้งใจให้ไม่กดพลาด) · ปิด = กดครั้งเดียวมีผลทันที ไม่มี popup
    const onToggle = (next: boolean) => {
        if (next) setConfirming(true);
        else save({ enabled: false }, () => { setEnabled(false); toast.success("ปิดแล้ว — AI ภายนอกอ่านนิยายเรื่องนี้ไม่ได้ทันที"); });
    };

    const confirmEnable = () => {
        if (mode === "chapter" && !chapterId) { toast.error("เลือกบทที่ต้องการให้ AI เห็นถึงก่อน"); return; }
        save({ enabled: true, mode, chapterId: mode === "chapter" ? chapterId : null }, () => {
            setEnabled(true);
            setConfirming(false);
            toast.success("เปิดให้ AI ภายนอกอ่านข้อมูลพล็อตแล้ว — ต้องมี key ที่ครอบคลุมเรื่องนี้ (สร้างได้ที่ตั้งค่าบัญชี)");
        });
    };

    const changeMode = (m: ExternalMode) => {
        setMode(m);
        if (m !== "chapter") save({ mode: m }, () => toast.success(`ขอบเขต: ${MODE_LABEL[m]}`));
        else if (chapterId && chapters.some((c) => c.id === chapterId)) save({ mode: m, chapterId }, () => toast.success(`ขอบเขต: ${MODE_LABEL[m]}`));
        // m = chapter แต่ยังไม่เคยเลือกบท: รอให้เลือกบทก่อนค่อยบันทึก
    };
    const changeChapter = (id: string) => {
        setChapterId(id);
        save({ mode: "chapter", chapterId: id }, () => toast.success("เปลี่ยนบทที่ AI เห็นถึงแล้ว"));
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between gap-3">
                    <CardTitle className="flex items-center gap-2 text-lg"><Link2 className="h-5 w-5" />AI ภายนอกอ่านข้อมูลพล็อต</CardTitle>
                    {enabled && <Badge variant="secondary" className="gap-1"><Link2 className="h-3 w-3" />AI ภายนอกอ่านได้ · {MODE_LABEL[mode]}</Badge>}
                </div>
                <CardDescription>
                    ให้ AI ภายนอก (เช่น Claude) ปรึกษาเรื่องพล็อตของเรื่องนี้ผ่าน key ที่คุณสร้าง — อ่านอย่างเดียว ไม่เห็นเนื้อบท ปิดไว้เป็นค่าเริ่มต้น
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                    <div className="space-y-0.5">
                        <Label htmlFor="ext-switch" className="font-medium">อนุญาตให้ AI ภายนอกอ่านนิยายเรื่องนี้</Label>
                        <p className="text-xs text-muted-foreground">ปิดสวิตช์แล้วมีผลทันที key ใดก็อ่านไม่ได้</p>
                    </div>
                    <div className="flex items-center gap-2">
                        {pending && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                        <Switch id="ext-switch" checked={enabled} onCheckedChange={onToggle} disabled={pending} />
                    </div>
                </div>

                {enabled && (
                    <div className="space-y-3 border-t pt-4">
                        <div className="space-y-0.5">
                            <p className="text-sm font-medium">AI ดูเรื่องถึงตอนไหน</p>
                            <p className="text-xs text-muted-foreground">
                                เมื่อจำกัดขอบเขต AI จะไม่เห็นฉาก ปม และอาร์คที่เลยบทนั้น และไม่เห็นคำอธิบายปม (กันเฉลยที่อาจเขียนไว้ในนั้น)
                            </p>
                        </div>
                        <WindowPicker mode={mode} chapterId={chapterId} chapters={chapters} onMode={changeMode} onChapter={changeChapter} disabled={pending} />
                    </div>
                )}
            </CardContent>

            <AlertDialog open={confirming} onOpenChange={(o) => { if (!pending) setConfirming(o); }}>
                <AlertDialogContent className="max-w-lg">
                    <AlertDialogHeader>
                        <AlertDialogTitle>เปิดให้ AI ภายนอกอ่านนิยายเรื่องนี้?</AlertDialogTitle>
                        <AlertDialogDescription asChild>
                            <div className="space-y-2 text-sm">
                                {CONSENT_TEXT.map((t) => <p key={t}>{t}</p>)}
                            </div>
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <div className="space-y-2">
                        <p className="text-sm font-medium">ให้ AI ดูเรื่องถึงตอนไหน</p>
                        <WindowPicker mode={mode} chapterId={chapterId} chapters={chapters} onMode={setMode} onChapter={setChapterId} disabled={pending} />
                    </div>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={pending}>ยกเลิก</AlertDialogCancel>
                        <AlertDialogAction
                            disabled={pending}
                            onClick={(e) => { e.preventDefault(); confirmEnable(); }}
                        >
                            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : "ฉันเข้าใจและยอมให้เปิด"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </Card>
    );
}
