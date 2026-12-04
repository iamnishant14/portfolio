'use client'

import { useEffect } from 'react'
import { Couch } from './stations/Couch'
import { Door } from './stations/Door'
import { Monitor } from './stations/Monitor'
import { Tv } from './stations/Tv'
import { Whiteboard } from './stations/Whiteboard'
import { LiveGate } from './live/LiveGate'

/**
 * The room's scroll track. Server HTML is one screen showing frame 0, so it works
 * without JavaScript; startRoom (loaded after hydration, in its own chunk) stretches
 * the track and scrubs the frames on the canvas.
 */
export function Room() {
  useEffect(() => {
    let stop: (() => void) | undefined
    let live = true

    import('./startRoom').then(({ startRoom }) => {
      if (live) stop = startRoom()
    })

    return () => {
      live = false
      stop?.()
    }
  }, [])

  return (
    <section id="room" aria-label="Nishant's room" className="relative h-screen">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        {/* media query mirrors pickOrientation: portrait frames only up to 900px wide */}
        <picture>
          <source
            media="(max-width: 900px) and (orientation: portrait)"
            srcSet="/room/portrait/0000.webp"
          />
          <img
            className="absolute inset-0 h-full w-full object-cover"
            src="/room/landscape/0000.webp"
            alt=""
            fetchPriority="high"
          />
        </picture>
        <canvas aria-hidden="true" className="absolute inset-0 h-full w-full" />
        <div data-live aria-hidden="true" className="absolute inset-0">
          <LiveGate />
        </div>
        <div data-overlays className="absolute inset-0">
          <Couch />
          <Tv />
          <Monitor />
          <Whiteboard />
          <Door />
        </div>
      </div>
    </section>
  )
}
