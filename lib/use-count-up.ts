"use client"

import { useEffect, useRef, useState } from "react"

/**
 * Animate a numeric counter from 0 to `target` once per mount.
 * Respects `prefers-reduced-motion: reduce` by jumping immediately to `target`.
 */
export function useCountUp(target: number, durationMs = 700): number {
  const [value, setValue] = useState(target)
  const animatedRef = useRef(false)

  useEffect(() => {
    if (!Number.isFinite(target) || target <= 0) {
      setValue(target)
      return
    }
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setValue(target)
      return
    }
    if (animatedRef.current) {
      setValue(target)
      return
    }
    animatedRef.current = true

    let rafId = 0
    const start = performance.now()
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs)
      const eased = 1 - Math.pow(1 - t, 4)
      setValue(Math.round(target * eased))
      if (t < 1) {
        rafId = requestAnimationFrame(step)
      } else {
        setValue(target)
      }
    }
    setValue(0)
    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [target, durationMs])

  return value
}
