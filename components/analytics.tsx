"use client"

// ponytail: fires dataLayer events when GTM is present; no-op otherwise.
// Add a Google Tag Manager container to app/layout.tsx to activate.
import { useEffect } from "react"

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
  }
}

export function Analytics() {
  useEffect(() => {
    function track(e: MouseEvent) {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-ev]")
      if (!el) return
      window.dataLayer?.push({
        event: el.dataset.ev,
        label: el.dataset.evLabel,
      })
    }
    document.addEventListener("click", track)
    return () => document.removeEventListener("click", track)
  }, [])
  return null
}