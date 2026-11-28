'use client'

import { Canvas } from '@react-three/fiber'
import { useEffect, useState } from 'react'
import { Scene } from '@/app/field/Scene'
import type { FieldTier } from '@/app/field/tier'

type Props = { tier: Exclude<FieldTier, 'off'> }

/** R3F canvas shell — loaded only when the field tier is full or light. */
export function FieldCanvas({ tier }: Props) {
  const [live, setLive] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const onVis = () => setVisible(!document.hidden)
    onVis()
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  return (
    <div
      aria-hidden="true"
      className={`field-still pointer-events-none fixed z-0${live ? ' live' : ''}`}
      data-field={live ? 'live' : 'loading'}
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={visible ? 'always' : 'never'}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
        camera={{ fov: 42, near: 0.1, far: 40, position: [0, 0.15, 6.2] }}
        onCreated={() => setLive(true)}
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <Scene tier={tier} />
      </Canvas>
    </div>
  )
}
