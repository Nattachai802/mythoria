import { cn } from "@/lib/utils";

/** หัวหน้าแบบเดียวทั้งแอป: ชื่อ font-display 32px + บรรทัดบริบท + ปุ่มด้านขวา */
export function PageHeader({ title, sub, actions, breadcrumb, className }: {
    title: React.ReactNode; sub?: React.ReactNode; actions?: React.ReactNode; breadcrumb?: React.ReactNode; className?: string;
}) {
    return (
        <header className={cn("space-y-3", className)}>
            {breadcrumb}
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="min-w-0">
                    <h1 className="font-display text-[32px] font-medium leading-tight [text-wrap:balance]">{title}</h1>
                    {sub && <p className="mt-1 text-sm text-muted-foreground">{sub}</p>}
                </div>
                {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
            </div>
        </header>
    );
}
