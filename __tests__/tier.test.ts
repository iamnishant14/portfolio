import { seeded } from '@/lib/seeded'
import { tierFor } from '@/lib/tier'

describe('tierFor', () => {
  const desktop = { webgl2: true, saveData: false, phone: false, memory: 8 }

  it('gives desktops the high tier', () => {
    expect(tierFor(desktop)).toBe('high')
  })

  it('turns 3D off without WebGL2 or with Save-Data', () => {
    expect(tierFor({ ...desktop, webgl2: false })).toBe('off')
    expect(tierFor({ ...desktop, saveData: true })).toBe('off')
  })

  it('gives phones the low tier, and off with 2 GB of memory or less', () => {
    expect(tierFor({ ...desktop, phone: true, memory: 4 })).toBe('low')
    expect(tierFor({ ...desktop, phone: true, memory: 2 })).toBe('off')
    expect(tierFor({ ...desktop, phone: true, memory: undefined })).toBe('low')
  })
})

describe('seeded', () => {
  it('gives the same first 5 values for the same seed', () => {
    const take = (seed: number) => {
      const r = seeded(seed)
      return Array.from({ length: 5 }, r)
    }
    expect(take(42)).toEqual(take(42))
  })
})
