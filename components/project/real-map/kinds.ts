// ชนิดของสิ่งที่วาดบนกระดาน: ชื่อ ไอคอน สีตั้งต้น และสิ่งที่แก้ได้ตอนเลือก
// เพิ่มชนิดใหม่: ใส่ที่นี่ + GEOM_OF ใน lib/real-map.ts (ฝั่ง server ตรวจรูปทรง)
import { Swords, MapPin, MessageSquareText, Pentagon, Route, Type, type LucideIcon } from "lucide-react"
import type { FeatureKind } from "@/lib/real-map"

type Kind = {
    label: string
    icon: LucideIcon
    color: string
    /** เครื่องมือเลือก: ลากทั้งชิ้นได้ไหม แก้จุดได้ไหม */
    editPoints: boolean
}

export const KINDS: Record<FeatureKind, Kind> = {
    place: { label: "สถานที่ในเรื่อง", icon: MapPin, color: "#f59e0b", editPoints: false },
    note: { label: "โน้ต", icon: MessageSquareText, color: "#0ea5e9", editPoints: false },
    text: { label: "ข้อความ", icon: Type, color: "#334155", editPoints: false },
    route: { label: "เส้นทาง", icon: Route, color: "#dc2626", editPoints: true },
    army: { label: "กองทัพ", icon: Swords, color: "#b91c1c", editPoints: false },
    zone: { label: "เขตพิเศษ", icon: Pentagon, color: "#7c3aed", editPoints: true },
}

export const KIND_ORDER = Object.keys(KINDS) as FeatureKind[]
