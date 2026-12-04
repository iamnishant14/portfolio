import {
  frameUrl,
  loadOrder,
  nearestLoaded,
  pickOrientation,
  validateManifest,
  type Manifest,
  type Quad,
} from '@/lib/frames'

describe('pickOrientation', () => {
  it('uses portrait only for tall viewports 900px wide or less', () => {
    expect(pickOrientation(390, 844)).toBe('portrait')
    expect(pickOrientation(800, 1000)).toBe('portrait')
    expect(pickOrientation(900, 1000)).toBe('portrait')
    expect(pickOrientation(1000, 1200)).toBe('landscape')
    expect(pickOrientation(1280, 800)).toBe('landscape')
    expect(pickOrientation(844, 390)).toBe('landscape')
  })
})

describe('frameUrl', () => {
  it('pads the index to four digits', () => {
    expect(frameUrl('portrait', 7)).toBe('/room/portrait/0007.webp')
    expect(frameUrl('landscape', 96)).toBe('/room/landscape/0096.webp')
  })
})

describe('loadOrder', () => {
  it('loads station frames first, then the rest in scroll order', () => {
    expect(loadOrder([0, 2, 4], 6, false)).toEqual([0, 2, 4, 1, 3, 5])
  })

  it('loads only station frames when asked', () => {
    expect(loadOrder([0, 2, 4], 6, true)).toEqual([0, 2, 4])
  })
})

describe('nearestLoaded', () => {
  it('returns the frame itself when loaded', () => {
    expect(nearestLoaded(5, new Set([2, 5, 7]))).toBe(5)
  })

  it('returns the closest loaded frame, lower on a tie', () => {
    expect(nearestLoaded(5, new Set([2, 7]))).toBe(7)
    expect(nearestLoaded(4, new Set([2, 6]))).toBe(2)
  })

  it('returns null when nothing is loaded', () => {
    expect(nearestLoaded(4, new Set())).toBeNull()
  })
})

describe('validateManifest', () => {
  const box = (x: number, y: number): Quad => [
    [x, y],
    [x + 100, y],
    [x + 100, y + 80],
    [x, y + 80],
  ]
  const valid = (): Manifest => ({
    landscape: { width: 1920, height: 1080, count: 97 },
    portrait: { width: 1080, height: 1920, count: 97 },
    stations: (['couch', 'tv', 'monitor', 'whiteboard', 'door'] as const).map((id, i) => ({
      id,
      frame: { landscape: i * 24, portrait: i * 24 },
      quad: { landscape: box(100, 100), portrait: box(100, 100) },
    })),
    credits: [],
  })

  it('accepts a valid manifest', () => {
    expect(validateManifest(valid())).toEqual([])
  })

  it('rejects station frames that do not rise', () => {
    const m = valid()
    m.stations[2]!.frame.portrait = 24
    const errors = validateManifest(m)
    expect(errors).toHaveLength(1)
    expect(errors[0]).toMatch(/monitor/)
  })

  it('rejects a station frame past the last frame', () => {
    const m = valid()
    m.stations[4]!.frame.landscape = 97
    const errors = validateManifest(m)
    expect(errors).toHaveLength(1)
    expect(errors[0]).toMatch(/door/)
  })

  it('rejects a quad corner outside the frame', () => {
    const m = valid()
    m.stations[1]!.quad.landscape = box(1850, 100)
    const errors = validateManifest(m)
    expect(errors).toHaveLength(1)
    expect(errors[0]).toMatch(/tv/)
  })

  it('rejects stations out of order', () => {
    const m = valid()
    m.stations[3]!.id = 'door'
    m.stations[4]!.id = 'whiteboard'
    expect(validateManifest(m).length).toBeGreaterThan(0)
    expect(validateManifest(m).join(' ')).toMatch(/whiteboard|door/)
  })

  it('rejects the wrong number of stations', () => {
    const m = valid()
    m.stations.pop()
    expect(validateManifest(m)).toHaveLength(1)
  })
})
