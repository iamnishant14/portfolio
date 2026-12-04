/** Scroll order of the room. Manifest stations must follow it. */
export const STATIONS = ['couch', 'tv', 'monitor', 'whiteboard', 'door'] as const

/** Relative lengths: a hold rests on a station, a transition runs to the next one. */
export type Track = { hold: number; transition: number }
export const TRACK: Track = { hold: 1, transition: 1.5 }

export type FramePosition = {
  frame: number
  /** Station index while holding, null mid-transition. */
  station: number | null
  /** Overlay opacity, 0..1. */
  fade: number
}

/** Share of a transition at each end where the overlay fades. */
const FADE = 0.15

export function trackLength(track: Track, n: number): number {
  return n * track.hold + (n - 1) * track.transition
}

/** Where scroll progress 0..1 lands: which frame, which station, how visible the overlay is. */
export function frameAt(progress: number, frames: readonly number[], track: Track): FramePosition {
  const pos = place(progress, frames, track)
  return { ...pos, frame: Math.round(pos.frame) }
}

/** Same as frameAt's frame, unrounded: the live camera samples between frames. */
export function cameraFrameAt(progress: number, frames: readonly number[], track: Track): number {
  return place(progress, frames, track).frame
}

function place(progress: number, frames: readonly number[], track: Track): FramePosition {
  const n = frames.length
  const { hold, transition } = track
  const u = Math.min(Math.max(progress, 0), 1) * trackLength(track, n)
  const i = Math.floor(u / (hold + transition))
  if (i >= n - 1) return { frame: frames[n - 1]!, station: n - 1, fade: 1 }
  const r = u - i * (hold + transition)
  if (r <= hold) return { frame: frames[i]!, station: i, fade: 1 }
  const s = (r - hold) / transition
  const frame = frames[i]! + s * (frames[i + 1]! - frames[i]!)
  const fade = s < FADE ? 1 - s / FADE : s > 1 - FADE ? (s - (1 - FADE)) / FADE : 0
  return { frame, station: null, fade }
}

/** Progress at the middle of station i's hold. */
export function progressFor(i: number, n: number, track: Track): number {
  return (i * (track.hold + track.transition) + track.hold / 2) / trackLength(track, n)
}

export function nearestStation(progress: number, n: number, track: Track): number {
  let best = 0
  for (let i = 1; i < n; i++) {
    const d = Math.abs(progressFor(i, n, track) - progress)
    if (d < Math.abs(progressFor(best, n, track) - progress)) best = i
  }
  return best
}
