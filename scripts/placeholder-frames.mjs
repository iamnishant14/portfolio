// Writes placeholder room frames and public/room/manifest.json for both orientations.
// Each frame shows its number and the nearest station; station frames also outline
// the station's quad, so overlay alignment can be checked by eye.
// Real Blender renders replace public/room wholesale; no code changes.
import { mkdir, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

const OUT = join(import.meta.dirname, '..', 'public', 'room')
const COUNT = 97
const STATION_FRAMES = [0, 24, 48, 72, 96]
const IDS = ['couch', 'tv', 'monitor', 'whiteboard', 'door']

// Hand-placed quads: top-left, top-right, bottom-right, bottom-left, in frame pixels.
const QUADS = {
  landscape: {
    couch: [
      [160, 640],
      [760, 640],
      [760, 960],
      [160, 960],
    ],
    tv: [
      [720, 260],
      [1200, 260],
      [1200, 530],
      [720, 530],
    ],
    monitor: [
      [1340, 380],
      [1760, 400],
      [1760, 660],
      [1340, 680],
    ],
    whiteboard: [
      [120, 180],
      [560, 240],
      [560, 620],
      [120, 700],
    ],
    door: [
      [1560, 120],
      [1840, 80],
      [1840, 1000],
      [1560, 960],
    ],
  },
  portrait: {
    couch: [
      [80, 1200],
      [700, 1200],
      [700, 1600],
      [80, 1600],
    ],
    tv: [
      [190, 500],
      [890, 500],
      [890, 900],
      [190, 900],
    ],
    monitor: [
      [560, 800],
      [1000, 820],
      [1000, 1140],
      [560, 1160],
    ],
    whiteboard: [
      [60, 400],
      [520, 480],
      [520, 1100],
      [60, 1200],
    ],
    door: [
      [640, 300],
      [1020, 240],
      [1020, 1700],
      [640, 1640],
    ],
  },
}
const SIZES = { landscape: [1920, 1080], portrait: [1080, 1920] }

const nearest = (i) =>
  STATION_FRAMES.reduce(
    (best, f, s) => (Math.abs(f - i) < Math.abs(STATION_FRAMES[best] - i) ? s : best),
    0,
  )

function svg(o, i) {
  const [w, h] = SIZES[o]
  const s = nearest(i)
  const atStation = STATION_FRAMES[s] === i
  const hue = 200 + (i / (COUNT - 1)) * 120
  const quad = atStation
    ? `<polygon points="${QUADS[o][IDS[s]].map((p) => p.join(',')).join(' ')}"
        fill="none" stroke="#5eead4" stroke-width="4" stroke-dasharray="16 10"/>`
    : ''
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="hsl(${hue},35%,14%)"/>
      <stop offset="1" stop-color="hsl(${hue + 40},30%,6%)"/>
    </linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    ${quad}
    <text x="50%" y="48%" text-anchor="middle" font-family="Helvetica, Arial, sans-serif"
      font-size="${Math.round(w / 6)}" font-weight="700" fill="#e2e8f0">${String(i).padStart(4, '0')}</text>
    <text x="50%" y="58%" text-anchor="middle" font-family="Helvetica, Arial, sans-serif"
      font-size="${Math.round(w / 24)}" fill="#94a3b8">${atStation ? '● ' : ''}${IDS[s]}</text>
  </svg>`
}

await rm(OUT, { recursive: true, force: true })
for (const o of Object.keys(SIZES)) {
  await mkdir(join(OUT, o), { recursive: true })
  await Promise.all(
    Array.from({ length: COUNT }, (_, i) =>
      sharp(Buffer.from(svg(o, i)))
        .webp({ quality: 60 })
        .toFile(join(OUT, o, `${String(i).padStart(4, '0')}.webp`)),
    ),
  )
}

const manifest = {
  landscape: { width: 1920, height: 1080, count: COUNT },
  portrait: { width: 1080, height: 1920, count: COUNT },
  stations: IDS.map((id, s) => ({
    id,
    frame: { landscape: STATION_FRAMES[s], portrait: STATION_FRAMES[s] },
    quad: { landscape: QUADS.landscape[id], portrait: QUADS.portrait[id] },
  })),
  credits: [],
}
await writeFile(join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n')
console.log(`wrote ${COUNT} frames x 2 orientations and manifest.json to public/room`)
