"use client"

import { useEffect } from 'react'

const MAGNET_REACH_PX = 8
const MAGNET_PULL = 0.2

// One listener moves the soft glow under the pointer, and pulls the main button's label toward it.
// Only the label moves, so the button's hit area stays still.
export default function PanelGlow() {
  useEffect(() => {
    if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let pulled: HTMLElement | null = null
    const cap = (value: number) => Math.max(-MAGNET_REACH_PX, Math.min(MAGNET_REACH_PX, value))

    const move = (event: PointerEvent) => {
      // Read each time, so turning the setting on takes effect on an open page
      if (reduced.matches) {
        if (pulled) pulled.style.transform = ''
        pulled = null
        return
      }
      const target = event.target as Element
      const panel = target.closest?.<HTMLElement>('.panel')
      if (panel) {
        const box = panel.getBoundingClientRect()
        panel.style.setProperty('--mx', `${event.clientX - box.left}px`)
        panel.style.setProperty('--my', `${event.clientY - box.top}px`)
      }

      const magnet = target.closest?.<HTMLElement>('.magnet')
      const label = magnet?.querySelector<HTMLElement>('.magnet-in') ?? null
      if (pulled && pulled !== label) pulled.style.transform = ''
      pulled = label
      if (magnet && label) {
        const box = magnet.getBoundingClientRect()
        const x = cap((event.clientX - box.left - box.width / 2) * MAGNET_PULL)
        const y = cap((event.clientY - box.top - box.height / 2) * MAGNET_PULL)
        label.style.transform = `translate(${x}px, ${y}px)`
      }
    }
    document.addEventListener('pointermove', move, { passive: true })
    return () => document.removeEventListener('pointermove', move)
  }, [])

  return null
}
