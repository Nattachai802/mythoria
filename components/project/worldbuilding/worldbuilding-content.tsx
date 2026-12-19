"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
    AlertTriangle,
    ChevronDown,
    Map as MapIcon,
    Zap,
    ChevronRight,
    Download,
    FileSpreadsheet,
    Loader2,
    MoreHorizontal,
    PanelLeft,
    PanelRight,
    RefreshCw,
    Search,
    Upload,
} from "lucide-react";
import { ItemsView } from "./items-view";
import { LoreTimeline } from "./lore-timeline";
import { EntitiesView } from "./entities-view";
import { SystemsView } from "./systems-view";
import { PowerWorkspace } from "@/components/project/power/power-workspace";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ItemDialog } from "./item-dialog";
import { EntityDialog } from "./entity-dialog";
import { LoreDialog } from "./lore-dialog";
import { WorldIndex, type FullView, type Picked } from "./world-index";
import { WorldDetail } from "./world-detail";
import { WorldCommand } from "./world-command";
import { LocationsView } from "@/components/project/location/locations-view";
import type { loadRealMapProps } from "@/server/real-map-data";

// MapLibre หนัก — โหลดเฉพาะตอนเปิดแท็บสถานที่ และไม่ render ฝั่งเซิร์ฟเวอร์
const RealMapView = dynamic(() => import("@/components/project/real-map/real-map-view").then(m => m.RealMapView), {
    ssr: false,
    loading: () => <div className="grid h-full place-items-center text-sm text-muted-foreground">กำลังโหลดแผนที่…</div>,
});
import { MapPresenceProvider } from "@/components/project/location/map-presence";
import { CreateLocationDialog } from "@/components/project/location/create-location-dialog";
import { LoreMonitor } from "./lore-monitor";
import { Button } from "@/components/ui/button";
import { checkGoogleConnected } from "@/server/drive-sync";
import { syncWorldBuilding } from "@/server/sheets-sync";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";

interface WorldBuildingContentProps {
    novelId: string;
    novel: {
        id: string;
        title: string;
        characters?: { id: string; name: string }[];
        locations?: any[];
    };
    items: any[];
    loreEntries: any[];
    loreGroups: any[];
    eras: any[];
    entities: any[];
    connections: any[];
    worldSystems: any[];
    mappedLocationIds?: string[];
    mapProps: Awaited<ReturnType<typeof loadRealMapProps>>;
    focus?: string | null;
    /** ?view=powers[&pick=power:<id>] — เปิดหน้าระบบพลังแทนแผนที่ */
    initialView?: "map" | "powers";
    initialPowerPick?: { kind: "system" | "school" | "power"; id: string } | null;
    powerSummary: { systems: { id: string; name: string; hardness: number; schools: number; powers: number }[]; powerCount: number };
}

export function WorldBuildingContent({
    novelId,
    novel,
    items,
    loreEntries,
    loreGroups,
    eras,
    entities,
    connections,
    worldSystems,
    mappedLocationIds = [],
    mapProps,
    focus = null,
    initialView = "map",
    initialPowerPick = null,
    powerSummary,
}: WorldBuildingContentProps) {
    const router = useRouter();
    const characters = (novel as any).characters || [];
    const locations = (novel as any).locations || [];

    // หน้าเดียว: ดัชนีโลก (ซ้าย) + แผนที่ (กลาง) + รายละเอียด (ขวา) — ไม่มีแท็บ
    const [picked, setPicked] = useState<Picked>(null);
    const [jump, setJump] = useState<{ id: string; n: number } | null>(null);
    const [newPlace, setNewPlace] = useState<{ name: string; n: number } | null>(null);
    const [cmdOpen, setCmdOpen] = useState(false);
    const [full, setFull] = useState<FullView | null>(null);
    // แผนที่ | ระบบพลัง — ระบบพลังได้พื้นที่เต็มเท่าแผนที่ (ไม่ใช่หน้าต่างซ้อน) · จำใน URL ให้ลิงก์ตรงได้
    const [view, setViewState] = useState<"map" | "powers">(initialView);
    const [powerPick, setPowerPick] = useState(initialPowerPick);
    const setView = (v: "map" | "powers", pick: typeof initialPowerPick = null) => {
        setPowerPick(pick);
        setViewState(v);
        const url = new URL(window.location.href);
        url.searchParams.delete("open"); url.searchParams.delete("pick");
        if (v === "powers") url.searchParams.set("view", "powers"); else url.searchParams.delete("view");
        if (pick) url.searchParams.set("pick", `${pick.kind}:${pick.id}`);
        window.history.replaceState(null, "", url); // ไม่ให้ server render ซ้ำ
    }; 
    const [editItem, setEditItem] = useState<any>(null);
    const [editEntity, setEditEntity] = useState<any>(null);
    const [editLore, setEditLore] = useState<any>(null);
    const [legacyLocations, setLegacyLocations] = useState(false); // มุมมองเดิม (กราฟ/ต้นไม้) เก็บไว้ให้เปิดเอง — ข้อมูลไม่ถูกแตะ
    const [googleConnected, setGoogleConnected] = useState(false);
    const [googleEmail, setGoogleEmail] = useState<string | undefined>(undefined);
    const [isSyncing, setIsSyncing] = useState(false);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [pendingStrategy, setPendingStrategy] = useState<"db-to-sheets" | "sheets-to-db" | null>(null);
    const [indexOpen, setIndexOpen] = useState(true);
    const [detailOpen, setDetailOpen] = useState(true);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setCmdOpen((o) => !o);
                return;
            }
            const target = e.target as HTMLElement | null;
            if (
                target &&
                (target.tagName === "INPUT" ||
                    target.tagName === "TEXTAREA" ||
                    target.tagName === "SELECT" ||
                    target.isContentEditable)
            ) {
                return;
            }
            if (e.key === "[") {
                setIndexOpen((o) => !o);
            } else if (e.key === "]") {
                setDetailOpen((o) => !o);
            } else if (e.key === "Escape" && picked) {
                setPicked(null);
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [picked]);

    useEffect(() => {
        const checkConnection = async () => {
            const res = await checkGoogleConnected();
            setGoogleConnected(res.connected);
            setGoogleEmail(res.googleEmail);
        };
        checkConnection();
    }, []);

    useEffect(() => {
        const savedScroll = sessionStorage.getItem("scroll-position-worldbuilding");
        if (savedScroll) {
            const y = parseInt(savedScroll, 10);
            if (!isNaN(y)) {
                window.scrollTo({ top: y, behavior: "instant" as any });
            }
            sessionStorage.removeItem("scroll-position-worldbuilding");
        }
    }, [items, loreEntries, entities, locations]);

    const handleGoogleSheetsSync = async (strategy: "2-way" | "db-to-sheets" | "sheets-to-db" = "2-way") => {
        setIsSyncing(true);
        let message = "กำลังเริ่มการซิงก์ข้อมูลสองทางกับ Google Sheets...";
        if (strategy === "db-to-sheets") message = "กำลังส่งออกข้อมูลทั้งหมดไปยัง Google Sheets...";
        if (strategy === "sheets-to-db") message = "กำลังนำเข้าและเขียนทับข้อมูลในระบบเว็บจาก Google Sheets...";
        
        const toastId = toast.loading(message);
        
        try {
            const res = await syncWorldBuilding(novelId, strategy);
            if (res.success && res.spreadsheetUrl) {
                let successMsg = "ซิงก์ข้อมูลสองทางสำเร็จแล้ว!";
                if (strategy === "db-to-sheets") successMsg = "เขียนทับข้อมูลใน Google Sheets สำเร็จแล้ว!";
                if (strategy === "sheets-to-db") successMsg = "เขียนทับข้อมูลบนเว็บสำเร็จแล้ว!";
                
                toast.success(successMsg, {
                    id: toastId,
                    action: {
                        label: "เปิด Sheets",
                        onClick: () => window.open(res.spreadsheetUrl, "_blank")
                    }
                });
                sessionStorage.setItem("scroll-position-worldbuilding", window.scrollY.toString());
                router.refresh();
            } else {
                toast.error(res.error || "เกิดข้อผิดพลาดในการซิงก์ข้อมูล", { id: toastId });
            }
        } catch (error: any) {
            toast.error(error?.message || "เกิดข้อผิดพลาดในการซิงก์ข้อมูล", { id: toastId });
        } finally {
            setIsSyncing(false);
        }
    };

    const handleRefresh = () => {
        sessionStorage.setItem("scroll-position-worldbuilding", window.scrollY.toString());
        router.refresh();
    };

    return (
        <div className="space-y-3">
            {/* Header: แถบบนเดียว */}
            <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 min-w-0">
                    {view === "map" && <Button
                        size="icon"
                        variant="ghost"
                        className="size-8 shrink-0 text-muted-foreground"
                        aria-label={indexOpen ? "ซ่อนดัชนีโลก" : "แสดงดัชนีโลก"}
                        title="สลับดัชนีโลก ([)"
                        onClick={() => setIndexOpen((o) => !o)}
                    >
                        <PanelLeft className="size-4" />
                    </Button>}
                    <nav aria-label="เส้นทาง" className="flex items-center gap-1.5 text-sm text-muted-foreground min-w-0">
                        <Link
                            href={`/dashboard/project/${novelId}`}
                            className="truncate max-w-[18ch] hover:text-foreground transition-colors"
                        >
                            {novel.title}
                        </Link>
                        <ChevronRight className="size-3.5 shrink-0" aria-hidden />
                        <h1 className="font-display font-medium text-base text-foreground whitespace-nowrap">
                            สร้างโลก
                        </h1>
                    </nav>
                    <div role="group" aria-label="มุมมอง" className="ml-2 inline-flex rounded-[10px] border border-border bg-background p-[3px]">
                        {([["map", "แผนที่", MapIcon], ["powers", "ระบบพลัง", Zap]] as const).map(([v, label, Icon]) => (
                            <button key={v} type="button" aria-pressed={!full && view === v} onClick={() => { setFull(null); if (view !== v) setView(v); }}
                                className={`inline-flex h-8 items-center gap-2 rounded-[7px] px-3.5 text-sm font-medium transition-colors ${!full && view === v ? "bg-card text-foreground shadow-[inset_0_0_0_1px_var(--border)]" : "text-muted-foreground hover:text-foreground"}`}>
                                <Icon className={`size-4 ${view === v && v === "powers" ? "text-primary" : ""}`} aria-hidden />
                                {label}
                                {v === "powers" && powerSummary.systems.length > 0 && <span className="font-mono text-[11px] text-muted-foreground">{powerSummary.systems.length}</span>}
                            </button>
                        ))}
                    </div>
                </div>

                <button
                    type="button"
                    onClick={() => setCmdOpen(true)}
                    className="mx-auto flex h-9 w-full max-w-md items-center gap-2.5 rounded-lg border border-border bg-card px-3 text-sm text-muted-foreground hover:border-foreground/20 hover:text-foreground transition-colors"
                >
                    <Search className="size-3.5 shrink-0" aria-hidden />
                    <span className="flex-1 text-left truncate">ค้นหาหรือสร้าง</span>
                    <kbd className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                        Ctrl K
                    </kbd>
                </button>

                <div className="ml-auto flex items-center gap-1.5">
                    <LoreMonitor novelId={novelId} onRefresh={handleRefresh} />

                    {googleConnected && (
                        <div className="flex items-center">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleGoogleSheetsSync("2-way")}
                                disabled={isSyncing}
                                className="rounded-r-none gap-2 text-[13px] text-muted-foreground hover:text-foreground"
                                title={googleEmail ? `ซิงก์บัญชี: ${googleEmail}` : "ซิงก์ไปยัง Google Sheets"}
                            >
                                {isSyncing ? (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                ) : (
                                    <span className="size-1.5 rounded-full bg-[oklch(0.72_0.12_160)]" aria-hidden />
                                )}
                                <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden />
                                <span className="hidden sm:inline">Google Sheets</span>
                            </Button>

                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        disabled={isSyncing}
                                        className="rounded-l-none px-1.5 text-muted-foreground hover:text-foreground"
                                        aria-label="ตัวเลือกการซิงก์ Google Sheets"
                                    >
                                        <ChevronDown className="h-3.5 w-3.5" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => handleGoogleSheetsSync("2-way")} className="gap-2">
                                        <RefreshCw className="size-4 text-muted-foreground" />
                                        <div className="flex flex-col">
                                            <span className="font-medium">ซิงก์สองทาง (2-Way Sync)</span>
                                            <span className="text-xs text-muted-foreground">ผสานข้อมูลความเปลี่ยนแปลงทั้งสองฝั่ง</span>
                                        </div>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => {
                                        setPendingStrategy("db-to-sheets");
                                        setConfirmOpen(true);
                                    }} className="gap-2">
                                        <Upload className="size-4 text-[var(--forge-gold)]" />
                                        <div className="flex flex-col">
                                            <span className="font-medium">เขียนทับ Google Sheets</span>
                                            <span className="text-xs text-muted-foreground">ใช้ข้อมูลในเว็บเขียนทับบนชีททั้งหมด</span>
                                        </div>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => {
                                        setPendingStrategy("sheets-to-db");
                                        setConfirmOpen(true);
                                    }} className="gap-2">
                                        <Download className="size-4 text-destructive" />
                                        <div className="flex flex-col">
                                            <span className="font-medium">เขียนทับข้อมูลบนเว็บ</span>
                                            <span className="text-xs text-destructive">ใช้ข้อมูลในชีทเขียนทับเว็บ (ลบส่วนต่าง)</span>
                                        </div>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    )}

                    {view === "map" && <Button
                        size="icon"
                        variant="ghost"
                        className="size-8 text-muted-foreground"
                        aria-label={detailOpen ? "ซ่อนแผงขวา" : "แสดงแผงขวา"}
                        title="สลับแผงขวา (])"
                        onClick={() => setDetailOpen((o) => !o)}
                    >
                        <PanelRight className="size-4" />
                    </Button>}

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                size="icon"
                                variant="ghost"
                                className="size-8 text-muted-foreground"
                                aria-label="เมนูเพิ่มเติม"
                            >
                                <MoreHorizontal className="size-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                                <Link href={`/dashboard/project/${novelId}/map?fantasy=1`}>
                                    แผนที่โลกแต่ง (FMG)
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setLegacyLocations((v) => !v)}>
                                {legacyLocations ? "ซ่อนมุมมองสถานที่เดิม" : "มุมมองสถานที่เดิม (กราฟ/ต้นไม้)"}
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setCmdOpen(true)}>
                                เพิ่มสถานที่ / ค้นหา (Ctrl K)
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>

            {/* พื้นที่ทำงานเดียว: ต้นไม้สถานที่ + ดัชนีของโลก | แผนที่ | แผงรายละเอียด */}
            <div className="flex h-[calc(100dvh-7.5rem)] min-h-[560px] flex-col overflow-hidden rounded-lg border border-border bg-background">
                {full ? (
                    // มุมมองเต็มของหมวด เปิดในพื้นที่หลักเหมือนระบบพลัง (เดิมเป็นหน้าต่างซ้อน 90dvh)
                    <div className="h-full min-h-0 overflow-y-auto animate-fade p-4">
                        <button type="button" onClick={() => { setFull(null); handleRefresh(); }}
                            className="mb-3 inline-flex h-8 items-center gap-1.5 rounded-md px-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                            <ChevronRight className="size-4 rotate-180" aria-hidden /> กลับไปแผนที่
                        </button>
                        {full === "items" && <ItemsView items={items} novelId={novelId} characters={characters} locations={locations} onRefresh={handleRefresh} />}
                        {full === "lore" && <LoreTimeline entries={loreEntries} groups={loreGroups} eras={eras} novelId={novelId} onRefresh={handleRefresh} characters={characters} locations={locations} items={items} />}
                        {full === "entities" && <EntitiesView entities={entities} novelId={novelId} onRefresh={handleRefresh} />}
                        {full === "systems" && <SystemsView systems={worldSystems} novelId={novelId} onRefresh={handleRefresh} />}
                    </div>
                ) : view === "powers" ? (
                    <div className="h-full min-h-0 animate-fade p-3">
                        <PowerWorkspace key={powerPick ? `${powerPick.kind}:${powerPick.id}` : "all"} novelId={novelId} characters={characters} worldSystems={worldSystems} initialPick={powerPick} />
                    </div>
                ) : (
                <RealMapView
                    novelId={novelId}
                    {...mapProps}
                    focus={focus}
                    world={{
                        spotlight: picked && picked.kind !== "lore" ? `${picked.kind}:${picked.id}` : "",
                        onPlacePick: () => {
                            setPicked(null);
                            setDetailOpen(true);
                        },
                        jump,
                        newPlace,
                        indexOpen,
                        onToggleIndex: () => setIndexOpen((o) => !o),
                        detailOpen,
                        index: (
                            <WorldIndex
                                items={items.map(x => ({ id: x.id, name: x.name, tag: x.location?.name }))}
                                lore={loreEntries.map(x => ({ id: x.id, name: x.title, tag: x.era?.name }))}
                                entities={entities.map(x => ({ id: x.id, name: x.name, tag: x.type ?? undefined }))}
                                cultures={mapProps.story.cultures.map(x => ({ id: x.id, name: x.name, tag: ({ language: "ภาษา", culture: "วัฒนธรรม", religion: "ศาสนา" } as Record<string, string>)[x.kind] }))}
                                systemCount={worldSystems.length}
                                powerSystems={powerSummary.systems}
                                powerCount={powerSummary.powerCount}
                                onOpenPowers={(id) => setView("powers", id ? { kind: "system", id } : null)}
                                picked={picked}
                                onPick={(p) => {
                                    setPicked(p);
                                    setDetailOpen(true);
                                }}
                                onOpenFull={setFull}
                            />
                        ),
                        detail: picked ? (
                            <WorldDetail
                                picked={picked}
                                items={items}
                                lore={loreEntries}
                                entities={entities}
                                cultures={mapProps.story.cultures}
                                locCultures={mapProps.story.locCultures}
                                placeName={id => locations.find((l: any) => l.id === id)?.name ?? mapProps.locations.find(l => l.id === id)?.name}
                                onJump={id => { setPicked(null); setJump({ id, n: Date.now() }); }}
                                onClose={() => setPicked(null)}
                                onRefresh={handleRefresh}
                                onEditItem={setEditItem}
                                onEditEntity={setEditEntity}
                                onEditLore={setEditLore}
                                onOpenFull={setFull}
                            />
                        ) : null,
                    }}
                />
                )}
            </div>
            {legacyLocations && (
                <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between">
                        <h2 className="text-sm font-medium text-muted-foreground">มุมมองสถานที่เดิม</h2>
                        <CreateLocationDialog novelId={novelId} />
                    </div>
                    <MapPresenceProvider ids={mappedLocationIds}>
                        <LocationsView locations={locations} connections={connections} novelId={novelId} />
                    </MapPresenceProvider>
                </div>
            )}

            <WorldCommand
                novelId={novelId}
                open={cmdOpen}
                onOpenChange={setCmdOpen}
                places={mapProps.locations.map(l => ({ id: l.id, name: l.name }))}
                items={items.map(x => ({ id: x.id, name: x.name }))}
                lore={loreEntries.map(x => ({ id: x.id, name: x.title }))}
                entities={entities.map(x => ({ id: x.id, name: x.name }))}
                cultures={mapProps.story.cultures.map(x => ({ id: x.id, name: x.name }))}
                onJump={id => { setPicked(null); setJump({ id, n: Date.now() }); }}
                onPick={setPicked}
                onNewPlace={name => { setPicked(null); setNewPlace({ name, n: Date.now() }); }}
                onCreated={handleRefresh}
            />


            {editItem && <ItemDialog key={editItem.id} open onOpenChange={o => { if (!o) setEditItem(null); }} novelId={novelId} characters={characters} locations={locations} editItem={editItem} onSuccess={handleRefresh} />}
            {editEntity && <EntityDialog key={editEntity.id} open onOpenChange={o => { if (!o) setEditEntity(null); }} novelId={novelId} editEntity={editEntity} onSuccess={handleRefresh} />}
            {editLore && <LoreDialog key={editLore.id} open onOpenChange={o => { if (!o) setEditLore(null); }} novelId={novelId} editEntry={editLore} onSuccess={handleRefresh} />}

            {/* Warning Dialog สำหรับกรณีเขียนทับ (Overwrite) */}
            <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
                <AlertDialogContent className="border-red-200 dark:border-red-950 max-w-md">
                    <AlertDialogHeader>
                        <AlertDialogTitle className="flex items-center gap-2 text-red-600 dark:text-red-400">
                            <AlertTriangle className="h-5 w-5" />
                            <span>ยืนยันการดำเนินการเขียนทับข้อมูล</span>
                        </AlertDialogTitle>
                        <AlertDialogDescription asChild>
                            <div className="space-y-3 pt-2 text-sm">
                                {pendingStrategy === "db-to-sheets" ? (
                                    <>
                                        <p className="font-semibold text-foreground">คุณกำลังจะเขียนทับข้อมูลใน Google Sheets:</p>
                                        <p>
                                            ข้อมูลเดิมทั้งหมดบน Google Sheets จะถูกล้างและแทนที่ด้วยข้อมูลจากฐานข้อมูลหลักบนเว็บในปัจจุบัน ข้อมูลส่วนที่พิมพ์ค้างอยู่บนชีทแต่อยู่คนละที่กับในเว็บอาจสูญหายได้
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <p className="flex items-center gap-1.5 font-bold text-red-600 dark:text-red-400">
                                            <AlertTriangle className="size-4 shrink-0" aria-hidden />
                                            <span>คำเตือนสำคัญสำหรับการสูญเสียข้อมูล:</span>
                                        </p>
                                        <p className="font-semibold text-foreground">
                                            คุณกำลังจะเขียนทับข้อมูลบนเว็บไซต์ด้วยข้อมูลจาก Google Sheets
                                        </p>
                                        <p className="text-muted-foreground">
                                            ข้อมูลต่างๆ ในระบบเว็บ (สถานที่, ไอเทม, เหตุการณ์ประวัติศาสตร์, สิ่งมีชีวิต) ที่<strong>ไม่มีอยู่บน Google Sheets</strong> จะถูก<strong>ลบออกจากฐานข้อมูลหลักอย่างถาวรทันที!</strong>
                                        </p>
                                        <p className="text-xs font-medium text-red-500 dark:text-red-400">
                                            * การดำเนินการนี้ไม่สามารถยกเลิกหรือกู้คืนได้ภายหลัง
                                        </p>
                                    </>
                                )}
                            </div>
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>ยกเลิก</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => {
                                if (pendingStrategy) {
                                    handleGoogleSheetsSync(pendingStrategy);
                                }
                            }}
                            className={pendingStrategy === "sheets-to-db" ? "bg-destructive text-destructive-foreground hover:bg-destructive/90" : "bg-amber-600 text-white hover:bg-amber-500"}
                        >
                            ยืนยันเขียนทับข้อมูล
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}

