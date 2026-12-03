// Checks the live-room 3D budget against the static export in out/. Run after `npm run build`.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { gzipSync } from 'node:zlib'
import { KB, MB, checkBudget, isThreeChunk } from './live-budget-lib.ts'

const root = join(import.meta.dirname, '..')
const out = join(root, 'out')
const chunkDir = join(out, '_next', 'static', 'chunks')

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : e.name.endsWith('.js') ? [join(dir, e.name)] : [],
  )

const chunks = walk(chunkDir).map((file) => {
  const buf = readFileSync(file)
  return {
    name: file.slice(out.length + 1),
    gzip: gzipSync(buf).length,
    three: isThreeChunk(buf.toString('utf8')),
  }
})

// Initial = script src plus preload/modulepreload hrefs, as paths relative to out/.
const html = readFileSync(join(out, 'index.html'), 'utf8')
const tags = html.match(/<(?:script|link)\b[^>]*>/g) ?? []
const initial = tags.flatMap((tag) => {
  if (/^<link/.test(tag) && !/rel="(?:modulepreload|preload)"/.test(tag)) return []
  const m = tag.match(/\b(?:src|href)="([^"]+)"/)
  return m ? [m[1].split(/[?#]/)[0].replace(/^\//, '')] : []
})

const glbBytes = statSync(join(root, 'public', 'room', 'room.glb')).size
const errors = checkBudget({ chunks, initial, glbBytes })
if (errors.length) {
  for (const e of errors) console.error(`live-budget: ${e}`)
  process.exit(1)
}
const total = chunks.filter((c) => c.three).reduce((n, c) => n + c.gzip, 0)
console.log(
  `live-budget: OK, live ${(total / KB).toFixed(1)} KB gzip, room.glb ${(glbBytes / MB).toFixed(1)} MB`,
)
