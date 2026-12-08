'use client'

import { useRef, useState } from 'react'
import { CompactDialog } from './CompactDialog'
import { DoorStationPanel } from './DoorStation'
import { MonitorStationPanel } from './MonitorStation'
import { WhiteboardStationPanel } from './WhiteboardStation'

export function StationCompactDock() {
  const [monitorOpen, setMonitorOpen] = useState(false)
  const [whiteboardOpen, setWhiteboardOpen] = useState(false)
  const [doorOpen, setDoorOpen] = useState(false)
  const monitorTriggerRef = useRef<HTMLButtonElement>(null)
  const whiteboardTriggerRef = useRef<HTMLButtonElement>(null)
  const doorTriggerRef = useRef<HTMLButtonElement>(null)

  return (
    <>
      <div id="room-station-dock">
        <button
          ref={monitorTriggerRef}
          type="button"
          id="station-monitor-compact-trigger"
          className="station-compact-trigger"
          onClick={() => setMonitorOpen(true)}
        >
          Projects · Kafka
        </button>
        <button
          ref={whiteboardTriggerRef}
          type="button"
          id="station-whiteboard-compact-trigger"
          className="station-compact-trigger"
          onClick={() => setWhiteboardOpen(true)}
        >
          Skills · Whiteboard
        </button>
        <button
          ref={doorTriggerRef}
          type="button"
          id="station-door-compact-trigger"
          className="station-compact-trigger"
          onClick={() => setDoorOpen(true)}
        >
          Contact · Shuttle
        </button>
      </div>
      <CompactDialog
        id="station-monitor-dialog"
        open={monitorOpen}
        onClose={() => setMonitorOpen(false)}
        triggerRef={monitorTriggerRef}
      >
        <MonitorStationPanel />
        <button type="button" className="btn btn-ghost mt-4" onClick={() => setMonitorOpen(false)}>
          Close
        </button>
      </CompactDialog>
      <CompactDialog
        id="station-whiteboard-dialog"
        open={whiteboardOpen}
        onClose={() => setWhiteboardOpen(false)}
        triggerRef={whiteboardTriggerRef}
      >
        <WhiteboardStationPanel />
        <button
          type="button"
          className="btn btn-ghost mt-4"
          onClick={() => setWhiteboardOpen(false)}
        >
          Close
        </button>
      </CompactDialog>
      <CompactDialog
        id="station-door-dialog"
        open={doorOpen}
        onClose={() => setDoorOpen(false)}
        triggerRef={doorTriggerRef}
      >
        <DoorStationPanel />
        <button type="button" className="btn btn-ghost mt-4" onClick={() => setDoorOpen(false)}>
          Close
        </button>
      </CompactDialog>
    </>
  )
}
