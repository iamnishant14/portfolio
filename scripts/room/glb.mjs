// Compress public/room/room.raw.glb to public/room/room.glb (etc1s textures, meshopt).
// Needs `toktx` from the KTX-Software .pkg from github.com/KhronosGroup/KTX-Software/releases. Run: npm run room:glb
import { spawnSync } from 'node:child_process'
import { rmSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const CAP_MB = 8
const dir = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'public', 'room')
const raw = join(dir, 'room.raw.glb')
const tmp = join(dir, 'room.tmp.glb')
const out = join(dir, 'room.glb')

function run(args) {
  const r = spawnSync('npx', ['gltf-transform', ...args], { stdio: 'inherit' })
  if (r.status !== 0) {
    rmSync(tmp, { force: true })
    console.error(`gltf-transform ${args[0]} failed`)
    process.exit(1)
  }
}

run(['etc1s', raw, tmp])
run(['meshopt', tmp, out])
rmSync(raw, { force: true })
rmSync(tmp, { force: true })

const mb = statSync(out).size / 1024 / 1024
if (mb > CAP_MB) {
  console.error(`room.glb: ${mb.toFixed(2)} MB is over the ${CAP_MB} MB cap`)
  process.exit(1)
}
console.log(`room.glb: ${mb.toFixed(2)} MB`)
