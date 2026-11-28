import { fieldTier, pointCount } from '@/app/field/tier'
import { normalizeShape } from '@/app/field/fieldState'

describe('fieldTier', () => {
  const base = {
    webgl2: true,
    saveData: false,
    reducedMotion: false,
    width: 1280,
    coarsePointer: false,
  }

  it('returns full on capable desktop', () => {
    expect(fieldTier(base)).toBe('full')
    expect(pointCount('full')).toBe(2200)
  })

  it('returns light on phone-like viewports', () => {
    expect(fieldTier({ ...base, width: 390, coarsePointer: true })).toBe('light')
    expect(pointCount('light')).toBe(900)
  })

  it('returns off without WebGL2, save-data, reduced motion, or low memory', () => {
    expect(fieldTier({ ...base, webgl2: false })).toBe('off')
    expect(fieldTier({ ...base, saveData: true })).toBe('off')
    expect(fieldTier({ ...base, reducedMotion: true })).toBe('off')
    expect(fieldTier({ ...base, deviceMemory: 2 })).toBe('off')
    expect(pointCount('off')).toBe(0)
  })
})

describe('normalizeShape', () => {
  it('keeps Mix N morphs and maps extras to rings', () => {
    expect(normalizeShape('bars')).toBe('bars')
    expect(normalizeShape('rack')).toBe('rack')
    expect(normalizeShape('rings')).toBe('rings')
    expect(normalizeShape('planes')).toBe('rings')
    expect(normalizeShape('keys')).toBe('rings')
    expect(normalizeShape('nope')).toBe('rings')
  })
})
