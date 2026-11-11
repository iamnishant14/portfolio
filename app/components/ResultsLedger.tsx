"use client"

import { useRef, useState } from 'react'
import { config } from '@/data/config'
import { impact } from '@/data/experience'
import CountUp from './CountUp'
import Reveal from './Reveal'

export default function ResultsLedger() {
  const ledgerRef = useRef<HTMLUListElement>(null)

  // Glassmorphism cursor-following glow on individual result cards (dashboard-style data visualization)
  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>, card: HTMLDivElement) => {
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    card.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <section id="results" aria-labelledby="results-title" className="no-print">
      <div className="mx-auto max-w-page px-5 pb-10 md:px-8 md:pb-16">
        <h2 id="results-title" className="label-mono">Measured results</h2>
        <ul ref={ledgerRef} className="results mt-3">
          {impact.map((item, index) => (
            <Reveal
              as="li"
              playOnLoad
              key={item.label}
              className={`panel result-card result-card--accent ${item.wide ? 'result-wide' : ''} ${item.wide || index === impact.length - 1 ? 'result-span' : ''}`}
            >
              <div
                className="h-full"
                onPointerMove={(e) => {
                  const card = e.currentTarget as HTMLDivElement
                  handleCardPointerMove(e, card)
                }}
              >
                <p className="label-mono">{item.label}</p>
                <p className="figure">
                  <CountUp text={item.change} count={item.count} />
                </p>
                <p className="note">{item.detail}</p>
                {/* A drawn scale, not a measurement, so it's never read out */}
                <div className="meter" aria-hidden="true">
                  {!item.single && (
                    <>
                      <span>Before</span>
                      <div className="track">
                        <div className="fill" style={{ '--to': `${item.before}%` } as React.CSSProperties} />
                      </div>
                    </>
                  )}
                  <span>{item.single ? 'Level' : 'After'}</span>
                  <div className="track">
                    <div className="fill fill-after" style={{ '--to': `${item.after}%`, '--from': `${item.before}%` } as React.CSSProperties} />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="mt-5 leading-normal text-muted md:hidden">{config.summary}</p>
      </div>
    </section>
  )
}
