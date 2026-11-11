"use client"

import { useEffect, useRef } from 'react'

const DURATION_MS = 1000

// The HTML keeps the final figure, so nothing depends on this running.
// Screen readers get that figure once, and never the digits going past.
export default function CountUp({ text, count }: { text: string; count?: number }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || count === undefined) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const run = () => {
      const start = performance.now()
      const sign = text[0] === '−' || text[0] === '+' ? text[0] : ''
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / DURATION_MS)
        const value = Math.round(Math.abs(count) * (1 - Math.pow(1 - progress, 4)))
        element.textContent = progress < 1 ? `${sign}${value}%` : text
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      ([entry], current) => {
        if (!entry.isIntersecting) return
        current.disconnect()
        // Checked again here, in case the setting was turned on after the page opened
        if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) run()
      },
      { rootMargin: '0px 0px -8% 0px' }
    )
    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      element.textContent = text
    }
  }, [text, count])

  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true">{text}</span>
    </>
  )
}
