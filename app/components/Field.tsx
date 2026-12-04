'use client'

import dynamic from 'next/dynamic'
import { catchError } from 'next/error'
import { useEffect, useState } from 'react'
import { detectTier, type FieldTier } from '../field/tier'

// three, React Three Fiber and postprocessing load in their own chunk, only
// on devices that get the live field.
const Scene = dynamic(() => import('../field/Scene'), { ssr: false })

/** Shows the hero's still glow again, even if the field had already drawn. */
function NoField() {
  useEffect(() => document.documentElement.removeAttribute('data-field'), [])
  return null
}

// The field is decoration, so a failed chunk or WebGL error must not take the page down.
const FieldBoundary = catchError(() => <NoField />)

/**
 * Mounts the 3D field behind the page once the browser is idle after
 * hydration. Devices that fail app/field/tier.ts keep the hero's still glow
 * and never download the 3D code. The canvas is decorative: aria-hidden,
 * no pointer events, behind all content.
 */
export function Field() {
  const [tier, setTier] = useState<Exclude<FieldTier, 'off'> | null>(null)

  useEffect(() => {
    const found = detectTier()
    if (found === 'off') return
    const start = () => setTier(found)
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(start, { timeout: 1500 })
      return () => cancelIdleCallback(id)
    }
    const id = setTimeout(start, 300)
    return () => clearTimeout(id)
  }, [])

  if (!tier) return null

  return (
    <FieldBoundary>
      <div aria-hidden="true" className="field-canvas pointer-events-none fixed inset-0 -z-10">
        <Scene tier={tier} />
      </div>
    </FieldBoundary>
  )
}
