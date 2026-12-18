import { redirect } from "next/navigation";

// ระบบพลังย้ายไปอยู่ในหน้าสร้างโลกแล้ว (docs/power-system-design.md) — หน้านี้เหลือเป็นทางลัด
// /powers/[powerId] ยังอยู่ ใช้แก้ขั้นการพัฒนาของพลัง
export default async function PowersPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    redirect(`/dashboard/project/${id}/worldbuilding?view=powers`);
}
