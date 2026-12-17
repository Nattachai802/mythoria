"use client"

import { useCallback, useEffect, useState } from "react"

const STORAGE_PREFIX = "mythoria:open:"

/**
 * Persist a collapsible open/closed boolean in localStorage under `mythoria:open:<key>`.
 * Renders `defaultOpen` on SSR and first paint to avoid hydration mismatch, then syncs in useEffect.
 */
export function usePersistedOpen(
  key: string,
  defaultOpen = true
): [boolean, (next: boolean | ((prev: boolean) => boolean)) => void] {
  const [open, setOpen] = useState(defaultOpen)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_PREFIX + key)
      if (raw === "1") setOpen(true)
      else if (raw === "0") setOpen(false)
    } catch {
      // Ignore storage errors (private browsing / disabled storage)
    }
  }, [key])

  const setPersistedOpen = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setOpen((prev) => {
        const resolved = typeof next === "function" ? next(prev) : next
        try {
          window.localStorage.setItem(
            STORAGE_PREFIX + key,
            resolved ? "1" : "0"
          )
        } catch {
          // Ignore storage errors
        }
        return resolved
      })
    },
    [key]
  )

  return [open, setPersistedOpen]
}
