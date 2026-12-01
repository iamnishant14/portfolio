import { existsSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { frameUrl, validateManifest, type Manifest, type Orientation } from '@/lib/frames'

const PUBLIC = join(__dirname, '..', 'public')
const ORIENTATIONS: Orientation[] = ['landscape', 'portrait']
const MB = 1024 * 1024

const manifest = (): Manifest =>
  JSON.parse(readFileSync(join(PUBLIC, 'room', 'manifest.json'), 'utf8')) as Manifest
const size = (o: Orientation, i: number) => statSync(join(PUBLIC, frameUrl(o, i))).size

describe('room manifest', () => {
  it('is valid', () => {
    expect(validateManifest(manifest())).toEqual([])
  })

  it.each(ORIENTATIONS)('has every %s frame on disk', (o) => {
    const m = manifest()
    const missing = Array.from({ length: m[o].count }, (_, i) => frameUrl(o, i)).filter(
      (url) => !existsSync(join(PUBLIC, url)),
    )
    expect(missing).toEqual([])
  })

  it.each(ORIENTATIONS)('keeps %s frames inside the weight budget', (o) => {
    const m = manifest()
    const stations = m.stations.map((s) => s.frame[o])
    // first view: every station frame plus the frames up to the second station
    const first = new Set([...stations, ...Array.from({ length: stations[1]! + 1 }, (_, i) => i)])
    const firstBytes = [...first].reduce((sum, i) => sum + size(o, i), 0)
    const allBytes = Array.from({ length: m[o].count }, (_, i) => size(o, i)).reduce(
      (a, b) => a + b,
      0,
    )
    expect(firstBytes).toBeLessThan(4.5 * MB)
    expect(allBytes).toBeLessThan(10 * MB)
  })
})
