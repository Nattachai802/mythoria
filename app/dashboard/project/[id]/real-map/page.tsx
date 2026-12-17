import { redirect } from "next/navigation"

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ focus?: string }> }

// แผนที่โลกจริงย้ายเข้าแท็บสถานที่ของหน้าสร้างโลกแล้ว — ลิงก์เก่า (รวม ?focus=) ส่งต่อมาที่นั่น
export default async function RealMapPage({ params, searchParams }: Props) {
    const { id } = await params
    const { focus } = await searchParams
    redirect(`/dashboard/project/${id}/worldbuilding${focus ? `?focus=${encodeURIComponent(focus)}` : ""}`)
}
