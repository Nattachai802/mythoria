"use client";

import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { Ban, Check, ChevronDown, Copy, Loader2, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
    createMcpKey, getExternalAiOverview, revokeMcpKey,
    type ExternalKey, type ExternalLogRow, type ExternalNovel,
} from "@/server/api-keys";
import { MODE_LABEL } from "@/lib/external-ai-labels";

interface Props {
    initialNovels: ExternalNovel[];
    initialKeys: ExternalKey[];
    initialLog: ExternalLogRow[];
}

const STATUS_LABEL = { active: "ใช้ได้", revoked: "ถอนแล้ว", expired: "หมดอายุ" } as const;

// suppressHydrationWarning: เวลาจาก server กับ browser อาจต่าง timezone
function When({ iso }: { iso: string | null }) {
    if (!iso) return <span>-</span>;
    return <span suppressHydrationWarning>{new Date(iso).toLocaleString("th-TH", { dateStyle: "short", timeStyle: "short" })}</span>;
}

export function ExternalAiCard({ initialNovels, initialKeys, initialLog }: Props) {
    const [novels, setNovels] = useState(initialNovels);
    const [keys, setKeys] = useState(initialKeys);
    const [log, setLog] = useState(initialLog);
    const [pending, startTransition] = useTransition();

    // dialog สร้าง key
    const [open, setOpen] = useState(false);
    const [name, setName] = useState("Claude");
    const [picked, setPicked] = useState<string[]>([]);
    const [days, setDays] = useState("90");
    const [revealed, setRevealed] = useState<string | null>(null); // key ตัวจริง อยู่ใน state หน้าจอเท่านั้น หายเมื่อปิด dialog
    const [copied, setCopied] = useState<string | null>(null);
    const [armedRevokeId, setArmedRevokeId] = useState<string | null>(null);

    useEffect(() => {
        if (!armedRevokeId) return;
        const t = setTimeout(() => setArmedRevokeId(null), 3000);
        return () => clearTimeout(t);
    }, [armedRevokeId]);

    const reload = async () => {
        const res = await getExternalAiOverview();
        if (res.success) { setNovels(res.novels); setKeys(res.keys); setLog(res.log); }
    };

    const openCreate = () => {
        setName("Claude");
        setPicked(novels.filter((n) => n.enabled).map((n) => n.id));
        setDays("90");
        setRevealed(null);
        setOpen(true);
    };

    const create = () => {
        startTransition(async () => {
            const res = await createMcpKey({ name, novelIds: picked, days: Number(days) });
            if (!res.success) { toast.error(res.error); return; }
            setRevealed(res.key);
            await reload();
        });
    };

    const revoke = (id: string) => {
        startTransition(async () => {
            const res = await revokeMcpKey(id);
            if (res.success) { toast.success("ถอน key แล้ว — ใช้ไม่ได้ทันที"); await reload(); }
            else toast.error(res.error);
        });
    };

    const copy = async (what: string, text: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(what);
            setTimeout(() => setCopied((c) => (c === what ? null : c)), 2000);
        } catch {
            toast.error("คัดลอกไม่สำเร็จ — เลือกข้อความแล้วคัดลอกเอง");
        }
    };

    const endpoint = typeof window === "undefined" ? "" : `${window.location.origin}/api/mcp`;
    const command = revealed ? `claude mcp add --transport http --scope user mythoria ${endpoint} --header "Authorization: Bearer ${revealed}"` : "";
    const activeKeys = keys.filter((k) => k.status === "active").length;
    const titleOf = (id: string) => novels.find((n) => n.id === id)?.title ?? "(เรื่องที่ถูกลบ)";

    return (
        <div className="space-y-6">
            <div className="space-y-6">
                {/* นิยายที่เปิดอยู่ */}
                <section className="space-y-2">
                    <h3 className="text-sm font-medium">นิยายที่เปิดให้ AI อ่าน</h3>
                    {novels.length === 0 ? (
                        <p className="text-sm text-muted-foreground">ยังไม่มีนิยาย — สร้างนิยายก่อน แล้วค่อยเปิดสวิตช์ในตั้งค่าของเรื่องนั้น</p>
                    ) : (
                        <ul className="divide-y rounded-xl border border-border bg-card">
                            {novels.map((n) => (
                                <li key={n.id} className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
                                    <span className="truncate">{n.title}</span>
                                    <div className="flex shrink-0 items-center gap-3">
                                        {n.enabled ? <Badge variant="secondary">เปิด · {MODE_LABEL[n.mode]}</Badge> : <span className="text-xs text-muted-foreground">ปิด</span>}
                                        <Link href={`/dashboard/project/${n.id}/settings`} className="text-xs text-muted-foreground hover:text-foreground">ตั้งค่า</Link>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                {/* key */}
                <section className="space-y-2">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium">Key ของคุณ</h3>
                        <Button size="sm" onClick={openCreate} disabled={!novels.length}><Plus className="mr-1 h-4 w-4" />สร้าง key</Button>
                    </div>
                    {keys.length === 0 ? (
                        <p className="text-sm text-muted-foreground">ยังไม่มี key — key คือกุญแจที่ AI ใช้ต่อเข้ามา สร้างแล้วจะเห็นตัวจริงแค่ครั้งเดียว</p>
                    ) : (
                        <ul className="divide-y rounded-xl border border-border bg-card">
                            {keys.map((k) => {
                                const isArmed = armedRevokeId === k.id;
                                return (
                                    <li key={k.id} className="flex items-start justify-between gap-3 px-4 py-2.5 text-sm">
                                        <div className="min-w-0 space-y-0.5">
                                            <div className="flex items-center gap-2">
                                                <span className="truncate font-medium">{k.name}</span>
                                                <Badge variant={k.status === "active" ? "secondary" : "outline"}>{STATUS_LABEL[k.status]}</Badge>
                                            </div>
                                            <p className="truncate text-xs text-muted-foreground">
                                                {k.novelIds.map(titleOf).join(", ")}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                สร้าง <When iso={k.createdAt} /> · ใช้ล่าสุด <When iso={k.lastUsedAt} /> · หมดอายุ {k.expiresAt ? <When iso={k.expiresAt} /> : "ไม่หมดอายุ"}
                                            </p>
                                        </div>
                                        {k.status === "active" && (
                                            <Button
                                                size="sm"
                                                variant={isArmed ? "destructive" : "outline"}
                                                disabled={pending}
                                                onClick={() => {
                                                    if (isArmed) {
                                                        setArmedRevokeId(null);
                                                        revoke(k.id);
                                                    } else {
                                                        setArmedRevokeId(k.id);
                                                    }
                                                }}
                                                className="shrink-0"
                                            >
                                                <Ban className="mr-1 h-3.5 w-3.5" />
                                                {isArmed ? "กดอีกครั้งเพื่อยืนยัน" : "ถอน"}
                                            </Button>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                    {activeKeys > 0 && <p className="text-xs text-muted-foreground">ถอน key แล้วใช้ไม่ได้ทันที · ทำ key หายกู้คืนไม่ได้ ต้องถอนแล้วสร้างใหม่</p>}
                </section>

                {/* ประวัติ */}
                <Collapsible>
                    <CollapsibleTrigger className="flex items-center gap-1 text-sm font-medium">
                        ประวัติการเข้าถึงล่าสุด <ChevronDown className="h-4 w-4" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="pt-2">
                        {log.length === 0 ? (
                            <p className="text-sm text-muted-foreground">ยังไม่มีการเข้าถึง</p>
                        ) : (
                            <ul className="divide-y rounded-xl border border-border bg-card text-xs">
                                {log.map((l) => (
                                    <li key={l.id} className="flex flex-wrap items-center gap-x-3 gap-y-0.5 px-3 py-1.5">
                                        <span className="text-muted-foreground"><When iso={l.at} /></span>
                                        <span>{l.keyName ?? "key ที่ถูกลบ"}</span>
                                        <span className="font-mono">{l.tool}</span>
                                        <span className="truncate text-muted-foreground">{l.novelTitle ?? ""}</span>
                                        {!l.ok && <Badge variant="outline" className="text-destructive">ถูกบล็อก: {l.blockReason}</Badge>}
                                    </li>
                                ))}
                            </ul>
                        )}
                        <p className="pt-2 text-xs text-muted-foreground">บันทึกแค่ว่า AI เรียกอะไรเมื่อไหร่ ไม่เก็บเนื้อหาที่ส่งออกไป</p>
                    </CollapsibleContent>
                </Collapsible>
            </div>

            {/* dialog สร้าง key: ฟอร์ม → แสดง key ครั้งเดียว */}
            <Dialog open={open} onOpenChange={(o) => { if (!o && revealed) return; setOpen(o); }}>
                <DialogContent className="max-w-xl" onInteractOutside={(e) => { if (revealed) e.preventDefault(); }}>
                    {!revealed ? (
                        <>
                            <DialogHeader>
                                <DialogTitle>สร้าง key ใหม่</DialogTitle>
                                <DialogDescription>เลือกว่า key นี้เข้าถึงนิยายเรื่องไหนได้ — เรื่องที่สวิตช์ยังปิดอยู่จะอ่านไม่ได้จนกว่าจะเปิดสวิตช์</DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                                <div className="space-y-1.5">
                                    <Label htmlFor="mcp-key-name">ชื่อ key (ไว้จำว่าใช้กับอะไร)</Label>
                                    <Input id="mcp-key-name" value={name} maxLength={60} onChange={(e) => setName(e.target.value)} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>นิยายที่ key นี้เข้าถึงได้</Label>
                                    <div className="max-h-48 space-y-2 overflow-y-auto rounded-md border p-3">
                                        {novels.map((n) => (
                                            <label key={n.id} className="flex items-start gap-2 text-sm">
                                                <Checkbox
                                                    checked={picked.includes(n.id)}
                                                    onCheckedChange={(c) => setPicked((p) => (c ? [...p, n.id] : p.filter((x) => x !== n.id)))}
                                                    className="mt-0.5"
                                                />
                                                <span>
                                                    {n.title}
                                                    {!n.enabled && <span className="block text-xs text-muted-foreground">สวิตช์ยังปิด — เปิดที่ตั้งค่าของเรื่องนี้ก่อน AI ถึงจะอ่านได้</span>}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <Label>อายุ key</Label>
                                    <Select value={days} onValueChange={setDays}>
                                        <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="30">30 วัน</SelectItem>
                                            <SelectItem value="90">90 วัน</SelectItem>
                                            <SelectItem value="0">ไม่หมดอายุ</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <DialogFooter>
                                <Button variant="outline" onClick={() => setOpen(false)} disabled={pending}>ยกเลิก</Button>
                                <Button onClick={create} disabled={pending || !name.trim() || picked.length === 0}>
                                    {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : "สร้าง key"}
                                </Button>
                            </DialogFooter>
                        </>
                    ) : (
                        <>
                            <DialogHeader>
                                <DialogTitle>key ของคุณ — เห็นครั้งเดียวเท่านั้น</DialogTitle>
                                <DialogDescription>
                                    คัดลอกเก็บไว้ที่ password manager ทันที อย่า commit ลง git หรือส่งให้ใคร ปิดหน้านี้แล้วดูซ้ำไม่ได้ (ถ้าหายต้องถอนแล้วสร้างใหม่)
                                </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                                <div className="space-y-1.5">
                                    <Label>key</Label>
                                    <div className="flex gap-2">
                                        <code className="flex-1 break-all rounded-md border bg-muted px-3 py-2 text-xs">{revealed}</code>
                                        <Button size="icon" variant="outline" onClick={() => copy("key", revealed)} aria-label="คัดลอก key">
                                            {copied === "key" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                                        </Button>
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <Label>ต่อกับ Claude Code (รันในเทอร์มินัล)</Label>
                                    <div className="flex gap-2">
                                        <code className="flex-1 break-all rounded-md border bg-muted px-3 py-2 text-xs">{command}</code>
                                        <Button size="icon" variant="outline" onClick={() => copy("cmd", command)} aria-label="คัดลอกคำสั่ง">
                                            {copied === "cmd" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                                        </Button>
                                    </div>
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    ใช้กับ claude.ai: Settings → Connectors → Add custom connector ใส่ URL <code>{endpoint}</code> และเพิ่ม header <code>Authorization: Bearer &lt;key&gt;</code>
                                </p>
                            </div>
                            <DialogFooter>
                                <Button onClick={() => { setRevealed(null); setOpen(false); }}>ฉันเก็บ key ไว้แล้ว</Button>
                            </DialogFooter>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
