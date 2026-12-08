import type { RoomLook, TvChannel } from './types'

export const FACE_CHANNELS: { look: TvChannel; key: string; label: string }[] = [
  { look: 'experience', key: '1', label: 'Experience on the TV' },
  { look: 'projects', key: '2', label: 'Projects on the TV' },
  { look: 'skills', key: '3', label: 'Skills on the TV' },
  { look: 'contact', key: '4', label: 'Contact on the TV' },
]

export function lookFromKey(key: string): TvChannel | null {
  const entry = FACE_CHANNELS.find((f) => f.key === key)
  return entry?.look ?? null
}

export function isTvChannel(look: RoomLook): look is TvChannel {
  return look !== 'idle'
}
