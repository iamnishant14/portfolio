'use client'

import { useFrame } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import {
  getFieldTarget,
  normalizeShape,
  subscribeFieldTarget,
  type FieldShape,
} from './fieldState'
import type { FieldTier } from './tier'
import { pointCount } from './tier'

type SceneProps = { tier: Exclude<FieldTier, 'off'> }

type Cloud = {
  geo: THREE.BufferGeometry
  base: Float32Array
  count: number
}

function buildCloud(count: number): Cloud {
  const pos = new Float32Array(count * 3)
  const col = new Float32Array(count * 3)
  const base = new Float32Array(count * 3)
  const amber = new THREE.Color('#F0A202')
  const copper = new THREE.Color('#E07A3D')

  for (let i = 0; i < count; i++) {
    const u = Math.random()
    const th = Math.random() * Math.PI * 2
    const ph = Math.acos(2 * Math.random() - 1)
    const shell = 0.55 + u * 0.45
    const x = Math.sin(ph) * Math.cos(th) * shell
    const y = Math.cos(ph) * shell * 0.85
    const z = Math.sin(ph) * Math.sin(th) * shell
    base[i * 3] = x
    base[i * 3 + 1] = y
    base[i * 3 + 2] = z
    pos[i * 3] = x
    pos[i * 3 + 1] = y
    pos[i * 3 + 2] = z
    const c = amber.clone().lerp(copper, u)
    col[i * 3] = c.r
    col[i * 3 + 1] = c.g
    col[i * 3 + 2] = c.b
  }

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3))
  return { geo, base, count }
}

/** Amber/copper point cloud + wire shell; morphs with ledger severity. */
export function Scene({ tier }: SceneProps) {
  const [cloud] = useState(() => buildCloud(pointCount(tier)))
  const pointsRef = useRef<THREE.Points>(null)
  const wireRef = useRef<THREE.Mesh>(null)
  const radiusRef = useRef(1.2)
  const shapeRef = useRef<FieldShape>('rings')
  const targetRef = useRef(getFieldTarget())

  useEffect(() => {
    const onOutcome = (event: Event) => {
      const detail = (event as CustomEvent<{ radius?: number; shape?: string }>).detail
      if (!detail) return
      targetRef.current = {
        radius: detail.radius ?? targetRef.current.radius,
        shape: normalizeShape(detail.shape),
      }
    }
    window.addEventListener('mixn:outcome', onOutcome)
    const unsub = subscribeFieldTarget((t) => {
      targetRef.current = t
    })
    return () => {
      window.removeEventListener('mixn:outcome', onOutcome)
      unsub()
      cloud.geo.dispose()
    }
  }, [cloud])

  useFrame((state, delta) => {
    const dt = Math.min(0.05, delta)
    const target = targetRef.current
    radiusRef.current += (target.radius - radiusRef.current) * Math.min(1, dt * 3.2)
    shapeRef.current = target.shape

    // Three.js buffer attribute updates (intentional mutation each frame).
    const { geo, base, count } = cloud
    const attr = geo.getAttribute('position') as THREE.BufferAttribute
    const arr = attr.array as Float32Array
    const now = state.clock.elapsedTime * 1000
    const shape = shapeRef.current
    const radius = radiusRef.current

    for (let i = 0; i < count; i++) {
      let x = base[i * 3]!
      let y = base[i * 3 + 1]!
      let z = base[i * 3 + 2]!
      if (shape === 'bars') {
        y = y * 0.35 + Math.sin(x * 8 + now * 0.0004) * 0.12
        z *= 0.55
      } else if (shape === 'rack') {
        x = Math.round(x * 4) / 4
        y = Math.round(y * 5) / 5
        z *= 0.4
      }
      const s = radius * (0.92 + 0.08 * Math.sin(now * 0.001 + i * 0.01))
      arr[i * 3] = x * s
      arr[i * 3 + 1] = y * s
      arr[i * 3 + 2] = z * s
    }
    attr.needsUpdate = true

    if (pointsRef.current) pointsRef.current.rotation.y += dt * 0.18
    if (wireRef.current) {
      wireRef.current.scale.setScalar(radius * 0.95)
      wireRef.current.rotation.y -= dt * 0.08
    }
  })

  const size = tier === 'light' ? 0.035 : 0.028

  return (
    <>
      <points ref={pointsRef} geometry={cloud.geo}>
        <pointsMaterial
          size={size}
          vertexColors
          transparent
          opacity={0.85}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#f0a202" wireframe transparent opacity={0.08} />
      </mesh>
    </>
  )
}
