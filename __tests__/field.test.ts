import { buildNetwork, buildTargets, RADIUS, stateFor } from '@/app/field/shapes'
import { fieldTier, TIERS } from '@/app/field/tier'

describe('fieldTier', () => {
  const desktop = { webgl2: true, saveData: false, phone: false, memory: 8 }

  it('gives desktops the high tier', () => {
    expect(fieldTier(desktop)).toBe('high')
  })

  it('turns the field off without WebGL2 or with Save-Data', () => {
    expect(fieldTier({ ...desktop, webgl2: false })).toBe('off')
    expect(fieldTier({ ...desktop, saveData: true })).toBe('off')
  })

  it('gives phones the low tier, and off with 2 GB of memory or less', () => {
    expect(fieldTier({ ...desktop, phone: true, memory: 4 })).toBe('low')
    expect(fieldTier({ ...desktop, phone: true, memory: 2 })).toBe('off')
    // Safari and Firefox do not report memory. iPhones must still get the field.
    expect(fieldTier({ ...desktop, phone: true, memory: undefined })).toBe('low')
  })

  it('keeps phones lighter than desktops', () => {
    expect(TIERS.low.nodes).toBeLessThan(TIERS.high.nodes)
    expect(TIERS.low.bloom).toBe(false)
  })
})

describe('stateFor', () => {
  it('maps sections to field states', () => {
    expect(stateFor('hero', null)).toBe('sphere')
    expect(stateFor('work', 'rings')).toBe('rings')
    expect(stateFor('work', null)).toBe('sphere')
    expect(stateFor('experience', null)).toBe('timeline')
    expect(stateFor('skills', null)).toBe('cloud')
    expect(stateFor('contact', null)).toBe('gather')
  })
})

describe('network geometry', () => {
  const network = buildNetwork(1500)
  const targets = buildTargets(network)

  it('is the same on every build', () => {
    expect(buildNetwork(1500).sphere).toEqual(network.sphere)
  })

  it('gives every state one point per node, all finite', () => {
    for (const positions of Object.values(targets)) {
      expect(positions).toHaveLength(1500 * 3)
      expect(positions.every(Number.isFinite)).toBe(true)
    }
  })

  it('keeps the sphere near its radius', () => {
    for (let i = 0; i < network.count; i++) {
      const r = Math.hypot(
        network.sphere[i * 3] ?? 0,
        network.sphere[i * 3 + 1] ?? 0,
        network.sphere[i * 3 + 2] ?? 0,
      )
      expect(r).toBeLessThan(RADIUS * 1.35)
      expect(r).toBeGreaterThan(RADIUS * 0.55)
    }
  })

  it('links nodes to valid neighbours', () => {
    expect(network.edges.length % 2).toBe(0)
    expect(network.edges.length).toBeGreaterThan(network.count)
    expect(network.edges.every((n) => n < network.count)).toBe(true)
  })
})
