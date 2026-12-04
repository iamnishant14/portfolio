// Encodes Blender PNG renders to WebP frames and swaps them into public/room.
// Usage: node scripts/room/encode.mjs [--from <dir>] [--debug]
import { spawnSync } from 'node:child_process'
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join, relative } from 'node:path'
import sharp from 'sharp'
import { QUALITIES, budget, budgetError, creditErrors, MB } from './encode-lib.ts'

const root = join(import.meta.dirname, '..', '..')
const args = process.argv.slice(2)
const debug = args.includes('--debug')
const fromIdx = args.indexOf('--from')
const from = join(root, fromIdx >= 0 ? args[fromIdx + 1] : 'blender/renders/room')
const ORIENTATIONS = ['landscape', 'portrait']
const name = (i) => `${String(i).padStart(4, '0')}.png`
const rel = (p) => relative(root, p)

function fail(errors) {
  for (const e of [errors].flat()) console.error(`encode: ${e}`)
  process.exit(1)
}

async function readJson(path) {
  try {
    return JSON.parse(await readFile(path, 'utf8'))
  } catch {
    return undefined
  }
}

const stationsPath = join(from, 'stations.json')
const stations = await readJson(stationsPath)
if (!stations) fail(`cannot read ${rel(stationsPath)}`)
const creditsPath = join(root, 'scripts/room/credits.json')
const credits = await readJson(creditsPath)
if (credits === undefined) fail(`cannot read ${rel(creditsPath)}`)
const errors = creditErrors(credits)

for (const o of ORIENTATIONS) {
  const { width, height, count } = stations[o]
  for (let i = 0; i < count; i++) {
    const p = join(from, o, name(i))
    if (!existsSync(p)) {
      errors.push(`missing ${rel(p)}`)
      continue
    }
    const m = await sharp(p).metadata()
    if (m.width !== width || m.height !== height)
      errors.push(`${rel(p)} is ${m.width}x${m.height}, expected ${width}x${height}`)
  }
}
if (errors.length) fail(errors)

const stationFrames = (o) => stations.stations.map((s) => s.frame[o])

if (debug) {
  const out = join(root, 'blender/debug')
  await rm(out, { recursive: true, force: true })
  for (const o of ORIENTATIONS) {
    await mkdir(join(out, o), { recursive: true })
    for (const s of stations.stations) {
      const { width, height } = stations[o]
      const points = s.quad[o].map((p) => p.join(',')).join(' ')
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><polygon points="${points}" fill="none" stroke="#5eead4" stroke-width="4" stroke-dasharray="16 10"/></svg>`
      const i = s.frame[o]
      await sharp(join(from, o, name(i)))
        .composite([{ input: Buffer.from(svg) }])
        .webp({ quality: 80 })
        .toFile(join(out, o, name(i).replace('.png', '.webp')))
    }
  }
  console.log(rel(out))
  process.exit(0)
}

const tmp = join(root, 'blender/.encode-tmp')
const backup = join(root, 'blender/.room-backup')
const pub = join(root, 'public/room')
await rm(tmp, { recursive: true, force: true })
for (const o of ORIENTATIONS) await mkdir(join(tmp, o), { recursive: true })

for (const o of ORIENTATIONS) {
  const paths = Array.from({ length: stations[o].count }, (_, i) => join(from, o, name(i)))
  let done
  let last
  for (const q of QUALITIES) {
    const buffers = await Promise.all(paths.map((p) => sharp(p).webp({ quality: q }).toBuffer()))
    last = budget(
      buffers.map((b) => b.length),
      stationFrames(o),
    )
    if (last.fits) {
      done = { q, buffers }
      break
    }
  }
  if (!done) {
    await rm(tmp, { recursive: true, force: true })
    fail(budgetError(o, last))
  }
  await Promise.all(
    done.buffers.map((b, i) => writeFile(join(tmp, o, name(i).replace('.png', '.webp')), b)),
  )
  console.log(
    `${o}: quality ${done.q}, first view ${(last.firstView / MB).toFixed(1)} MB, total ${(last.total / MB).toFixed(1)} MB`,
  )
}

await writeFile(
  join(tmp, 'manifest.json'),
  JSON.stringify({ ...stations, credits }, null, 2) + '\n',
)

await rm(backup, { recursive: true, force: true })
await rename(pub, backup)
await rename(tmp, pub)

const test = spawnSync('npx', ['jest', '__tests__/manifest.test.ts'], {
  cwd: root,
  stdio: 'inherit',
})
if (test.status !== 0) {
  await rm(pub, { recursive: true, force: true })
  await rename(backup, pub)
  fail('manifest test failed; public/room restored')
}
await rm(backup, { recursive: true, force: true })
console.log('encode: wrote public/room')
