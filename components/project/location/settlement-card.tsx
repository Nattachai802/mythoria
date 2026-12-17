"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Star } from "lucide-react";
import { updateSettlement } from "@/server/locations";

const SIZES: [string, string][] = [["village", "หมู่บ้าน"], ["town", "เมืองเล็ก"], ["city", "เมือง"], ["metropolis", "มหานคร"]];
const SELECT = "h-8 rounded-md border bg-background px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

// ขนาดชุมชนและเมืองหลวง — ขึ้นบนการ์ดหมุดและป้ายชื่อ (★) ของแผนที่ บันทึกทันทีที่เลือก
export function SettlementCard({ locationId, size, factions, capitalOf }: {
    locationId: string;
    size: string | null;
    factions: { id: string; name: string }[];
    capitalOf: string[];
}) {
    const [sz, setSz] = useState(size ?? "");
    const [caps, setCaps] = useState(capitalOf);

    async function save(nextSize: string, nextCaps: string[]) {
        const prev = { sz, caps };
        setSz(nextSize); setCaps(nextCaps);
        const r = await updateSettlement(locationId, { size: nextSize || null, capitalOf: nextCaps });
        if (!r.success) { setSz(prev.sz); setCaps(prev.caps); toast.error(r.error || "บันทึกไม่สำเร็จ"); }
    }

    return (
        <div className="mb-4 flex flex-wrap items-center gap-3 rounded-lg border bg-card px-4 py-3 text-sm">
            <label className="flex items-center gap-2">
                <span className="text-muted-foreground">ขนาด</span>
                <select value={sz} onChange={e => save(e.target.value, caps)} aria-label="ขนาดชุมชน" className={SELECT}>
                    <option value="">ไม่ระบุ</option>
                    {SIZES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
                </select>
            </label>
            <div className="flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1 text-muted-foreground"><Star className="h-4 w-4" aria-hidden /> เมืองหลวงของ</span>
                {factions.length === 0 && <span className="text-xs text-muted-foreground">ยังไม่มีฝ่ายในเรื่อง</span>}
                {factions.map(f => (
                    <label key={f.id} className="flex items-center gap-1.5">
                        <input type="checkbox" checked={caps.includes(f.id)} onChange={e => save(sz, e.target.checked ? [...caps, f.id] : caps.filter(x => x !== f.id))} />
                        {f.name}
                    </label>
                ))}
            </div>
        </div>
    );
}
