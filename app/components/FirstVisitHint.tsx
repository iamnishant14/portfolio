"use client"

import { useEffect, useState } from 'react'
import { FaTimes } from 'react-icons/fa'

const STORAGE_KEY = 'portfolio-first-visit-hint-dismissed'

export default function FirstVisitHint() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Only show on first visit, never again
    if (typeof window === 'undefined') return
    const dismissed = localStorage.getItem(STORAGE_KEY)
    if (dismissed) return
    // Don't show on short pages — no point telling someone to scroll
    const scrollable = document.documentElement.scrollHeight <= window.innerHeight + 200
    if (scrollable) return
    // Show after a short delay so the page loads first
    const timer = setTimeout(() => setVisible(true), 1500)
    return () => clearTimeout(timer)
  }, [])

  const dismiss = () => {
    setVisible(false)
    localStorage.setItem(STORAGE_KEY, '1')
  }

  return (
    <div
      className={`fixed bottom-20 left-1/2 z-50 w-[min(22rem,calc(100vw-2rem))] -translate-x-1/2 transform rounded-xl border border-line bg-surface/95 p-4 shadow-lg backdrop-blur-md transition-all duration-500 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none'
      } no-print md:bottom-16`}
      role="status"
      aria-live="polite"
      aria-label="Welcome hint"
    >
      <button
        onClick={dismiss}
        aria-label="Dismiss hint"
        className="absolute right-2 top-2 text-muted hover:text-ink"
      >
        <FaTimes className="h-3.5 w-3.5" aria-hidden />
      </button>
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
          <span className="font-mono text-xs font-bold">⌘K</span>
        </div>
        <div>
          <p className="font-display text-sm font-semibold text-ink">Welcome to the Control Room</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            This is an interactive portfolio — not a static page.{' '}
            <strong className="text-ink">Scroll</strong> to explore sections.{' '}
            <strong className="text-ink">Click skills</strong> to see matching projects.{' '}
            <strong className="text-ink">⌘K</strong> (or <strong className="text-ink">Ctrl+K</strong>) opens the command palette for navigation, printing, and more.
          </p>
        </div>
      </div>
    </div>
  )
}
