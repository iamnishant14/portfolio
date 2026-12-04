import type { Point } from '@/lib/frames'
import type { Tier } from '@/lib/tier'

export const WARN = 'Live room unavailable, staying on frames:'

/** ?live=0 forces off, ?live=1 allows any tier but off, else only high. */
export function liveGate(tier: Tier, param: string | null): boolean {
  if (param === '0') return false
  if (param === '1') return tier !== 'off'
  return tier === 'high'
}

export function cameraTime(frame: number, count: number, duration: number): number {
  return (frame / (count - 1)) * duration
}

/** Vertical fov that keeps the frame covering a wider view. Degrees in and out. */
export function coverFov(vfovDeg: number, frameAspect: number, viewAspect: number): number {
  if (viewAspect <= frameAspect) return vfovDeg
  const half = (vfovDeg * Math.PI) / 360
  return (2 * Math.atan((Math.tan(half) * frameAspect) / viewAspect) * 180) / Math.PI
}

/** UV units 0..1, origin top-left. */
export type HitRect = { id: string; x: number; y: number; w: number; h: number }

/** Screen px per UV unit. Corners in TL, TR, BR, BL order. */
export function pxPerUv(corners: [Point, Point, Point, Point]): { u: number; v: number } {
  const d = (a: Point, b: Point) => Math.hypot(b[0] - a[0], b[1] - a[1])
  const [tl, tr, br, bl] = corners
  return { u: (d(tl, tr) + d(bl, br)) / 2, v: (d(tl, bl) + d(tr, br)) / 2 }
}

export function grow(rect: HitRect, scale: { u: number; v: number }, minPx = 24): HitRect {
  const w = Math.max(rect.w, minPx / scale.u)
  const h = Math.max(rect.h, minPx / scale.v)
  return { id: rect.id, x: rect.x + rect.w / 2 - w / 2, y: rect.y + rect.h / 2 - h / 2, w, h }
}

export function hitTest(
  u: number,
  v: number,
  rects: readonly HitRect[],
  scale: { u: number; v: number },
  minPx = 24,
): string | null {
  let best: string | null = null
  let bestD = Infinity
  for (const r of rects) {
    const g = grow(r, scale, minPx)
    if (u < g.x || u > g.x + g.w || v < g.y || v > g.y + g.h) continue
    const d = Math.hypot(u - (g.x + g.w / 2), v - (g.y + g.h / 2))
    if (d < bestD) {
      bestD = d
      best = g.id
    }
  }
  return best
}

export function episodeAt(elapsedMs: number, total: number, reduced: boolean): number {
  return reduced ? 0 : Math.floor(elapsedMs / 4000) % total
}
