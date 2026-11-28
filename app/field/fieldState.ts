export type FieldShape = 'rings' | 'bars' | 'rack' | 'planes' | 'keys'

export type FieldTarget = {
  radius: number
  shape: FieldShape
}

const listeners = new Set<(target: FieldTarget) => void>()

let current: FieldTarget = { radius: 1.2, shape: 'rings' }

export function getFieldTarget(): FieldTarget {
  return current
}

export function setFieldTarget(next: Partial<FieldTarget>) {
  current = {
    radius: next.radius ?? current.radius,
    shape: next.shape ?? current.shape,
  }
  listeners.forEach((fn) => fn(current))
}

export function subscribeFieldTarget(fn: (target: FieldTarget) => void) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}

/** Map project / ledger shape strings onto field morphs. */
export function normalizeShape(raw: string | null | undefined): FieldShape {
  if (raw === 'bars' || raw === 'rack' || raw === 'rings' || raw === 'planes' || raw === 'keys') {
    return raw === 'planes' || raw === 'keys' ? 'rings' : raw
  }
  return 'rings'
}
