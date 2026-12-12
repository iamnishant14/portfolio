'use client'

import { person } from '@/content/site'
import { FACE_CHANNELS } from './channel'
import type { TvChannel } from './types'

type Props = {
  activeChannel: TvChannel | 'idle'
  onSelect: (channel: TvChannel) => void
}

const GLYPHS = {
  experience: (
    <svg className="ds-glyph" viewBox="0 0 24 24" aria-hidden>
      <path d="M12 4 L20 18 H4 Z" />
    </svg>
  ),
  projects: (
    <svg className="ds-glyph" viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r="7" />
    </svg>
  ),
  skills: (
    <svg className="ds-glyph" viewBox="0 0 24 24" aria-hidden>
      <rect x="5" y="5" width="14" height="14" rx="1" />
    </svg>
  ),
  contact: (
    <svg className="ds-glyph" viewBox="0 0 24 24" aria-hidden>
      <path d="M6 6 L18 18 M18 6 L6 18" />
    </svg>
  ),
} as const

const FACE_CLASS = {
  experience: 'ds-tri',
  projects: 'ds-cir',
  skills: 'ds-sqr',
  contact: 'ds-crs',
} as const

export function DualSense({ activeChannel, onSelect }: Props) {
  return (
    <nav id="dualsense" aria-label="DualSense. Face buttons change the room and the TV.">
      <ul className="ds-legend">
        <li>
          <span className="ds-swatch ds-swatch-tri" aria-hidden /> Experience <kbd>1</kbd>
        </li>
        <li>
          <span className="ds-swatch ds-swatch-cir" aria-hidden /> Projects <kbd>2</kbd>
        </li>
        <li>
          <span className="ds-swatch ds-swatch-sqr" aria-hidden /> Skills <kbd>3</kbd>
        </li>
        <li>
          <span className="ds-swatch ds-swatch-crs" aria-hidden /> Contact <kbd>4</kbd>
        </li>
      </ul>
      <div className="ds-wrap">
        <svg className="ds-body" viewBox="0 0 520 300" aria-hidden>
          <rect
            x="42"
            y="128"
            width="86"
            height="154"
            rx="43"
            transform="rotate(-11 85 205)"
            fill="#141414"
          />
          <rect
            x="392"
            y="128"
            width="86"
            height="154"
            rx="43"
            transform="rotate(11 435 205)"
            fill="#141414"
          />
          <path
            fill="#E8E6E3"
            d="M108 62c-38 0-64 22-70 62-4 28 8 50 40 58 18 4 38-2 54-14 10-8 28-18 56-20h144c28 2 46 12 56 20 16 12 36 18 54 14 32-8 44-30 40-58-6-40-32-62-70-62-24 0-44 12-58 30H166c-14-18-34-30-58-30Z"
          />
          <rect x="78" y="48" width="88" height="14" rx="6" fill="#D0CEC9" />
          <rect x="354" y="48" width="88" height="14" rx="6" fill="#D0CEC9" />
          <rect
            x="190"
            y="84"
            width="140"
            height="68"
            rx="14"
            fill="#F7F5F1"
            stroke="#C4C2BD"
            strokeWidth="1.5"
          />
          <rect x="184" y="94" width="5" height="48" rx="2.5" fill="#3FE0FF" />
          <rect x="331" y="94" width="5" height="48" rx="2.5" fill="#3FE0FF" />
          <circle cx="142" cy="142" r="28" fill="#1A1A1A" />
          <circle cx="142" cy="142" r="16" fill="#2A2A2A" />
          <circle cx="142" cy="142" r="3.5" fill="#555" />
          <g fill="#1A1A1A">
            <rect x="126" y="196" width="13" height="42" rx="3.5" />
            <rect x="111.5" y="210.5" width="42" height="13" rx="3.5" />
          </g>
          <circle cx="196" cy="122" r="4.5" fill="#1A1A1A" />
          <circle cx="324" cy="122" r="4.5" fill="#1A1A1A" />
          <rect x="248" y="160" width="24" height="8" rx="2" fill="#1A1A1A" />
          <circle cx="260" cy="182" r="8" fill="#222" />
          <circle cx="368" cy="196" r="28" fill="#1A1A1A" />
          <circle cx="368" cy="196" r="16" fill="#2A2A2A" />
          <circle cx="368" cy="196" r="3.5" fill="#555" />
        </svg>
        <div className="ds-faces">
          {FACE_CHANNELS.map(({ look, label }) => (
            <button
              key={look}
              type="button"
              className={`ds-face ${FACE_CLASS[look]}${activeChannel === look ? ' is-active' : ''}`}
              aria-label={label}
              onClick={() => onSelect(look)}
            >
              {GLYPHS[look]}
            </button>
          ))}
        </div>
      </div>
      <div className="ds-options">
        <a href={person.resume.href} download={person.resume.downloadName}>
          Options · résumé
        </a>
      </div>
    </nav>
  )
}
