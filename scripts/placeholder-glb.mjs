// Write a placeholder public/room/room.glb with the task 4 contract (RoomCam, quad.* planes).
// Run: npm run room:placeholder-glb
import { readFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Document, NodeIO } from '@gltf-transform/core'
import { KHRMaterialsUnlit } from '@gltf-transform/extensions'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'public', 'room', 'room.glb')
const manifest = JSON.parse(readFileSync(join(root, 'public', 'room', 'manifest.json'), 'utf8'))
const FPS = 24
const duration = (manifest.landscape.count - 1) / FPS
const W = 1.6
const H = 0.9
const DIST = 2.5

// Wall quad centre and inward (horizontal) normal per station. Room is 6x6, open at +z.
const placement = {
  couch: { c: [-3, 1.0, 0.5], n: [1, 0, 0] },
  tv: { c: [-1.2, 1.2, -3], n: [0, 0, 1] },
  monitor: { c: [1.2, 1.2, -3], n: [0, 0, 1] },
  whiteboard: { c: [3, 1.4, -0.5], n: [-1, 0, 0] },
  door: { c: [3, 1.1, 1.8], n: [-1, 0, 0] },
}

const doc = new Document()
const unlit = doc.createExtension(KHRMaterialsUnlit)
const buffer = doc.createBuffer()
const scene = doc.createScene('Room')

const mat = (name, rgba) =>
  doc
    .createMaterial(name)
    .setBaseColorFactor(rgba)
    .setDoubleSided(true)
    .setExtension('KHR_materials_unlit', unlit.createUnlit())

function addMesh(name, pos, idx, material) {
  const prim = doc
    .createPrimitive()
    .setAttribute(
      'POSITION',
      doc.createAccessor().setType('VEC3').setArray(new Float32Array(pos)).setBuffer(buffer),
    )
    .setIndices(
      doc.createAccessor().setType('SCALAR').setArray(new Uint16Array(idx)).setBuffer(buffer),
    )
    .setMaterial(material)
  const node = doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(prim))
  scene.addChild(node)
  return node
}

// Floor and three walls (6x6, 3 m high), each a 2-triangle rect.
const grey = (v) => [v, v, v, 1]
const rect = (a, b, c, d) => [
  [...a, ...b, ...c, ...d],
  [0, 1, 2, 0, 2, 3],
]
const surfaces = [
  ['floor', 0.35, [-3, 0, 3], [3, 0, 3], [3, 0, -3], [-3, 0, -3]],
  ['wall.back', 0.55, [-3, 0, -3], [3, 0, -3], [3, 3, -3], [-3, 3, -3]],
  ['wall.left', 0.5, [-3, 0, 3], [-3, 0, -3], [-3, 3, -3], [-3, 3, 3]],
  ['wall.right', 0.5, [3, 0, -3], [3, 0, 3], [3, 3, 3], [3, 3, -3]],
]
for (const [name, v, a, b, c, d] of surfaces) addMesh(name, ...rect(a, b, c, d), mat(name, grey(v)))

// Quads and camera poses.
const quadMat = mat('quad', [0.8, 0.8, 0.85, 1])
const poses = {}
for (const s of manifest.stations) {
  const { c, n } = placement[s.id]
  const f = [-n[0], 0, -n[2]] // camera forward
  const r = [-f[2], 0, f[0]] // forward x up(0,1,0)
  const at = (sx, sy) => [c[0] + n[0] * 0.01 + r[0] * sx, c[1] + sy, c[2] + n[2] * 0.01 + r[2] * sx]
  const corners = [at(-W / 2, H / 2), at(W / 2, H / 2), at(W / 2, -H / 2), at(-W / 2, -H / 2)] // TL TR BR BL
  const node = addMesh(`quad.${s.id}`, corners.flat(), [0, 3, 2, 0, 2, 1], quadMat)
  node.setExtras({ corners })
  const th = Math.atan2(-f[0], -f[2])
  poses[s.frame.landscape] = {
    t: [c[0] + n[0] * DIST, c[1], c[2] + n[2] * DIST],
    q: [0, Math.sin(th / 2), 0, Math.cos(th / 2)],
  }
}

// Keyframes: station frames, plus holds at frame 0 and the last frame so the clip lasts `duration`.
const frames = Object.keys(poses)
  .map(Number)
  .sort((a, b) => a - b)
const last = manifest.landscape.count - 1
const keys = [...new Set([0, ...frames, last])]
const nearest = (f) => poses[frames.reduce((p, q) => (Math.abs(q - f) < Math.abs(p - f) ? q : p))]
const times = keys.map((f) => f / FPS)

const cam = doc
  .createCamera('RoomCam')
  .setType('perspective')
  .setYFov(0.7)
  .setAspectRatio(16 / 9)
  .setZNear(0.05)
  .setZFar(50)
const camNode = doc
  .createNode('RoomCam')
  .setCamera(cam)
  .setTranslation(nearest(0).t)
  .setRotation(nearest(0).q)
scene.addChild(camNode)

const acc = (type, arr) =>
  doc.createAccessor().setType(type).setArray(new Float32Array(arr)).setBuffer(buffer)
const input = acc('SCALAR', times)
const anim = doc.createAnimation('RoomCamPath')
for (const [path, type, pick] of [
  ['translation', 'VEC3', (p) => p.t],
  ['rotation', 'VEC4', (p) => p.q],
]) {
  const sampler = doc
    .createAnimationSampler()
    .setInput(input)
    .setOutput(
      acc(
        type,
        keys.flatMap((f) => pick(nearest(f))),
      ),
    )
    .setInterpolation('LINEAR')
  anim
    .addSampler(sampler)
    .addChannel(
      doc.createAnimationChannel().setTargetNode(camNode).setTargetPath(path).setSampler(sampler),
    )
}

mkdirSync(dirname(out), { recursive: true })
const io = new NodeIO().registerExtensions([KHRMaterialsUnlit])
await io.write(out, doc)

// Re-read and check the contract.
const back = await io.read(out)
const root2 = back.getRoot()
const quads = root2.listNodes().filter((n) => n.getName().startsWith('quad.'))
const dur = Math.max(
  ...root2
    .listAnimations()[0]
    .listSamplers()
    .map((s) => s.getInput().getMax([])[0]),
)
const ok =
  quads.length === 5 &&
  quads.every(
    (q) =>
      q.getExtras().corners?.length === 4 && q.getExtras().corners.every((p) => p.length === 3),
  ) &&
  root2.listCameras().length === 1 &&
  root2.listAnimations().length === 1 &&
  Math.abs(dur - duration) < 1e-6
if (!ok) {
  console.error(`placeholder room.glb broke the contract (quads ${quads.length}, duration ${dur})`)
  process.exit(1)
}
console.log(`wrote ${out}: 5 quads, 1 camera, 1 animation, ${dur}s`)
