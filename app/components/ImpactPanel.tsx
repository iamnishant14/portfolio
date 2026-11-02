"use client"

import { motion } from 'framer-motion'
import { impact } from '@/data/experience'

export default function ImpactPanel() {
  return (
    <div className="rounded-2xl border border-line bg-surface p-5 md:p-7">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="label-mono">Measured impact</h2>
        <p className="font-mono text-xs text-muted">shorter is better</p>
      </div>
      <ul className="mt-6 space-y-5">
        {impact.map((item, index) => (
          <li key={item.label}>
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm font-medium">{item.label}</span>
              <span className="whitespace-nowrap font-mono text-sm font-semibold text-accent">{item.change}</span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-raised" aria-hidden>
              <motion.div
                className="bar-fill h-full origin-left rounded-full bg-accent"
                style={{ width: `${item.remaining}%` }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.3 + index * 0.1, ease: 'easeOut' }}
              />
            </div>
            <p className="mt-1.5 text-xs text-muted">{item.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
