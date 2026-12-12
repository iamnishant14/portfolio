'use client'

import { useCallback, useEffect, useState } from 'react'
import { lookFromKey } from './channel'
import { Coach } from './Coach'
import { DualSense } from './DualSense'
import { RoomBackdrop } from './RoomBackdrop'
import { RoomStage } from './RoomStage'
import { ShoulderSilhouette } from './ShoulderSilhouette'
import { CouchStation } from './stations/CouchStation'
import { StationCompactDock } from './stations/StationCompactDock'
import { Tv } from './Tv'
import type { RoomLook, TvChannel } from './types'
import './room.css'

export function RoomPage() {
  const [channel, setChannel] = useState<RoomLook>('idle')

  const selectChannel = useCallback((next: TvChannel) => {
    setChannel(next)
    document.documentElement.dataset.look = next
  }, [])

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      const look = lookFromKey(e.key)
      if (look) {
        e.preventDefault()
        selectChannel(look)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectChannel])

  return (
    <>
      <RoomBackdrop />
      <Coach />
      <RoomStage>
        <Tv channel={channel} />
        <CouchStation />
        <ShoulderSilhouette />
      </RoomStage>
      <StationCompactDock />
      <DualSense activeChannel={channel} onSelect={selectChannel} />
      <section id="pan-track" tabIndex={-1} aria-label="Pan into the room">
        <p>
          Scroll pans the camera into the room, then back to the shoulder on the couch. Face buttons
          stay in hand. Reduced motion skips the pan.
        </p>
      </section>
    </>
  )
}
