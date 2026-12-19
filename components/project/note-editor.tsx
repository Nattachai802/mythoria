"use client"

import { useState, useEffect, useRef, useMemo, useCallback } from "react"
import { useRouter } from "next/navigation"
import { Save, Trash2, Maximize2, Minimize2, FileText, CheckCircle2, AlertCircle, PanelRightClose, PanelRightOpen, AlignCenter, Cloud, CloudOff, Loader2, ChevronLeft, ChevronRight, X, MoreHorizontal, Sparkles, History, BarChart, BookOpen, Users, ScrollText, Activity } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { updateNote, deleteNote, getOrCreateNextNote, getPreviousNote } from "@/server/note"
import { createNoteVersion } from "@/server/version-history"
import { checkWordCountSufficiency, WordCountStatus } from "@/server/word-check"
import { cn } from "@/lib/utils"
import { toast } from "sonner"
import Link from "next/link"
import dynamic from "next/dynamic"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
// Static imports (always needed)
import { ExtractionStatus } from "@/components/project/extraction-status"
import { DriveSyncButton } from "@/components/project/drive-sync-button"
import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts"
import { useUnsavedGuard } from "@/lib/use-unsaved-guard"
import { useChoiceDialog } from "@/components/project/choice-dialog"
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"

// Dynamic imports — only loaded when user opens panels/sidebar
const NoteCastDeck = dynamic(() => import("@/components/project/note-cast-deck").then(m => ({ default: m.NoteCastDeck })), { ssr: false })
const CharacterStateEditor = dynamic(() => import("@/components/project/character-state-editor").then(m => ({ default: m.CharacterStateEditor })), { ssr: false })
const PlotHoleChecker = dynamic(() => import("@/components/project/plot-hole-checker").then(m => ({ default: m.PlotHoleChecker })), { ssr: false })
const VersionHistoryPanel = dynamic(() => import("@/components/project/version-history-panel").then(m => ({ default: m.VersionHistoryPanel })), { ssr: false })
const NoteSummaryButton = dynamic(() => import("@/components/project/note-summary-button").then(m => ({ default: m.NoteSummaryButton })), { ssr: false })
const AIReviewPanel = dynamic(() => import("@/components/project/ai-review-panel").then(m => ({ default: m.AIReviewPanel })), { ssr: false })
const ChapterStatsReport = dynamic(() => import("@/components/project/review/chapter-stats-report").then(m => ({ default: m.ChapterStatsReport })), { ssr: false })
const NotePlotPanel = dynamic(() => import("@/components/project/note-plot-panel").then(m => ({ default: m.NotePlotPanel })), { ssr: false })
const NoteReferencePanel = dynamic(() => import("@/components/project/note-reference-panel").then(m => ({ default: m.NoteReferencePanel })), { ssr: false })

import "react-quill-new/dist/quill.bubble.css";
import "react-quill-new/dist/quill.snow.css";
import "quill-mention/dist/quill.mention.css";
import { searchEntities, syncNoteMentions } from "@/server/mentions";
// register quill-mention on the Quill instance (client-only, ssr:false)
const ReactQuill = dynamic(async () => {
    const RQ = await import("react-quill-new");
    await import("quill-mention/autoregister");
    return RQ;
}, { ssr: false });

// A5 page (148×210mm): ~800 ตัวอักษรรวมช่องว่าง ต่อ 1 หน้า (เหมาะกับนิยาย/pocket book)
const CHARS_PER_PAGE = 800;
// ขนาดแผ่น A5 ที่ 96dpi (สำหรับ page view + เส้นแบ่งหน้า)
const A5_SHEET_HEIGHT = 794;

type SaveStatus = 'saved' | 'saving' | 'unsaved' | 'error';

interface NoteEditorProps {
    note: any
    novelId: string
}

export function NoteEditor({ note, novelId }: NoteEditorProps) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [title, setTitle] = useState(note.title)
    const [content, setContent] = useState(note.content?.text || "")
    const [isFocusMode, setIsFocusMode] = useState(false)
    const [isTypewriterMode, setIsTypewriterMode] = useState(true)
    const [showSidebar, setShowSidebar] = useState(false)
    const [showReference, setShowReference] = useState(false)
    const [referenceWidth, setReferenceWidth] = useState(400)
    const [isDragging, setIsDragging] = useState(false)
    const [saveStatus, setSaveStatus] = useState<SaveStatus>('saved')
    const [showZenControls, setShowZenControls] = useState(false)
    const [wordStatus, setWordStatus] = useState<WordCountStatus | null>(null)
    const [isNavigating, setIsNavigating] = useState(false)
    const [isAnalyzing, setIsAnalyzing] = useState(false)
    const [activeSidebarTab, setActiveSidebarTab] = useState<'cast' | 'plot' | 'ai'>('cast')

    const editorContainerRef = useRef<HTMLDivElement>(null)
    const currentDataRef = useRef({ title, content })
    const lastSavedDataRef = useRef({ title: note.title, content: note.content?.text || "" })

    // Document statistics calculation
    const stats = useMemo(() => {
        if (!content) return { words: 0, charsWithSpaces: 0, charsWithoutSpaces: 0, pages: 1 };

        const plainText = content
            .replace(/<[^>]*>/g, ' ')
            .replace(/&nbsp;/g, ' ')
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/\s+/g, ' ') // Normalize spaces
            .trim();

        const charsWithSpaces = plainText.length;
        const plainTextNoSpace = plainText.replace(/\s+/g, '');
        const charsWithoutSpaces = plainTextNoSpace.length;

        let words = 0;
        if (plainText) {
            if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
                try {
                    const segmenter = new Intl.Segmenter('th', { granularity: 'word' });
                    for (const segment of segmenter.segment(plainText)) {
                        if (segment.isWordLike) {
                            words++;
                        }
                    }
                } catch (e) {
                    words = plainText.split(' ').filter(Boolean).length;
                }
            } else {
                words = plainText.split(' ').filter(Boolean).length;
            }
        }

        // ประเมินหน้ากระดาษ A5 (≈800 ตัวอักษรรวมช่องว่าง ต่อ 1 หน้า)
        const pages = Math.max(1, Math.ceil(charsWithSpaces / CHARS_PER_PAGE));

        return { words, charsWithSpaces, charsWithoutSpaces, pages };
    }, [content]);

    const wordCount = stats.words;
    const pageCount = stats.pages;

    // Track unsaved changes
    useEffect(() => {
        currentDataRef.current = { title, content }
        const last = lastSavedDataRef.current
        if (title !== last.title || content !== last.content) {
            setSaveStatus('unsaved')
        }
    }, [title, content])

    // Resizer logic
    const handleDragStart = (e: React.MouseEvent) => {
        e.preventDefault()
        setIsDragging(true)
    }

    useEffect(() => {
        if (!isDragging) return

        const handleMouseMove = (e: MouseEvent) => {
            // Constrain width between 250px and 60% of window width
            const newWidth = Math.max(250, Math.min(e.clientX, window.innerWidth * 0.6))
            setReferenceWidth(newWidth)
        }
        
        const handleMouseUp = () => {
            setIsDragging(false)
        }

        document.addEventListener('mousemove', handleMouseMove)
        document.addEventListener('mouseup', handleMouseUp)
        
        // Disable text selection while dragging
        document.body.style.userSelect = 'none'
        
        return () => {
            document.removeEventListener('mousemove', handleMouseMove)
            document.removeEventListener('mouseup', handleMouseUp)
            document.body.style.userSelect = ''
        }
    }, [isDragging])

    // Check word count sufficiency (debounced)
    useEffect(() => {
        const timeoutId = setTimeout(async () => {
            try {
                const status = await checkWordCountSufficiency(
                    novelId,
                    note.linkedToChapterId,
                    wordCount
                );
                setWordStatus(status);
            } catch (error) {
                console.error("Word check failed:", error);
            }
        }, 1000);

        return () => clearTimeout(timeoutId);
    }, [novelId, note.linkedToChapterId, wordCount]);

    // บันทึกตัวเดียวทั้งไฟล์ (เดิมมี 3 ทางที่ทำต่างกัน)
    // - หน่วง 2 วิหลังหยุดพิมพ์ (เดิมทุก 20 วิ → กด back ภายใน 20 วิแล้วงานหาย)
    // - version อัตโนมัติไม่เกินทุก 10 นาที (เดิมสร้างทุกครั้งที่ autosave → ประวัติท่วม) · กดบันทึกเอง = version เสมอ
    const AUTO_VERSION_MS = 10 * 60 * 1000
    const lastAutoVersionRef = useRef(Date.now())
    const savingRef = useRef<Promise<boolean> | null>(null)

    const saveNow = useCallback(async (kind: "auto" | "manual"): Promise<boolean> => {
        if (savingRef.current) await savingRef.current // ไม่ยิงซ้อนกัน
        const current = currentDataRef.current
        const last = lastSavedDataRef.current
        const changed = current.title !== last.title || current.content !== last.content
        if (!changed && kind === "auto") return true
        const run = (async () => {
            setSaveStatus('saving')
            try {
                if (changed) {
                    const res = await updateNote(note.id, { title: current.title, content: { text: current.content } })
                    if (!res.success) throw new Error(res.message)
                    syncNoteMentions(note.id, novelId, current.content).catch(() => {})
                }
                const wantVersion = kind === "manual" || Date.now() - lastAutoVersionRef.current >= AUTO_VERSION_MS
                if (wantVersion && changed) {
                    const wc = current.content.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').trim().split(/\s+/).length
                    await createNoteVersion(note.id, current.title, { text: current.content }, wc, kind)
                    if (kind === "auto") lastAutoVersionRef.current = Date.now()
                }
                lastSavedDataRef.current = { ...current }
                const now = currentDataRef.current
                setSaveStatus(now.title !== current.title || now.content !== current.content ? 'unsaved' : 'saved')
                return true
            } catch (error) {
                console.error("Save failed", error)
                setSaveStatus('error')
                return false
            }
        })()
        savingRef.current = run
        try { return await run } finally { savingRef.current = null }
    }, [note.id, novelId])

    // หน่วง 2 วิหลังพิมพ์ล่าสุด
    useEffect(() => {
        const last = lastSavedDataRef.current
        if (title === last.title && content === last.content) return
        const t = setTimeout(() => { void saveNow("auto") }, 2000)
        return () => clearTimeout(t)
    }, [title, content, saveNow])

    // ออกจากหน้า/ปิดแท็บ/ซ่อนแท็บ ระหว่างยังไม่บันทึก → บันทึกก่อน
    useUnsavedGuard(saveStatus === 'unsaved' || saveStatus === 'error', () => saveNow("auto"))

    const manualSave = useCallback(async () => {
        const last = lastSavedDataRef.current
        const current = currentDataRef.current
        if (current.title === last.title && current.content === last.content) {
            toast.info("ไม่มีการเปลี่ยนแปลง")
            return
        }
        if (await saveNow("manual")) toast.success("บันทึกแล้ว")
        else toast.error("บันทึกไม่สำเร็จ ข้อความยังอยู่ในหน้านี้ ลองกด Ctrl+S อีกครั้ง")
    }, [saveNow])

    // Navigate to next note (or create one if not exists)
    // Server action return redirectUrl → client ทำ SPA navigation เอง (เร็วกว่า server redirect)
    const [askChoice, choiceDialog] = useChoiceDialog()
    const handleNextNote = async () => {
        setIsNavigating(true)
        try {
            await saveNow("auto")
            const withTimeout = <T,>(p: Promise<T>) => Promise.race([p, new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout")), 10000))])
            let result = await withTimeout(getOrCreateNextNote(note.id, novelId, note.linkedToChapterId ?? null, false))
            if (result.needsCreate) {
                // ตอนสุดท้ายแล้ว — เดิมสร้างโน้ตเปล่าให้เองทุกครั้งที่กด
                const v = await askChoice({
                    title: "นี่คือตอนสุดท้ายแล้ว",
                    description: note.linkedToChapterId ? "สร้างตอนใหม่ต่อท้ายในบทนี้ไหม" : "สร้างตอนใหม่ต่อจากตอนนี้ไหม",
                    choices: [{ value: "create", label: "สร้างตอนใหม่", primary: true }],
                    cancelLabel: "ไม่ต้อง",
                })
                if (v !== "create") { setIsNavigating(false); return }
                result = await withTimeout(getOrCreateNextNote(note.id, novelId, note.linkedToChapterId ?? null, true))
            }
            if (result.success && result.redirectUrl) {
                router.push(result.redirectUrl)
            } else {
                toast.error(result.message || "ไปตอนถัดไปไม่สำเร็จ")
                setIsNavigating(false)
            }
        } catch (error) {
            console.error("[NextNote] Error:", error)
            toast.error(error instanceof Error && error.message === "timeout"
                ? "ประมวลผลนานเกินไป กรุณาลองใหม่"
                : "เกิดข้อผิดพลาด")
            setIsNavigating(false)
        }
    }

    // Navigate to previous note in the same chapter
    const handlePrevNote = async () => {
        setIsNavigating(true)
        try {
            await saveNow("auto")
            const result = await Promise.race([
                getPreviousNote(note.id, novelId, note.linkedToChapterId ?? null),
                new Promise<never>((_, reject) =>
                    setTimeout(() => reject(new Error("timeout")), 10000)
                )
            ])
            if (result.success && result.redirectUrl) {
                router.push(result.redirectUrl)
            } else {
                toast.info(result.message || "ไม่มีตอนก่อนหน้า")
                setIsNavigating(false)
            }
        } catch (error) {
            console.error("[PrevNote] Error:", error)
            toast.error(error instanceof Error && error.message === "timeout"
                ? "ประมวลผลนานเกินไป กรุณาลองใหม่"
                : "เกิดข้อผิดพลาด")
            setIsNavigating(false)
        }
    }

    const handleAnalyze = async () => {
        setIsAnalyzing(true);
        try {
            await manualSave();
            
            const res = await fetch(`/api/novel/${novelId}/note/${note.id}/stylometry`, {
                method: 'POST',
            });
            const data = await res.json();
            
            if (data.success) {
                toast.success("วิเคราะห์อารมณ์และลีลาการเขียนสำเร็จ");
            } else {
                toast.error(data.error || "เกิดข้อผิดพลาดในการวิเคราะห์");
            }
        } catch (e) {
            toast.error("เชื่อมต่อระบบวิเคราะห์ล้มเหลว");
        } finally {
            setIsAnalyzing(false);
        }
    };

    // Keyboard shortcuts - Ctrl+S to save
    useKeyboardShortcuts({
        onSave: manualSave,
    })

    // Typewriter mode: center the current line
    useEffect(() => {
        if (!isTypewriterMode) return

        let lastInteraction = 'keyboard'

        const handleMouseDown = () => {
            lastInteraction = 'mouse'
        }

        const handleKeyDown = () => {
            lastInteraction = 'keyboard'
        }

        const handleSelectionChange = () => {
            // ไม่ทำการเลื่อนหน้าจอหากมาจากการคลิกเมาส์
            if (lastInteraction === 'mouse') return

            try {
                const container = editorContainerRef.current?.querySelector('.ql-editor')
                if (!container) return

                const selection = window.getSelection()
                if (!selection || selection.rangeCount === 0) return

                const range = selection.getRangeAt(0)
                const rect = range.getBoundingClientRect()
                const containerRect = container.getBoundingClientRect()

                // Calculate scroll position to center the cursor
                const cursorOffsetInContainer = rect.top - containerRect.top + container.scrollTop
                const centerOffset = container.clientHeight / 2
                const targetScroll = cursorOffsetInContainer - centerOffset

                container.scrollTo({
                    top: Math.max(0, targetScroll),
                    behavior: 'smooth'
                })
            } catch (e) {
                // Ignore errors from selection API
            }
        }

        // Debounced handler
        let timeout: NodeJS.Timeout
        const debouncedHandler = () => {
            clearTimeout(timeout)
            timeout = setTimeout(handleSelectionChange, 50)
        }

        document.addEventListener('mousedown', handleMouseDown)
        document.addEventListener('keydown', handleKeyDown)
        document.addEventListener('selectionchange', debouncedHandler)
        
        return () => {
            document.removeEventListener('mousedown', handleMouseDown)
            document.removeEventListener('keydown', handleKeyDown)
            document.removeEventListener('selectionchange', debouncedHandler)
            clearTimeout(timeout)
        }
    }, [isTypewriterMode])

    // โหมดโฟกัส: Esc ออก (เดิมต้องเลื่อนเมาส์ขึ้นไปหาแถบควบคุมอย่างเดียว)
    useEffect(() => {
        if (!isFocusMode) return
        const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setIsFocusMode(false) }
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [isFocusMode])

    // Zen mode: show controls on mouse near top
    useEffect(() => {
        if (!isFocusMode) return

        const handleMouseMove = (e: MouseEvent) => {
            setShowZenControls(e.clientY < 80)
        }

        document.addEventListener('mousemove', handleMouseMove)
        return () => document.removeEventListener('mousemove', handleMouseMove)
    }, [isFocusMode])

    async function handleSave() {
        setLoading(true)
        try { await manualSave() } finally { setLoading(false) }
    }

    async function handleDelete() {
        try {
            const result = await deleteNote(note.id)
            if (result.success) {
                toast.success("ลบโน้ตแล้ว")
                router.push(`/dashboard/project/${novelId}`)
                router.refresh()
            }
        } catch (error) {
            toast.error("ลบไม่สำเร็จ")
        }
    }

    const modules = useMemo(() => ({
        toolbar: [
            [{ 'header': [1, 2, 3, false] }],
            ['bold', 'italic', 'underline', 'strike'],
            [{ 'list': 'ordered' }, { 'list': 'bullet' }],
            [{ 'align': [] }],
            ['clean']
        ],
        clipboard: {
            matchVisual: true,
        },
        // Context Fabric @-mention — พิมพ์ @ เชื่อม entity ข้ามโมดูล
        mention: {
            allowedChars: /^[\p{L}\p{N}_ .]*$/u, // รองรับไทย
            mentionDenotationChars: ["@"],
            dataAttributes: ["id", "value", "type", "link", "icon"],
            source: async (searchTerm: string, renderList: (items: unknown[], term: string) => void) => {
                try {
                    const items = await searchEntities(novelId, searchTerm)
                    renderList(items, searchTerm)
                } catch {
                    renderList([], searchTerm)
                }
            },
        },
    }), [novelId])

    // Save status indicator component
    const SaveStatusIndicator = () => {
        const statusConfig = {
            saved: { icon: Cloud, text: 'บันทึกแล้ว', className: 'text-muted-foreground/60' },
            saving: { icon: Loader2, text: 'กำลังบันทึก', className: 'text-muted-foreground' },
            unsaved: { icon: CloudOff, text: 'ยังไม่บันทึก', className: 'text-muted-foreground' },
            error: { icon: CloudOff, text: 'บันทึกไม่สำเร็จ', className: 'text-destructive' },
        }
        const config = statusConfig[saveStatus]
        const Icon = config.icon

        return (
            <span className={cn("flex items-center gap-1 text-xs transition-all duration-300", config.className)}>
                <Icon className={cn("h-3 w-3", saveStatus === 'saving' && "animate-spin motion-reduce:animate-none")} aria-hidden />
                <span className="hidden sm:inline">{config.text}</span>
                {saveStatus === 'error' && <button type="button" className="underline underline-offset-2 hover:text-foreground" onClick={() => void manualSave()}>ลองใหม่</button>}
            </span>
        )
    }

    // Sidebar tab config
    const sidebarTabs = [
        { id: 'cast' as const, label: 'ตัวละคร', icon: Users },
        { id: 'plot' as const, label: 'พล็อต', icon: ScrollText },
        { id: 'ai' as const, label: 'AI', icon: Sparkles },
    ]

    return (
        <TooltipProvider>
            <div className={cn(
                "flex flex-col transition-all duration-300 bg-background",
                isFocusMode
                    ? "fixed inset-0 z-50 p-0 h-screen w-screen"
                    : "h-[calc(100vh-4rem)]"
            )}>
                {/* Header — Nav + Title + Writing Controls */}
                <div className={cn(
                    "flex items-center gap-1 border-b px-2 py-1.5 transition-[opacity,transform] duration-300 shrink-0 focus-within:opacity-100 focus-within:translate-y-0 focus-within:pointer-events-auto",
                    isFocusMode && "fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b",
                    isFocusMode && !showZenControls && "opacity-0 -translate-y-full pointer-events-none",
                    isFocusMode && showZenControls && "opacity-100 translate-y-0"
                )}>
                    {/* Nav zone: prev + title + next */}
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="shrink-0 h-7 w-7 text-muted-foreground hover:text-foreground"
                                onClick={handlePrevNote}
                                disabled={isNavigating}
                            >
                                {isNavigating ? (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                ) : (
                                    <ChevronLeft className="h-3.5 w-3.5" />
                                )}
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent><p>ตอนก่อนหน้า</p></TooltipContent>
                    </Tooltip>

                    <Input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="flex-1 text-sm font-semibold border-none shadow-none focus-visible:ring-0 px-1 h-7 bg-transparent min-w-[120px] max-w-[300px] border-b border-b-transparent hover:border-b-muted-foreground/30 focus:border-b-primary transition-colors"
                        placeholder="ไม่มีชื่อตอน"
                    />

                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="shrink-0 h-7 w-7 text-muted-foreground hover:text-foreground"
                                onClick={handleNextNote}
                                disabled={isNavigating}
                            >
                                {isNavigating ? (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                ) : (
                                    <ChevronRight className="h-3.5 w-3.5" />
                                )}
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent><p>ตอนถัดไป</p></TooltipContent>
                    </Tooltip>

                    {/* Spacer */}
                    <div className="flex-1" />

                    {/* Writing controls zone */}
                    <div className="flex items-center gap-0.5 shrink-0">
                        {/* Divider */}
                        <div className="w-px h-4 bg-border mx-1" />

                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button
                                    variant={showReference ? "secondary" : "ghost"}
                                    size="icon"
                                    className="h-7 w-7"
                                    onClick={() => setShowReference(!showReference)}
                                    aria-label="หน้าต่างอ้างอิง" aria-pressed={showReference}
                                >
                                    <BookOpen className="h-3.5 w-3.5" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent><p>{showReference ? "ปิดหน้าต่างอ้างอิง" : "อ้างอิง"}</p></TooltipContent>
                        </Tooltip>

                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button
                                    variant={isTypewriterMode ? "secondary" : "ghost"}
                                    size="icon"
                                    className="h-7 w-7"
                                    onClick={() => setIsTypewriterMode(!isTypewriterMode)}
                                    aria-label="โหมดพิมพ์ดีด" aria-pressed={isTypewriterMode}
                                >
                                    <AlignCenter className="h-3.5 w-3.5" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent><p>{isTypewriterMode ? "ปิดโหมดพิมพ์ดีด" : "โหมดพิมพ์ดีด (บรรทัดที่พิมพ์อยู่กลางจอ)"}</p></TooltipContent>
                        </Tooltip>

                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-7 w-7"
                                    onClick={() => setIsFocusMode(!isFocusMode)}
                                    aria-label="โหมดโฟกัส" aria-pressed={isFocusMode}
                                >
                                    {isFocusMode ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent><p>{isFocusMode ? "ออกโหมดโฟกัส" : "โหมดโฟกัส"}</p></TooltipContent>
                        </Tooltip>

                        {!isFocusMode && (
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button
                                        variant={showSidebar ? "secondary" : "ghost"}
                                        size="icon"
                                        className="h-7 w-7"
                                        onClick={() => setShowSidebar(!showSidebar)}
                                    >
                                        {showSidebar ? <PanelRightClose className="h-3.5 w-3.5" /> : <PanelRightOpen className="h-3.5 w-3.5" />}
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent><p>{showSidebar ? "ซ่อน Context" : "Context Panel"}</p></TooltipContent>
                            </Tooltip>
                        )}

                        <div className="w-px h-4 bg-border mx-1" />

                        {/* More Options */}
                        {!isFocusMode && (
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button aria-label="ตัวเลือกเพิ่มเติม" variant="ghost" size="icon" className="h-7 w-7 shrink-0">
                                        <MoreHorizontal className="h-3.5 w-3.5" />
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent align="end" className="w-56 p-2 space-y-1">
                                    <div className="px-2 py-1.5 text-xs font-technical font-semibold text-muted-foreground uppercase tracking-wider">
                                        เครื่องมือ
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <Button
                                            variant="ghost"
                                            className="w-full justify-start h-8 px-2 text-xs font-normal"
                                            onClick={handleAnalyze}
                                            disabled={isAnalyzing}
                                        >
                                            <BarChart className="h-4 w-4 mr-2" />
                                            {isAnalyzing ? "กำลังวิเคราะห์..." : "วิเคราะห์ลีลาการเขียน"}
                                        </Button>

                                        <div className="px-1">
                                            <PlotHoleChecker novelId={novelId} noteId={note.id} content={content} />
                                        </div>

                                        <NoteSummaryButton noteId={note.id} novelId={novelId} initialSummary={note.summary}>
                                            <Button variant="ghost" className="w-full justify-start h-8 px-2 text-xs font-normal">
                                                <Sparkles className="h-4 w-4 mr-2" />
                                                สรุปตอน (AI)
                                            </Button>
                                        </NoteSummaryButton>

                                        <VersionHistoryPanel noteId={note.id} novelId={novelId}>
                                            <Button variant="ghost" className="w-full justify-start h-8 px-2 text-xs font-normal">
                                                <History className="h-4 w-4 mr-2" />
                                                ประวัติการแก้ไข
                                            </Button>
                                        </VersionHistoryPanel>

                                        <DriveSyncButton noteId={note.id} novelId={novelId} />

                                        <div className="h-px bg-border my-1 mx-2" />

                                        <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                <Button variant="ghost" className="w-full justify-start h-8 px-2 text-xs font-normal text-muted-foreground hover:text-destructive hover:bg-destructive/10">
                                                    <Trash2 className="h-4 w-4 mr-2" />
                                                    ลบตอนนี้
                                                </Button>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                    <AlertDialogTitle>ลบตอนนี้?</AlertDialogTitle>
                                                    <AlertDialogDescription>
                                                        การกระทำนี้ไม่สามารถย้อนกลับได้ ตอนนี้จะถูกลบออกอย่างถาวร
                                                    </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                    <AlertDialogCancel>ยกเลิก</AlertDialogCancel>
                                                    <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                                                        ลบ
                                                    </AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                        </AlertDialog>
                                    </div>
                                </PopoverContent>
                            </Popover>
                        )}

                        <Button aria-label="บันทึก" variant="ghost" size="icon" className="h-7 w-7" onClick={handleSave} disabled={loading}>
                            <Save className="h-3.5 w-3.5" />
                        </Button>
                    </div>
                </div>

                {/* Main content area */}
                <div className={cn(
                    "flex-1 overflow-hidden relative transition-all duration-300 bg-muted flex",
                    isFocusMode && "pt-0",
                    isDragging && "cursor-col-resize"
                )}>
                    {/* Reference Panel */}
                    {!isFocusMode && showReference && (
                        <>
                            <div
                                className="hidden sm:flex flex-col bg-background relative z-0 shrink-0 transition-none"
                                style={{ width: referenceWidth }}
                            >
                                <NoteReferencePanel novelId={novelId} currentNoteId={note.id} linkedChapterId={note.linkedToChapterId} />
                            </div>
                            <div
                                className={cn(
                                    "hidden sm:flex w-1.5 bg-border hover:bg-primary/50 cursor-col-resize z-10 transition-colors shrink-0",
                                    isDragging && "bg-primary"
                                )}
                                onMouseDown={handleDragStart}
                            />
                        </>
                    )}

                    {/* Page-view: เส้นแบ่งหน้า A5 (เขียนเต็มหน้า → เห็นเส้นขึ้นหน้าใหม่) */}
                    <style dangerouslySetInnerHTML={{ __html: `
                        .note-a5-page .ql-container { background: transparent; }
                        .note-a5-page .ql-editor {
                            background-image: repeating-linear-gradient(
                                to bottom,
                                transparent 0,
                                transparent ${A5_SHEET_HEIGHT - 1}px,
                                rgba(128,128,128,0.28) ${A5_SHEET_HEIGHT - 1}px,
                                rgba(128,128,128,0.28) ${A5_SHEET_HEIGHT}px
                            );
                        }
                    ` }} />

                    {/* Editor */}
                    <div
                        ref={editorContainerRef}
                        className={cn(
                            "h-full overflow-hidden flex flex-col transition-all duration-300 w-full flex-1",
                            isFocusMode
                                ? "!max-w-2xl mx-auto px-4 md:px-8 pt-4 bg-transparent"
                                : "note-a5-page bg-muted/40 dark:bg-muted/10"
                        )}
                    >
                        <ReactQuill
                            theme="bubble"
                            value={content}
                            onChange={setContent}
                            modules={modules}
                            className={cn(
                                "h-full flex flex-col [&>.ql-container]:flex-1 [&>.ql-container]:overflow-y-auto [&>.ql-container]:text-base [&>.ql-container]:border-none",
                                isFocusMode
                                    ? "[&>.ql-editor]:text-lg [&>.ql-editor]:leading-relaxed [&>.ql-editor]:px-4 sm:[&>.ql-editor]:px-12 [&>.ql-editor]:py-6"
                                    : cn(
                                        // แผ่นกระดาษ A5 กลางพื้นเทา
                                        "[&>.ql-editor]:w-[559px] [&>.ql-editor]:max-w-full [&>.ql-editor]:mx-auto [&>.ql-editor]:my-6",
                                        "[&>.ql-editor]:min-h-[794px] [&>.ql-editor]:bg-background [&>.ql-editor]:border [&>.ql-editor]:rounded-sm [&>.ql-editor]:shadow-md",
                                        "[&>.ql-editor]:!px-12 [&>.ql-editor]:!py-14"
                                    )
                            )}
                            placeholder="เริ่มเขียนฉากของคุณ..."
                        />
                    </div>

                    {/* Context Sidebar Drawer */}
                    {!isFocusMode && (
                        <>
                            {showSidebar && (
                                <div
                                    className="absolute inset-0 bg-background/40 backdrop-blur-[1px] z-10 transition-opacity duration-300"
                                    onClick={() => setShowSidebar(false)}
                                />
                            )}
                            <div className={cn(
                                "absolute top-0 right-0 h-full w-80 bg-background border-l shadow-xl z-20 transition-transform duration-300 ease-in-out flex flex-col",
                                showSidebar ? "translate-x-0" : "translate-x-full"
                            )}>
                                {/* Tab bar */}
                                <div className="flex items-center border-b shrink-0">
                                    {sidebarTabs.map((tab) => {
                                        const Icon = tab.icon
                                        return (
                                            <button
                                                key={tab.id}
                                                onClick={() => setActiveSidebarTab(tab.id)}
                                                className={cn(
                                                    "flex-1 flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium transition-colors border-b-2",
                                                    activeSidebarTab === tab.id
                                                        ? "border-primary text-primary"
                                                        : "border-transparent text-muted-foreground hover:text-foreground"
                                                )}
                                            >
                                                <Icon className="h-3.5 w-3.5" />
                                                {tab.label}
                                            </button>
                                        )
                                    })}
                                    <button
                                        onClick={() => setShowSidebar(false)}
                                        className="px-2 py-2 text-muted-foreground hover:text-foreground transition-colors shrink-0"
                                    >
                                        <X className="h-3.5 w-3.5" />
                                    </button>
                                </div>

                                {/* Tab content */}
                                <div className="flex-1 overflow-y-auto p-3">
                                    {activeSidebarTab === 'cast' && (
                                        <div className="flex flex-col gap-4">
                                            <NoteCastDeck
                                                noteId={note.id}
                                                novelId={novelId}
                                                linkedChapterId={note.linkedToChapterId}
                                                content={content}
                                            />
                                            <div className="h-px bg-border" />
                                            <CharacterStateEditor noteId={note.id} />
                                        </div>
                                    )}
                                    {activeSidebarTab === 'plot' && (
                                        <NotePlotPanel
                                            noteId={note.id}
                                            novelId={novelId}
                                            linkedChapterId={note.linkedToChapterId}
                                        />
                                    )}
                                    {activeSidebarTab === 'ai' && (
                                        <div className="space-y-3">
                                            <ChapterStatsReport noteId={note.id} novelId={novelId} />
                                            <AIReviewPanel noteId={note.id} novelId={novelId} />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {/* Bottom Status Bar */}
                {!isFocusMode && (
                    <div className="flex items-center justify-between px-3 py-1 border-t bg-background/80 shrink-0 text-[11px] text-muted-foreground">
                        {/* Left: word stats */}
                        <div className="flex items-center gap-3">
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <div className="flex items-center gap-1.5 cursor-help hover:text-foreground/70 transition-colors">
                                        <span>{wordCount.toLocaleString()} คำ</span>
                                        <span className="opacity-30">·</span>
                                        <FileText className="h-3 w-3 opacity-50" />
                                        <span>{pageCount} หน้า</span>
                                    </div>
                                </TooltipTrigger>
                                <TooltipContent side="top" className="flex flex-col gap-1 text-xs">
                                    <div className="flex justify-between gap-4">
                                        <span className="text-muted-foreground">ตัวอักษร (รวมช่องว่าง):</span>
                                        <span className="font-semibold">{stats.charsWithSpaces.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between gap-4">
                                        <span className="text-muted-foreground">ตัวอักษร (ไม่รวมช่องว่าง):</span>
                                        <span className="font-semibold">{stats.charsWithoutSpaces.toLocaleString()}</span>
                                    </div>
                                </TooltipContent>
                            </Tooltip>

                            <ExtractionStatus noteId={note.id} />
                        </div>

                        {/* Center: chapter progress */}
                        {wordStatus && (
                            <div className="flex items-center gap-2">
                                <div className={cn(
                                    "flex items-center gap-1",
                                    wordStatus.hasEnoughWords
                                        ? "text-emerald-600 dark:text-emerald-400"
                                        : "text-amber-600 dark:text-amber-400"
                                )}>
                                    {wordStatus.hasEnoughWords
                                        ? <CheckCircle2 className="h-3 w-3" />
                                        : <AlertCircle className="h-3 w-3" />
                                    }
                                    <span>{wordStatus.percentComplete}% ความยาวเทียบบทอื่น</span>
                                </div>
                                <Progress
                                    value={Math.min(100, wordStatus.percentComplete)}
                                    className={cn(
                                        "w-16 h-1",
                                        wordStatus.hasEnoughWords
                                            ? "[&>div]:bg-emerald-500"
                                            : "[&>div]:bg-amber-500"
                                    )}
                                />
                            </div>
                        )}

                        {/* Right: save status */}
                        <SaveStatusIndicator />
                    </div>
                )}
            </div>
            {choiceDialog}
        </TooltipProvider>
    )
}
