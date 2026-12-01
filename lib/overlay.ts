import type { Point, Quad } from '@/lib/frames'

/** Frame-to-view transform: view = frame * scale + (x, y). */
export type Cover = { scale: number; x: number; y: number }

/** Like CSS `object-fit: cover`: fills the view, centred, crops the overflow. */
export function coverFit(frameW: number, frameH: number, viewW: number, viewH: number): Cover {
  const scale = Math.max(viewW / frameW, viewH / frameH)
  return { scale, x: (viewW - frameW * scale) / 2, y: (viewH - frameH * scale) / 2 }
}

export function projectQuad(q: Quad, c: Cover): Quad {
  return q.map(([x, y]) => [x * c.scale + c.x, y * c.scale + c.y]) as Quad
}

/**
 * Column-major CSS `matrix3d` that maps box corners (0,0) (w,0) (w,h) (0,h) onto `q`.
 * Unit square to quad by Heckbert's closed form, pre-scaled by 1/w, 1/h.
 * Apply with `transform-origin: 0 0`.
 */
export function quadMatrix(boxW: number, boxH: number, q: Quad): number[] {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q
  const sx = x0 - x1 + x2 - x3
  const sy = y0 - y1 + y2 - y3
  const dx1 = x1 - x2
  const dx2 = x3 - x2
  const dy1 = y1 - y2
  const dy2 = y3 - y2
  const den = dx1 * dy2 - dx2 * dy1
  const g = (sx * dy2 - dx2 * sy) / den
  const h = (dx1 * sy - sx * dy1) / den
  const a = x1 - x0 + g * x1
  const b = x3 - x0 + h * x3
  const d = y1 - y0 + g * y1
  const e = y3 - y0 + h * y3
  return [
    a / boxW,
    d / boxW,
    0,
    g / boxW,
    b / boxH,
    e / boxH,
    0,
    h / boxH,
    0,
    0,
    1,
    0,
    x0,
    y0,
    0,
    1,
  ]
}

export function toMatrix3d(m: number[]): string {
  // rounding turns float noise like 1e-17 into 0, so tiny values never print as exponents
  return `matrix3d(${m.map((n) => String(+n.toFixed(9))).join(', ')})`
}

/** Maps (x, y) through `m` with the homogeneous divide. */
export function applyMatrix(m: number[], x: number, y: number): Point {
  const w = m[3]! * x + m[7]! * y + m[15]!
  return [(m[0]! * x + m[4]! * y + m[12]!) / w, (m[1]! * x + m[5]! * y + m[13]!) / w]
}

/** Smallest shrink any box edge gets on screen; text below a readable size needs a fallback. */
export function minTextScale(boxW: number, boxH: number, q: Quad): number {
  const len = (p: Point, r: Point) => Math.hypot(r[0] - p[0], r[1] - p[1])
  const [p0, p1, p2, p3] = q
  return Math.min(len(p0, p1) / boxW, len(p3, p2) / boxW, len(p1, p2) / boxH, len(p0, p3) / boxH)
}
