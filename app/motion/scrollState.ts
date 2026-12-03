import type Lenis from 'lenis'

/**
 * Scroll position shared between the DOM motion layer and the 3D field.
 * ScrollTrigger writes it; the field reads it each frame (plan, step 6).
 * A plain mutable object, so reading it never re-renders React.
 */
export const scrollState = {
  /** 0 at the top of the page, 1 at the bottom. */
  progress: 0,
  /** The smooth-scroll instance while motion is allowed, so the room can jump. */
  lenis: null as Lenis | null,
}

export type ScrollState = typeof scrollState
