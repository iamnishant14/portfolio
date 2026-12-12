import type { ReactNode } from 'react'

export function RoomStage({ children }: { children: ReactNode }) {
  return (
    <div className="room-stage" id="room-stage">
      {children}
    </div>
  )
}
