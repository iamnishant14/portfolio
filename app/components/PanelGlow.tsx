"use client"

import { useEffect } from 'react'

// One listener moves the soft glow under the pointer, on whichever panel it's over.
export default function PanelGlow() {
  useEffect(() => {
    if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const move = (event: PointerEvent) => {
      const panel = (event.target as Element).closest?.<HTMLElement>('.panel')
      if (!panel) return
      const box = panel.getBoundingClientRect()
      panel.style.setProperty('--mx', `${event.clientX - box.left}px`)
      panel.style.setProperty('--my', `${event.clientY - box.top}px`)
    }
    document.addEventListener('pointermove', move, { passive: true })
    return () => document.removeEventListener('pointermove', move)
  }, [])

  return null
}
