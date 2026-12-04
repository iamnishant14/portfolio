'use client'

import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { grow, hitTest, pxPerUv, type HitRect } from '@/lib/live'
import { STATIONS } from '@/lib/stations'
import { roomState } from '../roomState'
import { tap, tvIndex, type Draw, type DrawState, type StationId } from './draw'
import { stationApis } from './LiveRoom'
import { fonts, onTheme, tokens } from './textures'

type Props = { station: StationId; corners: THREE.Vector3[]; draw: Draw }

const MAX = 2048
// planes that currently hold a hover; the cursor class stays while any does
const hovering = new Set<number>()
const ANIMATED = new Set<StationId>(['tv', 'monitor', 'whiteboard'])
// helpers keep the three.js mutations out of the component body (react-hooks/immutability)
function resize(canvas: HTMLCanvasElement, texture: THREE.Texture, w: number, h: number) {
  canvas.width = w
  canvas.height = h
  texture.dispose()
}
function refresh(texture: THREE.Texture) {
  texture.needsUpdate = true
}
const lerpUv = (c: THREE.Vector3[], u: number, v: number) =>
  c[0]!
    .clone()
    .addScaledVector(c[1]!.clone().sub(c[0]!), u)
    .addScaledVector(c[3]!.clone().sub(c[0]!), v)

/** One station's quad: a 2D canvas texture drawn by `draw`, with taps mapped to its hit rects. */
export function StationPlane({ station, corners, draw }: Props) {
  const index = STATIONS.indexOf(station)
  const get = useThree((s) => s.get)
  const mesh = useRef<THREE.Mesh>(null)

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry().setFromPoints(corners)
    g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 1, 1, 1, 1, 0, 0, 0], 2))
    g.setIndex([0, 2, 1, 0, 3, 2])
    return g
  }, [corners])

  const canvas = useMemo(() => {
    const c = document.createElement('canvas')
    const long = Math.max(corners[0]!.distanceTo(corners[1]!), corners[0]!.distanceTo(corners[3]!))
    c.width = Math.round((1024 * corners[0]!.distanceTo(corners[1]!)) / long)
    c.height = Math.round((1024 * corners[0]!.distanceTo(corners[3]!)) / long)
    return c
  }, [corners])

  const texture = useMemo(() => {
    const t = new THREE.CanvasTexture(canvas)
    t.colorSpace = THREE.SRGBColorSpace
    t.generateMipmaps = false
    t.minFilter = THREE.LinearFilter
    return t
  }, [canvas])

  // everything the frame loop and the handlers share, outside React state
  const live = useRef({
    state: null as DrawState | null,
    rects: [] as HitRect[],
    dirty: true,
    scale: { u: canvas.width / 2, v: canvas.height / 2 },
  })

  useEffect(() => {
    const L = live.current
    let dead = false
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const onMotion = () => {
      if (!L.state) return
      L.state.reduced = mq.matches
      L.dirty = true
    }
    mq.addEventListener('change', onMotion)
    fonts().then((f) => {
      if (dead) return
      L.state = { hover: null, picked: null, t: 0, reduced: mq.matches, fonts: f, tokens: tokens() }
      L.dirty = true
    })
    const offTheme = onTheme(() => {
      if (!L.state) return
      L.state.tokens = tokens()
      L.dirty = true
    })

    const toView = (u: number, v: number) => {
      const { camera, gl } = get()
      camera.updateMatrixWorld()
      const p = lerpUv(corners, u, v).project(camera)
      const r = gl.domElement.getBoundingClientRect()
      return { x: r.left + ((p.x + 1) / 2) * r.width, y: r.top + ((1 - p.y) / 2) * r.height }
    }
    stationApis.set(station, {
      tvEpisode: station === 'tv' ? () => (L.state ? tvIndex(L.state) : 0) : undefined,
      itemPoint: (id) => {
        const r = L.rects.find((x) => x.id === id)
        return r ? toView(r.x + r.w / 2, r.y + r.h / 2) : null
      },
      hitRects: () =>
        L.rects.map((r) => {
          const g = grow(r, L.scale)
          return {
            w: Math.ceil(g.w * L.scale.u * 1000) / 1000,
            h: Math.ceil(g.h * L.scale.v * 1000) / 1000,
          }
        }),
    })

    return () => {
      dead = true
      mq.removeEventListener('change', onMotion)
      offTheme()
      stationApis.delete(station)
      geometry.dispose()
      texture.dispose()
    }
  }, [station, corners, get, geometry, texture])

  useFrame(({ camera, size }, delta) => {
    const L = live.current
    const s = L.state
    if (!s) return
    if (roomState.station !== index && s.hover !== null) {
      s.hover = null
      L.dirty = true
      hovering.delete(index)
      if (!hovering.size) get().gl.domElement.classList.remove('hovering')
    }
    if (roomState.station === index) {
      camera.updateMatrixWorld()
      const pts = corners.map((c) => {
        const p = c.clone().project(camera)
        return [((p.x + 1) / 2) * size.width, ((1 - p.y) / 2) * size.height] as [number, number]
      })
      L.scale = pxPerUv(
        pts as [[number, number], [number, number], [number, number], [number, number]],
      )
      const k = Math.min(1, MAX / (2 * Math.max(L.scale.u, L.scale.v)))
      const w = Math.max(16, Math.round(2 * L.scale.u * k))
      const h = Math.max(16, Math.round(2 * L.scale.v * k))
      if (
        Math.abs(w - canvas.width) > canvas.width * 0.05 ||
        Math.abs(h - canvas.height) > canvas.height * 0.05
      ) {
        resize(canvas, texture, w, h)
        L.dirty = true
      }
      if (ANIMATED.has(station) && !s.reduced) {
        const before = station === 'tv' ? tvIndex(s) : 0
        s.t += delta * 1000
        // the TV content changes only per episode; the others pulse every frame
        if (station !== 'tv' || tvIndex(s) !== before) L.dirty = true
      }
    }
    if (!L.dirty) return
    L.dirty = false
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    L.rects = draw(ctx, canvas.width, canvas.height, s)
    refresh(texture)
    if (mesh.current) mesh.current.visible = true
  })

  const canHover = () => matchMedia('(hover: hover)').matches
  const hit = (e: ThreeEvent<PointerEvent | MouseEvent>) =>
    roomState.station === index && e.uv
      ? hitTest(e.uv.x, 1 - e.uv.y, live.current.rects, live.current.scale)
      : null
  const setHover = (id: string | null) => {
    const L = live.current
    if (!L.state || !canHover()) return
    if (id !== null) hovering.add(index)
    else hovering.delete(index)
    get().gl.domElement.classList.toggle('hovering', hovering.size > 0)
    if (L.state.hover !== id) {
      L.state.hover = id
      L.dirty = true
    }
  }

  return (
    <mesh
      ref={mesh}
      geometry={geometry}
      visible={false}
      onPointerMove={(e) => setHover(hit(e))}
      onPointerOut={() => setHover(null)}
      onClick={(e) => {
        const L = live.current
        const id = hit(e)
        if (id && L.state) {
          tap(station, id, L.state)
          L.dirty = true
        }
      }}
    >
      <meshBasicMaterial
        map={texture}
        toneMapped={false}
        side={THREE.DoubleSide}
        polygonOffset
        polygonOffsetFactor={-2}
        polygonOffsetUnits={-2}
      />
    </mesh>
  )
}
