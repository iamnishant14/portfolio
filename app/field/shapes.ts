import type { ProjectShape } from '@/content/types'

/**
 * Geometry for the 3D field. Pure functions with a seeded random source, so
 * every visit draws the same network and Jest can check the output.
 *
 * Units: the sphere has radius 2.6 around the origin. Every morph target
 * stays within roughly the same box, so the camera and layout never change
 * with the shape.
 */

export type FieldState = 'sphere' | ProjectShape | 'timeline' | 'cloud' | 'gather'

export const RADIUS = 2.6

type Rand = () => number
type Point = [number, number, number]

/** mulberry32: small, fast, good enough for scattering points. */
export function seeded(seed: number): Rand {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export interface Network {
  count: number
  /** Resting sphere positions, xyz per node. */
  sphere: Float32Array
  /** 0 to 1 per node. Drives twinkle, size, and hubs (seed above 0.985). */
  seeds: Float32Array
  /** Pairs of node indices. Each node links to its two nearest neighbours. */
  edges: Uint32Array
}

/**
 * Random points on a sphere, pushed in and out by a smooth bump so the
 * surface reads as a living network, not a wireframe globe. About 12% sit
 * on a sparse inner shell for depth.
 */
export function buildNetwork(count: number, rand: Rand = seeded(7)): Network {
  const sphere = new Float32Array(count * 3)
  const seeds = new Float32Array(count)
  const bump = (x: number, y: number, z: number) =>
    Math.sin(x * 1.7 + 1.3) * Math.sin(y * 2.1 + 0.4) * Math.sin(z * 1.9 + 2.2) * 0.22 +
    Math.sin(x * 4.3 + y * 3.1) * 0.05

  for (let i = 0; i < count; i++) {
    const u = rand() * 2 - 1
    const theta = rand() * Math.PI * 2
    const s = Math.sqrt(1 - u * u)
    const x = s * Math.cos(theta)
    const z = s * Math.sin(theta)
    const shell = rand() < 0.12 ? 0.82 + rand() * 0.12 : 1
    const r = RADIUS * shell * (1 + bump(x, u, z))
    sphere[i * 3] = x * r
    sphere[i * 3 + 1] = u * r
    sphere[i * 3 + 2] = z * r
    seeds[i] = rand()
  }

  return { count, sphere, seeds, edges: nearestEdges(sphere, count) }
}

/** Two nearest neighbours per node, found through a grid hash. */
function nearestEdges(pos: Float32Array, count: number): Uint32Array {
  const at = (i: number) => pos[i] ?? 0
  const cell = 0.35
  const offset = 64 // keeps cell coordinates positive for the numeric key
  const key = (cx: number, cy: number, cz: number) =>
    ((cx + offset) * 256 + (cy + offset)) * 256 + (cz + offset)
  const grid = new Map<number, number[]>()

  for (let i = 0; i < count; i++) {
    const k = key(
      Math.floor(at(i * 3) / cell),
      Math.floor(at(i * 3 + 1) / cell),
      Math.floor(at(i * 3 + 2) / cell),
    )
    const list = grid.get(k)
    if (list) list.push(i)
    else grid.set(k, [i])
  }

  const edges: number[] = []
  for (let i = 0; i < count; i++) {
    const x = at(i * 3)
    const y = at(i * 3 + 1)
    const z = at(i * 3 + 2)
    const cx = Math.floor(x / cell)
    const cy = Math.floor(y / cell)
    const cz = Math.floor(z / cell)
    let d1 = Infinity
    let d2 = Infinity
    let j1 = -1
    let j2 = -1
    for (let a = -1; a <= 1; a++)
      for (let b = -1; b <= 1; b++)
        for (let c = -1; c <= 1; c++) {
          const list = grid.get(key(cx + a, cy + b, cz + c))
          if (!list) continue
          for (const j of list) {
            if (j <= i) continue
            const d = (at(j * 3) - x) ** 2 + (at(j * 3 + 1) - y) ** 2 + (at(j * 3 + 2) - z) ** 2
            if (d < d1) {
              d2 = d1
              j2 = j1
              d1 = d
              j1 = j
            } else if (d < d2) {
              d2 = d
              j2 = j
            }
          }
        }
    if (j1 >= 0) edges.push(i, j1)
    if (j2 >= 0) edges.push(i, j2)
  }
  return Uint32Array.from(edges)
}

/** Fills a target array by asking `place` for each node's point. */
function shape(count: number, rand: Rand, place: (i: number, rand: Rand) => Point) {
  const out = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) out.set(place(i, rand), i * 3)
  return out
}

const jitter = (rand: Rand, amount: number) => (rand() - 0.5) * amount

/** A point on the outline of a w × h rectangle centred on (cx, cy). */
function onRect(rand: Rand, cx: number, cy: number, w: number, h: number): [number, number] {
  const t = rand() * 2 * (w + h)
  if (t < w) return [cx - w / 2 + t, cy - h / 2]
  if (t < w + h) return [cx + w / 2, cy - h / 2 + (t - w)]
  if (t < 2 * w + h) return [cx + w / 2 - (t - w - h), cy + h / 2]
  return [cx - w / 2, cy + h / 2 - (t - 2 * w - h)]
}

/** Bar heights for the `bars` shape. Fixed, so the chart reads the same each visit. */
const BARS = [1.6, 2.6, 2.0, 3.6, 3.0, 4.2, 3.4]

/**
 * Every state the field can take, as one position array per state.
 * Index i in each array belongs to node i, so the field morphs by moving
 * each node from one array's point to another's.
 */
export function buildTargets(network: Network, rand: Rand = seeded(11)) {
  const n = network.count

  const targets: Record<FieldState, Float32Array> = {
    sphere: network.sphere,

    // Three stacked layers: the agent's planning, tool and output planes.
    planes: shape(n, rand, (i, r) => {
      const layer = (i % 3) - 1
      return [jitter(r, 4.2), layer * 1.15 + jitter(r, 0.05), jitter(r, 4.2)]
    }),

    // Concentric rings, slightly apart in height.
    rings: shape(n, rand, (i, r) => {
      const ring = i % 3
      const radius = 1.05 + ring * 0.78 + jitter(r, 0.06)
      const a = r() * Math.PI * 2
      return [Math.cos(a) * radius, (ring - 1) * 0.22 + jitter(r, 0.05), Math.sin(a) * radius]
    }),

    // A bar chart, standing on y = -2.
    bars: shape(n, rand, (i, r) => {
      const bar = i % BARS.length
      const h = BARS[bar] ?? 2
      const x = -2.4 + bar * 0.8
      const face = r() < 0.5
      return [
        x + (face ? jitter(r, 0.5) : (r() < 0.5 ? -0.25 : 0.25) + jitter(r, 0.02)),
        -2 + r() * h,
        face ? (r() < 0.5 ? -0.25 : 0.25) + jitter(r, 0.02) : jitter(r, 0.5),
      ]
    }),

    // A server rack: ten unit slots inside a frame.
    rack: shape(n, rand, (i, r) => {
      if (i % 5 === 0) {
        const [x, y] = onRect(r, 0, 0, 2.6, 4.8)
        return [x, y, jitter(r, 1.4)]
      }
      const slot = i % 10
      const [x, y] = onRect(r, 0, -2.05 + slot * 0.455, 2.2, 0.3)
      return [x, y, 0.7 + jitter(r, 0.05)]
    }),

    // A keyboard: four rows of key outlines.
    keys: shape(n, rand, (i, r) => {
      const row = i % 4
      const col = Math.floor(i / 4) % 11
      const [x, y] = onRect(r, -2.5 + col * 0.5 + row * 0.12, 0.9 - row * 0.55, 0.4, 0.4)
      return [x, y, jitter(r, 0.04)]
    }),

    // Experience: one line with three lit role nodes on it.
    timeline: shape(n, rand, (i, r) => {
      if (i % 6 === 0) {
        const node = i % 3
        const a = r() * Math.PI * 2
        const u = r() * 2 - 1
        const s = Math.sqrt(1 - u * u) * 0.26 * Math.cbrt(r())
        return [-2.2 + node * 2.2 + Math.cos(a) * s, u * 0.26 * Math.cbrt(r()), Math.sin(a) * s]
      }
      return [-3.2 + r() * 6.4, jitter(r, 0.06), jitter(r, 0.06)]
    }),

    // Skills: a loose cloud that fills the view behind the cards.
    cloud: shape(n, rand, (_, r) => {
      const u = r() * 2 - 1
      const a = r() * Math.PI * 2
      const s = Math.sqrt(1 - u * u)
      const d = 3.6 * Math.cbrt(r())
      return [Math.cos(a) * s * d * 1.4, u * d, Math.sin(a) * s * d]
    }),

    // Contact: the network gathers into a tight halo behind the email button.
    gather: shape(n, rand, (_, r) => {
      const u = r() * 2 - 1
      const a = r() * Math.PI * 2
      const s = Math.sqrt(1 - u * u)
      const d = 0.55 + r() * 0.45
      return [Math.cos(a) * s * d * 1.15, u * d * 0.42, Math.sin(a) * s * d * 0.4]
    }),
  }

  return targets
}

/** Which state the field takes for a given scroll position. */
export function stateFor(section: string, shape: ProjectShape | null): FieldState {
  switch (section) {
    case 'work':
      return shape ?? 'sphere'
    case 'experience':
      return 'timeline'
    case 'skills':
      return 'cloud'
    case 'contact':
      return 'gather'
    default:
      return 'sphere'
  }
}
