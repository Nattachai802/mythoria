import { getTonePresets } from "@/server/tone-presets";
import { PageWrapper } from "@/components/page-warpper";
import { getExternalAiOverview } from "@/server/api-keys";
import { SettingsShell } from "@/components/dashboard/settings-shell";

export default async function SettingsPage() {
  const [toneResult, externalAi] = await Promise.all([
    getTonePresets(),
    getExternalAiOverview(),
  ]);

  return (
    <PageWrapper
      breadcrumbs={[
        { label: "ชั้นหนังสือ", href: "/dashboard" },
        { label: "ตั้งค่า", href: "/dashboard/settings" },
      ]}
    >
      <div className="max-w-5xl mx-auto w-full px-4 md:px-6 py-4 md:py-6">
        <div>
          <h1 className="font-display font-medium text-[28px] leading-[1.2] tracking-[-0.01em] text-foreground">
            ตั้งค่า
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            จัดการบัญชีผู้ใช้งานและการเชื่อมต่อกับบริการภายนอก
          </p>
        </div>

        <SettingsShell initialPresets={toneResult.data} externalAi={externalAi} />
      </div>
    </PageWrapper>
  );
}
