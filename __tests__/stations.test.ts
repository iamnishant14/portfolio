import {
  STATIONS,
  cameraFrameAt,
  frameAt,
  nearestStation,
  progressFor,
  trackLength,
} from '@/lib/stations'

const T = { hold: 1, transition: 1 }
const F = [0, 24, 48, 72, 96]

describe('track', () => {
  it('lists the five stations in scroll order', () => {
    expect(STATIONS).toEqual(['couch', 'tv', 'monitor', 'whiteboard', 'door'])
  })

  it('is n holds plus n - 1 transitions long', () => {
    expect(trackLength(T, 5)).toBe(9)
    expect(trackLength({ hold: 2, transition: 3 }, 5)).toBe(22)
  })
})

describe('frameAt', () => {
  it('rests on the station frame inside a hold', () => {
    expect(frameAt(0.5 / 9, F, T)).toEqual({ frame: 0, station: 0, fade: 1 })
    expect(frameAt(4.5 / 9, F, T)).toEqual({ frame: 48, station: 2, fade: 1 })
  })

  it('runs between station frames in a transition, overlay faded out', () => {
    expect(frameAt(1.5 / 9, F, T)).toEqual({ frame: 12, station: null, fade: 0 })
    expect(frameAt(7.5 / 9, F, T)).toEqual({ frame: 84, station: null, fade: 0 })
  })

  it('fades the overlay in and out at the ends of a transition', () => {
    const start = frameAt(1.05 / 9, F, T).fade
    const end = frameAt(1.95 / 9, F, T).fade
    expect(start).toBeGreaterThan(0)
    expect(start).toBeLessThan(1)
    expect(end).toBeGreaterThan(0)
    expect(end).toBeLessThan(1)
  })

  it('clamps progress outside 0..1', () => {
    expect(frameAt(-1, F, T)).toEqual({ frame: 0, station: 0, fade: 1 })
    expect(frameAt(2, F, T)).toEqual({ frame: 96, station: 4, fade: 1 })
    expect(frameAt(1, F, T)).toEqual({ frame: 96, station: 4, fade: 1 })
  })
})

describe('progressFor and nearestStation', () => {
  it('puts a station at the middle of its hold', () => {
    expect(progressFor(0, 5, T)).toBeCloseTo(0.5 / 9)
    expect(progressFor(2, 5, T)).toBeCloseTo(4.5 / 9)
    expect(frameAt(progressFor(3, 5, T), F, T).station).toBe(3)
  })

  it('picks the station whose hold middle is closest', () => {
    expect(nearestStation(1.4 / 9, 5, T)).toBe(0)
    expect(nearestStation(1.6 / 9, 5, T)).toBe(1)
    expect(nearestStation(1, 5, T)).toBe(4)
  })
})

describe('cameraFrameAt', () => {
  it('is unrounded mid-transition', () => {
    const p = 1.3 / 9
    const f = cameraFrameAt(p, F, T)
    expect(f).toBeCloseTo(24 * 0.3)
    expect(Number.isInteger(f)).toBe(false)
    expect(frameAt(p, F, T).frame).toBe(Math.round(f))
  })
  it('equals the station frame at a hold', () => {
    expect(cameraFrameAt(4.5 / 9, F, T)).toBe(48)
    expect(cameraFrameAt(1, F, T)).toBe(96)
  })
})
