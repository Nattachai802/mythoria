"use client";

import { createContext, useContext } from "react";
import Link from "next/link";
import { MapPin, MapPinOff } from "lucide-react";
import { Button } from "@/components/ui/button";

// สถานที่ไหนอยู่บนแผนที่แล้วบ้าง — ส่งผ่าน context เพื่อไม่ต้องไล่ prop ลงต้นไม้สถานที่
const MappedContext = createContext<ReadonlySet<string>>(new Set());

export function MapPresenceProvider({ ids, children }: { ids: string[]; children: React.ReactNode }) {
    return <MappedContext.Provider value={new Set(ids)}>{children}</MappedContext.Provider>;
}

/** อยู่บนแผนที่ = ปุ่มไปดูตำแหน่ง · ยังไม่อยู่ = ป้ายเทา กดไปแผนที่เพื่อปักหมุด */
export function MapButton({ novelId, locationId, size = "icon" }: { novelId: string; locationId: string; size?: "icon" | "sm" }) {
    const mapped = useContext(MappedContext).has(locationId);
    const href = mapped ? `/dashboard/project/${novelId}/map?focus=location:${locationId}` : `/dashboard/project/${novelId}/map`;
    const label = mapped ? "ดูบนแผนที่" : "ยังไม่อยู่บนแผนที่ — กดเพื่อไปปักหมุด";
    const Icon = mapped ? MapPin : MapPinOff;
    return (
        <Link href={href} onClick={e => e.stopPropagation()}>
            {size === "icon" ? (
                <Button variant="ghost" size="icon" title={label} aria-label={label}
                    className={`h-7 w-7 rounded-full ${mapped ? "text-primary hover:bg-primary/10" : "text-muted-foreground/50 hover:bg-muted"}`}>
                    <Icon className="h-4 w-4" />
                </Button>
            ) : (
                <Button variant="outline" size="sm" title={label} className={mapped ? "" : "text-muted-foreground"}>
                    <Icon className="mr-2 h-4 w-4" />{mapped ? "ดูบนแผนที่" : "ยังไม่อยู่บนแผนที่"}
                </Button>
            )}
        </Link>
    );
}
