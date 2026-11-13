/**
 * Which version of the 3D field a device gets (DESIGN.md, "3D field").
 *
 * - `off`: no WebGL2, Save-Data on, or a phone that reports 2 GB of memory or
 *   less. The hero keeps its still CSS glow and no 3D code loads.
 * - `low`: phones. 1,500 nodes, 80 pulses, no bloom.
 * - `high`: everything else. 4,000 nodes, 200 pulses, bloom.
 */
export type FieldTier = 'off' | 'low' | 'high'

export interface DeviceInfo {
  webgl2: boolean
  saveData: boolean
  phone: boolean
  /**
   * navigator.deviceMemory in GB, or undefined where the browser hides it
   * (Safari, Firefox). Core count is no use here: Safari on iPhone reports a
   * low, capped number, which switched the field off on every iPhone.
   */
  memory: number | undefined
}

export function fieldTier({ webgl2, saveData, phone, memory }: DeviceInfo): FieldTier {
  if (!webgl2 || saveData) return 'off'
  if (phone && memory !== undefined && memory <= 2) return 'off'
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
  const device = navigator as Navigator & {
    connection?: { saveData?: boolean }
    deviceMemory?: number
  }
  return fieldTier({
    webgl2,
    saveData: Boolean(device.connection?.saveData),
    phone: matchMedia('(max-width: 720px)').matches,
    memory: device.deviceMemory,
  })
}

export const TIERS = {
  // Phones have no bloom, so they get bigger nodes, brighter links and a
  // higher floor for far nodes to stay as visible as the desktop field.
  low: { nodes: 1500, pulses: 80, pointSize: 56, links: 2.2, floor: 0.45, bloom: false },
  high: { nodes: 4000, pulses: 200, pointSize: 40, links: 1, floor: 0.18, bloom: true },
} as const
