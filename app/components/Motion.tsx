'use client'

import { useEffect } from 'react'

/**
 * Loads GSAP desk motion after hydration (own chunk).
 * Static HTML stays readable if this never runs.
 */
export function Motion() {
  useEffect(() => {
    let cancelled = false
    let cleanup: (() => void) | undefined

    void import('@/app/motion/startMotion').then(({ startMotion }) => {
      if (cancelled) return
      cleanup = startMotion()
    })

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [])

  return null
}
