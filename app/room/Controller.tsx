'use client'

import { useEffect } from 'react'
import { person } from '@/content/site'
import { stationForKey } from './keys'

// Same module instance Room already loaded, so jumpTo sees the running room.
const jump = (station: number) => import('./startRoom').then(({ jumpTo }) => jumpTo(station))

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.5,
  strokeLinejoin: 'round',
} as const

/** Face buttons in diamond order: top, right, left, bottom. */
const BUTTONS = [
  {
    station: 1,
    label: 'Experience',
    area: 'top',
    glyph: <path d="M12 5 20 19H4Z" {...stroke} />,
  },
  {
    station: 2,
    label: 'Projects',
    area: 'right',
    glyph: <circle cx="12" cy="12" r="7.5" {...stroke} />,
  },
  {
    station: 3,
    label: 'Skills',
    area: 'left',
    glyph: <rect x="5" y="5" width="14" height="14" rx="1" {...stroke} />,
  },
  {
    station: 4,
    label: 'Contact',
    area: 'bottom',
    glyph: <path d="M6 6 18 18M18 6 6 18" {...stroke} strokeLinecap="round" />,
  },
] as const

/**
 * Docked jump pad. Hidden until the room is live (no JS, no jumps; the plain page is
 * the path). Keys 1-4 do the same as the face buttons.
 */
export function Controller() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target instanceof HTMLElement ? e.target : null
      const station = stationForKey(e.key, el, e.ctrlKey || e.metaKey || e.altKey)
      if (station === null || document.documentElement.dataset.room !== 'live') return
      // A modal panel is open: the page behind it must not move.
      if (document.querySelector('dialog[open]:modal')) return
      e.preventDefault()
      void jump(station)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  return (
    <nav
      data-controller
      aria-label="Jump to a station"
      className="fixed right-4 bottom-4 z-20 flex items-center gap-3 rounded-[2rem] border border-line bg-bg-raised/90 p-3 text-ink"
    >
      <a
        href={person.resume.href}
        download={person.resume.downloadName}
        aria-label="Download résumé"
        title="Download résumé (Options)"
        className="grid size-11 place-items-center rounded-full border border-line text-ink-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-cyan"
      >
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
          <path d="M5 8h14M5 12h14M5 16h14" {...stroke} strokeLinecap="round" />
        </svg>
      </a>
      <div className="grid grid-cols-3 grid-rows-3 [grid-template-areas:'._top_.''left_._right''._bottom_.']">
        {BUTTONS.map((b) => (
          <button
            key={b.station}
            type="button"
            aria-label={b.label}
            title={`${b.label} (${b.station})`}
            onClick={() => void jump(b.station)}
            style={{ gridArea: b.area }}
            className="grid size-11 place-items-center rounded-full text-ink-muted hover:bg-bg hover:text-cyan focus-visible:outline-2 focus-visible:outline-cyan"
          >
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
              {b.glyph}
            </svg>
          </button>
        ))}
      </div>
    </nav>
  )
}
