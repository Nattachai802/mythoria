"use client"

import { useEffect, useRef, useState } from "react"
import { Loader2, Save } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"

// FMG (public/fmg) เก็บไฟล์บันทึกใน IndexedDB "d2" store "s" — โดเมนเดียวกันจึงอ่านได้ตรง ๆ
// ponytail: ผูกกับโครงภายในของ FMG v1.160 (ชื่อ DB, คีย์ lastMap, ปุ่ม F6 = Quick save) — อัปเดต FMG แล้วต้องเช็คซ้ำ
const DB = "d2", STORE = "s", QUICK_SLOT = "lastMap"
type Stored = { key: string; value: { savedAt: number; blob: Blob } | Blob }

function readQuickSave(idb: IDBFactory): Promise<{ savedAt: number; blob: Blob } | null> {
    return new Promise((resolve, reject) => {
        const open = idb.open(DB)
        open.onerror = () => reject(open.error)
        open.onsuccess = () => {
            const db = open.result
            if (!db.objectStoreNames.contains(STORE)) return resolve(null)
            const req = db.transaction(STORE, "readonly").objectStore(STORE).get(QUICK_SLOT)
            req.onerror = () => reject(req.error)
            req.onsuccess = () => {
                const v = (req.result as Stored | undefined)?.value
                resolve(!v ? null : v instanceof Blob ? { savedAt: 0, blob: v } : v)
            }
        }
    })
}

async function ensureGzip(blob: Blob): Promise<Blob> {
    const head = new Uint8Array(await blob.slice(0, 2).arrayBuffer())
    if (head[0] === 0x1f && head[1] === 0x8b) return blob
    return new Response(blob.stream().pipeThrough(new CompressionStream("gzip"))).blob() // คีย์เก่าเก็บเป็นข้อความเปล่า
}

export function WorldMapFrame({ novelId, hasMap }: { novelId: string; hasMap: boolean }) {
    const frame = useRef<HTMLIFrameElement>(null)
    const [src, setSrc] = useState<string | null>(null)
    const [saving, setSaving] = useState(false)

    // maplink ต้องเป็น URL เต็ม (FMG ตรวจด้วย regex http/https) จึงประกอบฝั่ง client
    useEffect(() => {
        const link = `${window.location.origin}/api/maps/${novelId}`
        setSrc(hasMap ? `/fmg/index.html?maplink=${encodeURIComponent(link)}` : "/fmg/index.html")
    }, [novelId, hasMap])

    async function save() {
        const win = frame.current?.contentWindow
        if (!win) return
        setSaving(true)
        try {
            const t0 = Date.now()
            win.document.dispatchEvent(new (win as Window & typeof globalThis).KeyboardEvent("keyup", { code: "F6", key: "F6", bubbles: true }))
            let snap: Awaited<ReturnType<typeof readQuickSave>> = null
            for (let i = 0; i < 40; i++) { // รอ FMG เขียนเสร็จ สูงสุด ~10 วินาที
                await new Promise(r => setTimeout(r, 250))
                snap = await readQuickSave(win.indexedDB)
                if (snap && snap.savedAt >= t0) break
            }
            if (!snap || snap.savedAt < t0) {
                toast.error("แผนที่ยังไม่ถูกบันทึก", { description: "ถ้ากำลังแก้อะไรอยู่ใน FMG ให้กดเสร็จสิ้นก่อน แล้วลองใหม่" })
                return
            }
            const res = await fetch(`/api/maps/${novelId}`, { method: "PUT", body: await ensureGzip(snap.blob) })
            const json = await res.json().catch(() => ({}))
            if (!res.ok) throw new Error(json.error ?? `HTTP ${res.status}`)
            toast.success("บันทึกแผนที่ลงโปรเจกต์แล้ว", { description: `${Math.round(json.size / 1024)} KB` })
        } catch (e) {
            toast.error("บันทึกไม่สำเร็จ", { description: e instanceof Error ? e.message : String(e) })
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className="flex min-h-0 flex-1 flex-col">
            <div className="flex items-center gap-3 border-b px-6 py-2">
                <p className="text-xs text-muted-foreground">
                    งานในแผนที่อยู่ในเบราว์เซอร์จนกว่าจะกดบันทึก · แผนที่โดย{" "}
                    <a href="https://github.com/Azgaar/Fantasy-Map-Generator" target="_blank" rel="noreferrer" className="underline">Azgaar&apos;s Fantasy Map Generator</a> (MIT)
                </p>
                <Button size="sm" className="ml-auto" onClick={save} disabled={saving || !src}>
                    {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                    บันทึกลงโปรเจกต์
                </Button>
            </div>
            {src && <iframe ref={frame} src={src} title="แผนที่โลก" className="min-h-0 w-full flex-1 border-0" />}
        </div>
    )
}
