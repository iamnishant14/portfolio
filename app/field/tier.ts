/**
 * Which version of the 3D field a device gets (DESIGN.md, "3D field").
 *
 * - `off`: no WebGL2, Save-Data on, or a phone with 4 cores or fewer. The
 *   hero keeps its still CSS glow and no 3D code loads.
 * - `low`: phones. 1,500 nodes, 40 pulses, no bloom.
 * - `high`: everything else. 4,000 nodes, 110 pulses, bloom.
 */
export type FieldTier = 'off' | 'low' | 'high'

export interface DeviceInfo {
  webgl2: boolean
  saveData: boolean
  phone: boolean
  /** navigator.hardwareConcurrency, or undefined where the browser hides it. */
  cores: number | undefined
}

export function fieldTier({ webgl2, saveData, phone, cores }: DeviceInfo): FieldTier {
  if (!webgl2 || saveData) return 'off'
  if (phone && (cores ?? 8) <= 4) return 'off'
  return phone ? 'low' : 'high'
}

/** Reads the device in the browser. Call after hydration only. */
export function detectTier(): FieldTier {
  let webgl2 = false
  try {
    webgl2 = Boolean(document.createElement('canvas').getContext('webgl2'))
  } catch {
    webgl2 = false
  }
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  return fieldTier({
    webgl2,
    saveData: Boolean(connection?.saveData),
    phone: matchMedia('(max-width: 720px)').matches,
    cores: navigator.hardwareConcurrency || undefined,
  })
}

export const TIERS = {
  low: { nodes: 1500, pulses: 40, pointSize: 34, bloom: false },
  high: { nodes: 4000, pulses: 110, pointSize: 40, bloom: true },
} as const
