import { STATIONS } from '@/lib/stations'

export type Orientation = 'landscape' | 'portrait'
export type Point = [number, number]
/** Corners in frame pixels: top-left, top-right, bottom-right, bottom-left. */
export type Quad = [Point, Point, Point, Point]
export type StationId = (typeof STATIONS)[number]

export type FrameSet = { width: number; height: number; count: number }
export type ManifestStation = {
  id: StationId
  frame: Record<Orientation, number>
  quad: Record<Orientation, Quad>
}
export type Credit = { title: string; author: string; license: string; url: string }
export type Manifest = Record<Orientation, FrameSet> & {
  stations: ManifestStation[]
  credits: Credit[]
}

const ORIENTATIONS: Orientation[] = ['landscape', 'portrait']

/** Portrait frames only for tall viewports 900px wide or less. */
export function pickOrientation(width: number, height: number): Orientation {
  return width <= 900 && height > width ? 'portrait' : 'landscape'
}

export function frameUrl(orientation: Orientation, index: number): string {
  return `/room/${orientation}/${String(index).padStart(4, '0')}.webp`
}

/** Station frames first, so every station shows early; then the rest in scroll order. */
export function loadOrder(stationFrames: number[], count: number, stationsOnly: boolean): number[] {
  const first = [...new Set(stationFrames)].filter((f) => f >= 0 && f < count)
  if (stationsOnly) return first
  const seen = new Set(first)
  const rest = Array.from({ length: count }, (_, i) => i).filter((i) => !seen.has(i))
  return [...first, ...rest]
}

/** Closest loaded frame to `index`; the lower one wins a tie. */
export function nearestLoaded(index: number, loaded: ReadonlySet<number>): number | null {
  if (loaded.size === 0) return null
  for (let d = 0; ; d++) {
    if (loaded.has(index - d)) return index - d
    if (loaded.has(index + d)) return index + d
  }
}

/** Every problem in the manifest, each naming the station it is about. Empty means valid. */
export function validateManifest(m: Manifest): string[] {
  if (m.stations.length !== STATIONS.length) {
    return [`expected ${STATIONS.length} stations, got ${m.stations.length}`]
  }
  const errors: string[] = []
  m.stations.forEach((s, i) => {
    if (s.id !== STATIONS[i]) errors.push(`station ${i} is ${s.id}, expected ${STATIONS[i]}`)
  })
  for (const o of ORIENTATIONS) {
    const { width, height, count } = m[o]
    m.stations.forEach((s, i) => {
      const f = s.frame[o]
      if (!Number.isInteger(f) || f < 0 || f >= count) {
        errors.push(`${s.id} ${o} frame ${f} is outside 0..${count - 1}`)
      } else if (i > 0 && f <= m.stations[i - 1]!.frame[o]) {
        errors.push(`${s.id} ${o} frame ${f} does not come after ${m.stations[i - 1]!.id}`)
      }
      if (s.quad[o].some(([x, y]) => x < 0 || x > width || y < 0 || y > height)) {
        errors.push(`${s.id} ${o} quad has a corner outside ${width}x${height}`)
      }
    })
  }
  return errors
}
