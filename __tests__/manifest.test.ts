import { existsSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { frameUrl, validateManifest, type Manifest, type Orientation } from '@/lib/frames'
import { FIRST_VIEW_CAP, TOTAL_CAP, firstViewFrames } from '@/scripts/room/encode-lib'

const PUBLIC = join(__dirname, '..', 'public')
const ORIENTATIONS: Orientation[] = ['landscape', 'portrait']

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
    const firstBytes = firstViewFrames(stations).reduce((sum, i) => sum + size(o, i), 0)
    const allBytes = Array.from({ length: m[o].count }, (_, i) => size(o, i)).reduce(
      (a, b) => a + b,
      0,
    )
    expect(firstBytes).toBeLessThan(FIRST_VIEW_CAP)
    expect(allBytes).toBeLessThan(TOTAL_CAP)
  })
})
