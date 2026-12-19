"use client";

import { useEffect, useId, useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SaveState, type SaveStatus } from "@/components/ui/save-state";

export type ChapterOpt = { id: string; title: string; orderIndex: number | null };

const selectCls = "h-8 w-full rounded-md border border-input bg-background px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** เลือกบท — ค่าว่าง = "ยังไม่เปิดเผย" */
export function ChapterSelect({ label, chapters, value, onChange, emptyLabel = "ยังไม่เปิดเผย" }: {
    label: string; chapters: ChapterOpt[]; value: string | null; onChange: (v: string | null) => void; emptyLabel?: string;
}) {
    const id = useId();
    return (
        <div className="space-y-1">
            <label htmlFor={id} className="text-xs text-muted-foreground">{label}</label>
            <select id={id} className={selectCls} value={value ?? ""} onChange={(e) => onChange(e.target.value || null)}>
                <option value="">{emptyLabel}</option>
                {chapters.map((c, i) => <option key={c.id} value={c.id}>{`บทที่ ${i + 1} · ${c.title}`}</option>)}
            </select>
        </div>
    );
}

/** ช่องข้อความที่บันทึกตอนออกจากช่อง · บอกสถานะ กำลังบันทึก/บันทึกแล้ว/ไม่สำเร็จ ข้างชื่อช่อง (เดิมบันทึกเงียบ) */
export function SaveText({ label, value, onSave, multiline, placeholder, rows = 3 }: {
    label: string; value: string | null | undefined; onSave: (v: string) => unknown; multiline?: boolean; placeholder?: string; rows?: number;
}) {
    const id = useId();
    const [v, setV] = useState(value ?? "");
    const [status, setStatus] = useState<SaveStatus>("idle");
    useEffect(() => setV(value ?? ""), [value]); // ข้อมูลโหลดใหม่จาก server → ตามค่าล่าสุด
    const save = async () => {
        setStatus("saving");
        const r = await onSave(v);
        const failed = !!r && typeof r === "object" && "success" in r && !(r as { success: boolean }).success;
        setStatus(failed ? "error" : "saved");
        if (!failed) setTimeout(() => setStatus((s) => (s === "saved" ? "idle" : s)), 2000);
    };
    const blur = () => { if (v !== (value ?? "")) void save(); };
    return (
        <div className="space-y-1">
            <div className="flex items-baseline justify-between gap-2">
                <label htmlFor={id} className="text-xs text-muted-foreground">{label}</label>
                <SaveState status={status} onRetry={() => void save()} />
            </div>
            {multiline
                ? <Textarea id={id} value={v} rows={rows} placeholder={placeholder} onChange={(e) => setV(e.target.value)} onBlur={blur} className="text-sm" />
                : <Input id={id} value={v} placeholder={placeholder} onChange={(e) => setV(e.target.value)} onBlur={blur} className="h-8 text-sm" />}
        </div>
    );
}

/** รายการคำคั่นด้วยจุลภาค */
export function SaveTags({ label, value, onSave, placeholder }: {
    label: string; value: string[] | null | undefined; onSave: (v: string[]) => void; placeholder?: string;
}) {
    const joined = (value ?? []).join(", ");
    return (
        <SaveText label={label} value={joined} placeholder={placeholder}
            onSave={(v) => onSave(v.split(/[,،]/).map((s) => s.trim()).filter(Boolean))} />
    );
}

export function SelectField({ label, value, options, onChange }: {
    label: string; value: string | null | undefined; options: { value: string; label: string }[]; onChange: (v: string | null) => void;
}) {
    const id = useId();
    return (
        <div className="space-y-1">
            <label htmlFor={id} className="text-xs text-muted-foreground">{label}</label>
            <select id={id} className={selectCls} value={value ?? ""} onChange={(e) => onChange(e.target.value || null)}>
                {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
        </div>
    );
}
