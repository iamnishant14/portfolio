/**
 * Which devices get the live 3D room (DESIGN.md).
 *
 * - `off`: no WebGL2, Save-Data on, or a phone that reports 2 GB of memory or
 *   less. No 3D code loads.
 * - `low`: phones.
 * - `high`: everything else. Only this tier gets the live room.
 */
export type Tier = 'off' | 'low' | 'high'

export interface DeviceInfo {
  webgl2: boolean
  saveData: boolean
  phone: boolean
  /**
   * navigator.deviceMemory in GB, or undefined where the browser hides it
   * (Safari, Firefox). Core count is no use here: Safari on iPhone reports a
   * low, capped number, which switched 3D off on every iPhone.
   */
  memory: number | undefined
}

export function tierFor({ webgl2, saveData, phone, memory }: DeviceInfo): Tier {
  if (!webgl2 || saveData) return 'off'
  if (phone && memory !== undefined && memory <= 2) return 'off'
  return phone ? 'low' : 'high'
}

/** Reads the device in the browser. Call after hydration only. */
export function detectTier(): Tier {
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
  return tierFor({
    webgl2,
    saveData: Boolean(device.connection?.saveData),
    phone: matchMedia('(max-width: 720px)').matches,
    memory: device.deviceMemory,
  })
}
