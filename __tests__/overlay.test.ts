import type { Point, Quad } from '@/lib/frames'
import {
  applyMatrix,
  coverFit,
  minTextScale,
  projectQuad,
  quadMatrix,
  toMatrix3d,
} from '@/lib/overlay'

describe('coverFit', () => {
  it('fills the view, centred, cropping the overflow', () => {
    expect(coverFit(1920, 1080, 1920, 1080)).toEqual({ scale: 1, x: 0, y: 0 })
    // taller view crops the sides
    expect(coverFit(1920, 1080, 960, 1080)).toEqual({ scale: 1, x: -480, y: 0 })
    // wider view crops top and bottom
    expect(coverFit(1080, 1920, 1080, 960)).toEqual({ scale: 1, x: 0, y: -480 })
    expect(coverFit(1920, 1080, 960, 540)).toEqual({ scale: 0.5, x: 0, y: 0 })
  })
})

describe('projectQuad', () => {
  it('moves frame pixels into view pixels', () => {
    const q: Quad = [
      [0, 0],
      [100, 0],
      [100, 50],
      [0, 50],
    ]
    expect(projectQuad(q, { scale: 2, x: -10, y: 5 })).toEqual([
      [-10, 5],
      [190, 5],
      [190, 105],
      [-10, 105],
    ])
  })
})

describe('quadMatrix', () => {
  const q: Quad = [
    [100, 50],
    [500, 80],
    [480, 400],
    [120, 360],
  ]

  it('maps the box corners onto the quad corners', () => {
    const m = quadMatrix(800, 600, q)
    expect(m).toHaveLength(16)
    const corners: Point[] = [
      [0, 0],
      [800, 0],
      [800, 600],
      [0, 600],
    ]
    corners.forEach((c, i) => {
      const [x, y] = applyMatrix(m, ...c)
      expect(Math.abs(x - q[i]![0])).toBeLessThan(0.5)
      expect(Math.abs(y - q[i]![1])).toBeLessThan(0.5)
    })
  })

  it('prints as a CSS matrix3d', () => {
    expect(toMatrix3d(quadMatrix(800, 600, q))).toMatch(
      /^matrix3d\((-?[\d.e-]+, ){15}-?[\d.e-]+\)$/,
    )
  })
})

describe('minTextScale', () => {
  it('is the shortest projected edge over its box edge', () => {
    const half: Quad = [
      [0, 0],
      [200, 0],
      [200, 150],
      [0, 150],
    ]
    expect(minTextScale(400, 300, half)).toBeCloseTo(0.5)
  })
})
