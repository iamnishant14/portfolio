/**
 * Stage 4 caps: page JS before live ≤ 240 KB gzip; live JS ≤ 350 KB gzip.
 * Run after `npm run build`. Requires `out/`.
 */
import { gzipSync } from 'node:zlib'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const out = path.join(root, 'out')
const PAGE_CAP = 240 * 1024
const LIVE_CAP = 350 * 1024

/** Live bundle markers (file content, not bare `three` / `fiber`). */
const LIVE_MARKERS = [
  'three/',
  '@react-three/fiber',
  '@react-three/postprocessing',
  'postprocessing',
  'GLTFLoader',
  'DRACOLoader',
  'MeshoptDecoder',
  'KTX2Loader',
]

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const file = path.join(dir, name)
    return statSync(file).isDirectory() ? walk(file) : [file]
  })
}

function gzipLen(buf) {
  return gzipSync(buf).length
}

function isLiveJs(file) {
  if (!file.endsWith('.js')) return false
  const text = readFileSync(file, 'utf8')
  return LIVE_MARKERS.some((marker) => text.includes(marker))
}

if (!existsSync(out)) {
  console.error('out/ missing. Run npm run build first.')
  process.exit(1)
}

const js = walk(out).filter((f) => f.endsWith('.js'))
const liveFiles = js.filter(isLiveJs)
const liveBytes = liveFiles.reduce((sum, f) => sum + gzipLen(readFileSync(f)), 0)

const html = readFileSync(path.join(out, 'index.html'), 'utf8')
const pageHrefs = [...html.matchAll(/(?:src|href)="([^"]+\.js)"/g)].map((m) => m[1])
let pageBytes = 0
for (const href of pageHrefs) {
  const file = path.join(out, href.replace(/^\//, ''))
  if (existsSync(file) && !liveFiles.includes(file)) pageBytes += gzipLen(readFileSync(file))
}

const kb = (n) => `${(n / 1024).toFixed(1)} KB gzip`
console.log(`page JS: ${kb(pageBytes)} (cap ${kb(PAGE_CAP)})`)
console.log(`live JS: ${kb(liveBytes)} (cap ${kb(LIVE_CAP)}; ${liveFiles.length} files)`)

let failed = false
if (pageBytes > PAGE_CAP) {
  console.error(`page JS over cap by ${kb(pageBytes - PAGE_CAP)}`)
  failed = true
}
if (liveBytes > LIVE_CAP) {
  console.error(`live JS over cap by ${kb(liveBytes - LIVE_CAP)}`)
  failed = true
}
process.exit(failed ? 1 : 0)