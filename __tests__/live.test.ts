import {
  WARN,
  cameraTime,
  coverFov,
  episodeAt,
  grow,
  hitTest,
  liveGate,
  pxPerUv,
  type HitRect,
} from '@/lib/live'
import type { Tier } from '@/lib/tier'

describe('liveGate', () => {
  const tiers: Tier[] = ['off', 'low', 'high']
  const want: Record<string, boolean[]> = {
    '0': [false, false, false],
    '1': [false, true, true],
    other: [false, false, true],
    null: [false, false, true],
  }
  for (const [p, exp] of Object.entries(want)) {
    tiers.forEach((t, i) =>
      it(`tier ${t} param ${p}`, () => {
        const param = p === 'null' ? null : p
        expect(liveGate(t, param)).toBe(exp[i])
      }),
    )
  }
})

it('cameraTime maps frame to seconds', () => {
  expect(cameraTime(0, 101, 10)).toBe(0)
  expect(cameraTime(50, 101, 10)).toBe(5)
  expect(cameraTime(100, 101, 10)).toBe(10)
})

describe('coverFov', () => {
  it('keeps fov at equal aspect', () => expect(coverFov(40, 1.5, 1.5)).toBe(40))
  it('keeps fov when narrower', () => expect(coverFov(40, 1.5, 1)).toBe(40))
  it('shrinks fov when wider', () => {
    const f = coverFov(40, 1.5, 3)
    const exp = (2 * Math.atan((Math.tan(Math.PI / 9) * 1.5) / 3) * 180) / Math.PI
    expect(f).toBeCloseTo(exp, 10)
    expect(f).toBeLessThan(40)
  })
})

it('pxPerUv averages opposite edges', () => {
  expect(
    pxPerUv([
      [0, 0],
      [100, 0],
      [100, 50],
      [0, 50],
    ]),
  ).toEqual({ u: 100, v: 50 })
  const s = pxPerUv([
    [0, 0],
    [90, 0],
    [100, 40],
    [0, 60],
  ])
  expect(s.u).toBeCloseTo((90 + Math.hypot(100, 20)) / 2)
  expect(s.v).toBeCloseTo((60 + Math.hypot(10, 40)) / 2)
})

describe('grow and hitTest', () => {
  const scale = { u: 1000, v: 500 }
  const tiny: HitRect = { id: 'tiny', x: 0.5, y: 0.5, w: 0.001, h: 0.001 }

  it('grows to 24 px, centred', () => {
    const g = grow(tiny, scale)
    expect(g.w * scale.u).toBeCloseTo(24)
    expect(g.h * scale.v).toBeCloseTo(24)
    expect(g.x + g.w / 2).toBeCloseTo(0.5005)
    expect(g.y + g.h / 2).toBeCloseTo(0.5005)
  })
  it('never shrinks a big rect', () => {
    const big: HitRect = { id: 'b', x: 0, y: 0, w: 0.5, h: 0.5 }
    expect(grow(big, scale)).toEqual(big)
  })
  it('tiny rect hittable only once grown', () => {
    expect(hitTest(0.51, 0.5005, [tiny], scale, 0)).toBeNull()
    expect(hitTest(0.51, 0.5005, [tiny], scale)).toBe('tiny')
    expect(hitTest(0.6, 0.5, [tiny], scale)).toBeNull()
  })
  it('overlap picks nearest centre', () => {
    const a: HitRect = { id: 'a', x: 0, y: 0, w: 0.6, h: 1 }
    const b: HitRect = { id: 'b', x: 0.4, y: 0, w: 0.6, h: 1 }
    expect(hitTest(0.45, 0.5, [a, b], scale)).toBe('a')
    expect(hitTest(0.55, 0.5, [a, b], scale)).toBe('b')
  })
})

describe('episodeAt', () => {
  it('steps every 4 s and wraps', () => {
    expect(episodeAt(0, 3, false)).toBe(0)
    expect(episodeAt(3999, 3, false)).toBe(0)
    expect(episodeAt(4000, 3, false)).toBe(1)
    expect(episodeAt(12000, 3, false)).toBe(0)
  })
  it('stays on 0 when reduced', () => expect(episodeAt(9000, 3, true)).toBe(0))
})

it('WARN text', () => expect(WARN).toBe('Live room unavailable, staying on frames:'))
