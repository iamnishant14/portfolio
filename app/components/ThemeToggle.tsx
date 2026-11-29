'use client'

import { useSyncExternalStore } from 'react'

type Theme = 'light' | 'dark'

function readTheme(): Theme {
  if (typeof document === 'undefined') return 'dark'
  const attr = document.documentElement.getAttribute('data-theme')
  if (attr === 'light' || attr === 'dark') return attr
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function subscribe(onStoreChange: () => void) {
  const mq = window.matchMedia('(prefers-color-scheme: light)')
  mq.addEventListener('change', onStoreChange)
  const obs = new MutationObserver(onStoreChange)
  obs.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  })
  return () => {
    mq.removeEventListener('change', onStoreChange)
    obs.disconnect()
  }
}

function setTheme(next: Theme) {
  document.documentElement.setAttribute('data-theme', next)
  try {
    localStorage.setItem('theme', next)
  } catch {
    /* private mode */
  }
}

/** Light / dark control — persists to localStorage (Mix N DESIGN.md). */
export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => 'dark' as Theme)
  const next: Theme = theme === 'dark' ? 'light' : 'dark'
  const label = `Switch to ${next} theme`

  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => setTheme(next)}
      className="inline-flex h-11 min-w-11 items-center justify-center rounded-[var(--radius-control)] border border-line bg-transparent px-3 font-mono text-[0.72rem] font-medium tracking-[0.04em] text-ink-muted uppercase transition-[border-color,color] hover:border-amber hover:text-amber"
    >
      <span suppressHydrationWarning>{theme === 'dark' ? 'Light' : 'Dark'}</span>
    </button>
  )
}
