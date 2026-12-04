'use client'

import dynamic from 'next/dynamic'
import { useCallback, useEffect, useRef, useState } from 'react'
import { WARN, liveGate } from '@/lib/live'
import { detectTier } from '@/lib/tier'
import { roomState, setLive } from '../roomState'

// three and R3F load in their own chunk, only where the gate passes.
const LiveRoom = dynamic(() => import('./LiveRoom'), { ssr: false })

/** Mounts the live room once idle. On any failure: one warning, back to frames, never retry. */
export function LiveGate() {
  const [on, setOn] = useState(false)
  const failed = useRef(false)

  useEffect(() => {
    const param = new URLSearchParams(location.search).get('live')
    if (!liveGate(detectTier(), param)) return
    const start = () => setOn(true)
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(start, { timeout: 1500 })
      return () => cancelIdleCallback(id)
    }
    const id = setTimeout(start, 300)
    return () => clearTimeout(id)
  }, [])

  const onFail = useCallback((reason: string) => {
    if (failed.current) return
    failed.current = true
    console.warn(WARN, reason)
    roomState.liveReady = false
    setLive(false)
    setOn(false)
  }, [])

  return on ? <LiveRoom onFail={onFail} /> : null
}
