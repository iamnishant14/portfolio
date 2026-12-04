import type { Orientation } from '@/lib/frames'

/** Shared between the frame scrubber and the live 3D room. */
export const roomState = {
  progress: 0,
  station: null as number | null,
  orientation: null as Orientation | null,
  liveReady: false,
  live: false,
}

export function setLive(on: boolean) {
  roomState.live = on
  if (on) document.documentElement.dataset.roomMode = '3d'
  else delete document.documentElement.dataset.roomMode
}

/** Live room finished loading; swap now if the visitor already rests at a hold. */
export function markLiveReady() {
  roomState.liveReady = true
  if (roomState.station !== null && roomState.orientation === 'landscape') setLive(true)
}
