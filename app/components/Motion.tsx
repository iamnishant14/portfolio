'use client'

import { useEffect } from 'react'

/**
 * Loads the motion layer (GSAP, ScrollTrigger, SplitText, Lenis) after
 * hydration, in its own chunk, so it stays off the critical path. Renders
 * nothing. See app/motion/startMotion.ts.
 */
export function Motion() {
  useEffect(() => {
    let stop: (() => void) | undefined
    let live = true

    import('../motion/startMotion').then(({ startMotion }) => {
      if (live) stop = startMotion()
    })

    return () => {
      live = false
      stop?.()
    }
  }, [])

  return null
}
