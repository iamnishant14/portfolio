'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import { cameraTime, coverFov } from '@/lib/live'
import { STATIONS, TRACK, cameraFrameAt } from '@/lib/stations'
import { markLiveReady, roomState } from '../roomState'
import { draws } from './draw'
import { StationPlane } from './StationPlane'

/** What a station plane (task 10) registers so window.__liveRoom can reach it. */
export type StationApi = {
  tvEpisode?: () => number
  itemPoint: (id: string) => { x: number; y: number } | null
  hitRects: () => { w: number; h: number }[]
}

/** Station name -> plane API. Planes add themselves on mount and delete on unmount. */
export const stationApis = new Map<string, StationApi>()

/** Station name -> quad corners (TL, TR, BR, BL) in glTF world space. Filled once the GLB loads. */
export const quadCorners = new Map<string, THREE.Vector3[]>()

const FRAME_ASPECT = 1920 / 1080

type Props = { onFail: (reason: string) => void }

type Manifest = {
  landscape: { count: number }
  stations: { frame: { landscape: number } }[]
}

function Scene({ onFail }: Props) {
  const { gl, scene } = useThree()
  const rig = useRef<{
    mixer: THREE.AnimationMixer
    cam: THREE.PerspectiveCamera
    duration: number
    count: number
    frames: number[]
    scene: THREE.Group
  } | null>(null)
  const drawn = useRef(0)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let dead = false
    const fail = (reason: unknown) => {
      if (!dead) onFail(reason instanceof Error ? reason.message : String(reason))
    }
    const canvas = gl.domElement
    const lost = () => fail('webglcontextlost')
    canvas.addEventListener('webglcontextlost', lost)

    const ktx2 = new KTX2Loader().setTranscoderPath('/basis/').detectSupport(gl)
    const loader = new GLTFLoader().setKTX2Loader(ktx2).setMeshoptDecoder(MeshoptDecoder)

    Promise.all([
      loader.loadAsync('/room/room.glb'),
      fetch('/room/manifest.json').then((r) => {
        if (!r.ok) throw new Error(`manifest ${r.status}`)
        return r.json() as Promise<Manifest>
      }),
    ])
      .then(([gltf, manifest]) => {
        if (dead) return
        const cam = gltf.scene.getObjectByName('RoomCam')
        const clip = gltf.animations[0]
        if (!(cam instanceof THREE.PerspectiveCamera) || !clip) throw new Error('RoomCam missing')
        gltf.scene.traverse((o) => {
          // GLTFLoader strips '.' from node names; the raw name survives in userData.name
          const name = (o.userData.name as string | undefined) ?? o.name
          if (!name.startsWith('quad.')) return
          o.visible = false
          const pts = o.userData.corners as number[][] | undefined
          if (pts)
            quadCorners.set(
              name.slice(5),
              pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
            )
        })
        setLoaded(true)
        rig.current = {
          mixer: new THREE.AnimationMixer(gltf.scene),
          cam,
          duration: clip.duration,
          count: manifest.landscape.count,
          frames: manifest.stations.map((s) => s.frame.landscape),
          scene: gltf.scene,
        }
        rig.current.mixer.clipAction(clip).play()
        scene.add(gltf.scene)
      })
      .catch(fail)

    const live = new URLSearchParams(location.search).get('live') === '1'
    const w = window as unknown as { __liveRoom?: unknown }
    if (live) {
      const at = (s: string) => stationApis.get(s)
      w.__liveRoom = {
        tvEpisode: () => at('tv')?.tvEpisode?.() ?? null,
        itemPoint: (s: string, id: string) => at(s)?.itemPoint(id) ?? null,
        hitRects: (s: string) => at(s)?.hitRects() ?? [],
        loseContext: () => gl.getContext().getExtension('WEBGL_lose_context')?.loseContext(),
      }
    }

    return () => {
      dead = true
      if (rig.current) scene.remove(rig.current.scene)
      canvas.removeEventListener('webglcontextlost', lost)
      ktx2.dispose()
      stationApis.clear()
      quadCorners.clear()
      if (live) delete w.__liveRoom
    }
  }, [gl, scene, onFail])

  useFrame(({ camera, size }) => {
    const r = rig.current
    if (!r) return
    const frame = cameraFrameAt(roomState.progress, r.frames, TRACK)
    // time == duration wraps a looping clip back to 0, which would show the couch pose at the door
    r.mixer.setTime(Math.min(cameraTime(frame, r.count, r.duration), r.duration - 1e-3))
    r.scene.updateMatrixWorld(true)
    r.cam.matrixWorld.decompose(camera.position, camera.quaternion, camera.scale)
    const p = camera as THREE.PerspectiveCamera
    const fov = coverFov(r.cam.fov, FRAME_ASPECT, size.width / size.height)
    if (p.fov !== fov) {
      p.fov = fov
      p.updateProjectionMatrix()
    }
    // the first frame has rendered once this runs a second time
    if (++drawn.current === 2) markLiveReady()
  })

  return loaded
    ? STATIONS.map((id) => {
        const corners = quadCorners.get(id)
        return corners ? (
          <StationPlane key={id} station={id} corners={corners} draw={draws[id]} />
        ) : null
      })
    : null
}

export default function LiveRoom({ onFail }: Props) {
  return (
    <Canvas dpr={[1, 2]} gl={{ antialias: true }} className="absolute inset-0">
      <Scene onFail={onFail} />
    </Canvas>
  )
}
