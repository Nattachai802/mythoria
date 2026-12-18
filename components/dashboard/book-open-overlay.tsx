"use client"

import { createPortal } from "react-dom"
import { motion } from "motion/react"

const W = 220
const H = 320
const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Book pulled off the shelf: the spine flies to the centre and grows into a
 * cover, then the cover swings open. Stays mounted until the route changes,
 * so a slow page load just shows an open book.
 */
export function BookOpenOverlay({
    from,
    title,
    binding,
    headband,
}: {
    from: DOMRect
    title: string
    binding: string
    headband: string
}) {
    const cx = (window.innerWidth - W) / 2
    const cy = (window.innerHeight - H) / 2

    return createPortal(
        <div className="fixed inset-0 z-50" aria-hidden="true">
            <motion.div
                className="absolute inset-0 bg-background"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, ease: EASE }}
            />

            <motion.div
                className="absolute"
                style={{ left: cx, top: cy, width: W, height: H, perspective: 1400, transformOrigin: "0 0" }}
                initial={{
                    x: from.left - cx,
                    y: from.top - cy,
                    scaleX: from.width / W,
                    scaleY: from.height / H,
                }}
                animate={{ x: 0, y: 0, scaleX: 1, scaleY: 1 }}
                transition={{ duration: 0.42, ease: EASE }}
            >
                {/* first page under the cover */}
                <div className="absolute inset-0 rounded-[3px] bg-[oklch(0.97_0.008_85)] shadow-[0_24px_60px_rgb(0_0_0/0.35)] flex flex-col items-center justify-center gap-3 px-6 text-center">
                    <div className="h-px w-10 bg-[oklch(0.75_0.18_85)]" />
                    <div className="font-display font-medium text-lg leading-snug text-[oklch(0.2_0.02_250)] text-balance line-clamp-3">
                        {title}
                    </div>
                    <div className="h-px w-10 bg-[oklch(0.75_0.18_85)]" />
                </div>

                {/* front cover, hinged on the left */}
                <motion.div
                    className="absolute inset-0 rounded-[3px] overflow-hidden shadow-[inset_-10px_0_16px_rgb(0_0_0/0.3),inset_1px_0_0_oklch(1_0_0/0.1)]"
                    style={{ background: binding, transformOrigin: "left center", backfaceVisibility: "hidden" }}
                    initial={{ rotateY: 0 }}
                    animate={{ rotateY: -165 }}
                    transition={{ delay: 0.5, duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
                >
                    <div className="absolute top-0 inset-x-0 h-2" style={{ background: headband }} />
                    <motion.div
                        className="absolute inset-0 flex items-center justify-center px-6 text-center font-display font-semibold text-xl leading-snug text-white/90 text-balance"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.25, duration: 0.2 }}
                    >
                        {title}
                    </motion.div>
                </motion.div>
            </motion.div>
        </div>,
        document.body,
    )
}
