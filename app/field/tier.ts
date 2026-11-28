export type FieldTier = 'full' | 'light' | 'off'

export type TierInput = {
  webgl2: boolean
  saveData: boolean
  reducedMotion: boolean
  /** CSS px width; ≥ 900 → desktop full when other gates pass. */
  width: number
  /** navigator.deviceMemory in GB when available; undefined → treat as capable. */
  deviceMemory?: number
  coarsePointer: boolean
}

/**
 * Mix N field device tier (DESIGN.md / Stage 4).
 * off → no WebGL download; light → fewer points; full → desktop field.
 */
export function fieldTier(input: TierInput): FieldTier {
  if (!input.webgl2 || input.saveData || input.reducedMotion) return 'off'
  if (input.deviceMemory !== undefined && input.deviceMemory <= 2) return 'off'

  const phoneLike = input.width < 900 || input.coarsePointer
  return phoneLike ? 'light' : 'full'
}

export function pointCount(tier: FieldTier): number {
  if (tier === 'full') return 2200
  if (tier === 'light') return 900
  return 0
}

export function readTierFromWindow(win: Window = window): FieldTier {
  const canvas = win.document.createElement('canvas')
  const webgl2 = !!canvas.getContext('webgl2')
  const nav = win.navigator as Navigator & {
    connection?: { saveData?: boolean }
    deviceMemory?: number
  }
  return fieldTier({
    webgl2,
    saveData: Boolean(nav.connection?.saveData),
    reducedMotion: win.matchMedia('(prefers-reduced-motion: reduce)').matches,
    width: win.innerWidth,
    deviceMemory: nav.deviceMemory,
    coarsePointer: win.matchMedia('(pointer: coarse)').matches,
  })
}
