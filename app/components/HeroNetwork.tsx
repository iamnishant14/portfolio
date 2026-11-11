"use client"

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { NetworkState } from './NetworkCanvas'

const NetworkCanvas = dynamic(() => import('./NetworkCanvas'), { ssr: false })

const LEGEND: { state: NetworkState; label: string }[] = [
  { state: 'idle', label: 'Normal traffic' },
  { state: 'found', label: 'Problem found' },
  { state: 'trace', label: 'Root cause traced' },
  { state: 'heal', label: 'Back to healthy' },
]

export default function HeroNetwork({ fallback, children }: { fallback: React.ReactNode; children: React.ReactNode }) {
  const [load, setLoad] = useState(false)
  const [networkState, setState] = useState<NetworkState | null>(null)
  const reduced = useReducedMotion()
  const state = reduced ? null : networkState

  // Waits for an idle moment, so the network never competes with the first paint
  useEffect(() => {
    if (reduced) return
    const start = () => setLoad(true)
    if (window.requestIdleCallback) {
      const id = window.requestIdleCallback(start, { timeout: 2000 })
      return () => window.cancelIdleCallback(id)
    }
    const id = window.setTimeout(start, 200)
    return () => window.clearTimeout(id)
  }, [reduced])

  useEffect(() => {
    const word = document.getElementById('w-problems')
    word?.classList.toggle('is-alert', state === 'found' || state === 'trace')
    word?.classList.toggle('is-heal', state === 'heal')
  }, [state])

  return (
    <section className="relative overflow-hidden">
      {!state && fallback}
      {load && !reduced && <NetworkCanvas onState={setState} />}
      <div className="relative mx-auto max-w-page px-5 pb-8 pt-8 md:px-8 md:pb-10 md:pt-12">
        {children}
        {/* Hidden until the network runs, keeping its space so nothing shifts */}
        <div className={`legend settle [--settle-delay:160ms] no-print ${state ? '' : 'invisible'}`} aria-hidden="true">
          {LEGEND.map((item) => (
            <span
              key={item.state}
              className={`${(state ?? 'idle') === item.state ? 'on' : ''} ${item.state === 'found' || item.state === 'trace' ? 'warn' : ''}`}
            >
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
