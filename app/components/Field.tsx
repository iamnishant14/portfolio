'use client'

import dynamic from 'next/dynamic'
import { useSyncExternalStore } from 'react'
import type { FieldTier } from '@/app/field/tier'
import { readTierFromWindow } from '@/app/field/tier'

const FieldCanvas = dynamic(
  () => import('@/app/components/FieldCanvas').then((m) => m.FieldCanvas),
  { ssr: false },
)

function subscribe(onStoreChange: () => void) {
  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)')
  const mqPointer = window.matchMedia('(pointer: coarse)')
  mqReduce.addEventListener('change', onStoreChange)
  mqPointer.addEventListener('change', onStoreChange)
  window.addEventListener('resize', onStoreChange)
  return () => {
    mqReduce.removeEventListener('change', onStoreChange)
    mqPointer.removeEventListener('change', onStoreChange)
    window.removeEventListener('resize', onStoreChange)
  }
}

/**
 * Clipped Mix N radius field. Still wash until / unless the WebGL tier mounts.
 * Tier off never downloads the R3F chunk.
 */
export function Field() {
  const tier = useSyncExternalStore(subscribe, readTierFromWindow, () => 'off' as FieldTier)

  if (tier === 'off') {
    return (
      <div
        aria-hidden="true"
        className="field-still pointer-events-none fixed z-0"
        data-field="still"
      />
    )
  }

  return <FieldCanvas tier={tier} />
}
