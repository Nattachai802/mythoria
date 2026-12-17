"use client";

import { useState } from "react";
import {
  Collapsible,
  CollapsibleChevron,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { usePersistedOpen } from "@/lib/use-persisted-open";
import { GoogleDriveSettingsCard } from "@/components/project/google-drive-settings-card";
import { TonePresetsCard } from "@/components/dashboard/tone-presets-card";
import { ExternalAiCard } from "@/components/dashboard/external-ai-card";
import type { TonePreset } from "@/db/schema";
import type { ExternalKey, ExternalLogRow, ExternalNovel } from "@/server/api-keys";

interface SettingsShellProps {
  initialPresets: TonePreset[];
  externalAi:
    | {
        success: true;
        novels: ExternalNovel[];
        keys: ExternalKey[];
        log: ExternalLogRow[];
      }
    | { success: false };
}

function SettingsSection({
  id,
  storageKey,
  title,
  description,
  summary,
  children,
}: {
  id: string;
  storageKey: string;
  title: string;
  description: string;
  summary: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = usePersistedOpen(storageKey, true);

  return (
    <section id={id} className="scroll-mt-8 py-6 first:pt-0 border-t border-border first:border-t-0">
      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleTrigger asChild>
          <button
            type="button"
            data-state={open ? "open" : "closed"}
            className="flex w-full items-start gap-3 text-left group"
          >
            <CollapsibleChevron open={open} className="mt-1" />
            <div className="flex-1 min-w-0">
              <h3 className="font-display font-medium text-base text-foreground group-hover:text-[var(--forge-gold)] transition-colors">
                {title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground max-w-[60ch]">
                {description}
              </p>
            </div>
            {!open && (
              <span className="text-xs text-muted-foreground whitespace-nowrap mt-1">
                {summary}
              </span>
            )}
          </button>
        </CollapsibleTrigger>

        <CollapsiblePanel>
          <div className="pt-5 pl-6">{children}</div>
        </CollapsiblePanel>
      </Collapsible>
    </section>
  );
}

export function SettingsShell({ initialPresets, externalAi }: SettingsShellProps) {
  const [driveConnected, setDriveConnected] = useState<boolean | null>(null);
  const [presetCount, setPresetCount] = useState(initialPresets.length);
  const [activeSection, setActiveSection] = useState("drive");

  const driveSummary =
    driveConnected === null
      ? "กำลังตรวจสอบ"
      : driveConnected
        ? "เชื่อมต่อแล้ว"
        : "ยังไม่เชื่อมต่อ";

  const enabledNovels = externalAi.success
    ? externalAi.novels.filter((n) => n.enabled).length
    : 0;
  const activeKeys = externalAi.success
    ? externalAi.keys.filter((k) => k.status === "active").length
    : 0;

  const tocItems = [
    { id: "drive", label: "Google Drive" },
    { id: "tones", label: "ป้ายบรรยากาศฉาก" },
    ...(externalAi.success ? [{ id: "mcp", label: "AI ภายนอก (MCP)" }] : []),
  ];

  return (
    <div className="mt-8 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 md:gap-12 max-w-5xl">
      <nav
        aria-label="สารบัญการตั้งค่า"
        className="md:sticky md:top-8 self-start flex md:flex-col gap-1 overflow-x-auto"
      >
        {tocItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={() => setActiveSection(item.id)}
            aria-current={activeSection === item.id ? "true" : undefined}
            className={`h-8 px-2.5 rounded-md flex items-center text-sm whitespace-nowrap transition-colors ${
              activeSection === item.id
                ? "bg-card text-foreground shadow-[inset_0_0_0_1px_var(--border)]"
                : "text-muted-foreground hover:text-foreground hover:bg-foreground/[0.04]"
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div>
        <SettingsSection
          id="drive"
          storageKey="settings:drive"
          title="การเชื่อมต่อ Google Drive"
          description="อนุญาตให้ระบบสำรองข้อมูลหรือสร้างไฟล์ Google Docs ลงใน Google Drive ของคุณ"
          summary={driveSummary}
        >
          <GoogleDriveSettingsCard onStatusChange={(c) => setDriveConnected(c)} />
        </SettingsSection>

        <SettingsSection
          id="tones"
          storageKey="settings:tones"
          title="ป้ายบรรยากาศฉาก"
          description="ใช้แทนแถบสีบนการ์ดกระดานพล็อตเพื่อบอกบรรยากาศของแต่ละฉาก"
          summary={`${presetCount} ป้าย`}
        >
          <TonePresetsCard
            initialPresets={initialPresets}
            onCountChange={setPresetCount}
          />
        </SettingsSection>

        {externalAi.success && (
          <SettingsSection
            id="mcp"
            storageKey="settings:mcp"
            title="การเชื่อมต่อ AI ภายนอก (MCP)"
            description="ให้ AI ภายนอกอย่าง Claude ปรึกษาเรื่องพล็อตของคุณ — อ่านอย่างเดียว ไม่เห็นเนื้อบท"
            summary={`${enabledNovels} เรื่องเปิด · ${activeKeys} key`}
          >
            <ExternalAiCard
              initialNovels={externalAi.novels}
              initialKeys={externalAi.keys}
              initialLog={externalAi.log}
            />
          </SettingsSection>
        )}
      </div>
    </div>
  );
}
