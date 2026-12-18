// ฉากใช้พลังก่อนผู้อ่านรู้กฎหรือเปล่า (Sanderson's First Law) — เทียบลำดับบทอย่างเดียว ไม่ใช้ AI
// ponytail: ไม่รู้ว่าฉาก "แก้ปัญหา" ด้วยพลังไหม แค่เตือนให้คนเขียนเช็คเอง

export type RevealStatus = "ok" | "early" | "unrevealed" | "nochapter";

/** chapterOrder: chapterId → ลำดับการอ่าน (0, 1, 2…) */
export function revealStatus(
    sceneChapterId: string | null,
    revealedChapterId: string | null,
    chapterOrder: Map<string, number>,
): RevealStatus {
    const scene = sceneChapterId ? chapterOrder.get(sceneChapterId) : undefined;
    if (scene === undefined) return "nochapter";
    const reveal = revealedChapterId ? chapterOrder.get(revealedChapterId) : undefined;
    if (reveal === undefined) return "unrevealed";
    return scene < reveal ? "early" : "ok"; // บทเดียวกัน = ผู้อ่านเพิ่งรู้ในบทนั้น ถือว่าโอเค
}
