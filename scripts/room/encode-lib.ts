import type { Credit } from '../../lib/frames'

export const MB = 1024 * 1024
export const FIRST_VIEW_CAP = 4.5 * MB
export const TOTAL_CAP = 10 * MB
export const QUALITIES = [80, 75, 70, 65, 60, 55, 50]

/** Every station frame plus the frames up to the second station. */
export function firstViewFrames(stationFrames: number[]): number[] {
  const upTo = Array.from({ length: stationFrames[1]! + 1 }, (_, i) => i)
  return [...new Set([...stationFrames, ...upTo])].sort((a, b) => a - b)
}

export type Budget = { firstView: number; total: number; fits: boolean }

/** `sizes` is indexed by frame number. */
export function budget(sizes: number[], stationFrames: number[]): Budget {
  const firstView = firstViewFrames(stationFrames).reduce((sum, i) => sum + sizes[i]!, 0)
  const total = sizes.reduce((a, b) => a + b, 0)
  return { firstView, total, fits: firstView < FIRST_VIEW_CAP && total < TOTAL_CAP }
}

export function budgetError(orientation: string, b: Budget): string {
  return `${orientation} frames do not fit the budget at quality 50: first view ${(b.firstView / MB).toFixed(1)} MB (cap 4.5 MB), total ${(b.total / MB).toFixed(1)} MB (cap 10 MB)`
}

const CREDIT_FIELDS: (keyof Credit)[] = ['title', 'author', 'license', 'url']

export function creditErrors(raw: unknown): string[] {
  if (!Array.isArray(raw)) return ['credits.json must be an array']
  return raw.flatMap((entry: Record<string, unknown> | null, i) =>
    CREDIT_FIELDS.filter((f) => typeof entry?.[f] !== 'string' || entry[f] === '').map(
      (f) => `credits.json entry ${i} is missing ${f}`,
    ),
  )
}
