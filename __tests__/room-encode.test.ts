import {
  FIRST_VIEW_CAP,
  MB,
  QUALITIES,
  TOTAL_CAP,
  budget,
  budgetError,
  creditErrors,
  firstViewFrames,
} from '@/scripts/room/encode-lib'

const credit = { title: 't', author: 'a', license: 'l', url: 'u' }

describe('encode-lib constants', () => {
  it('has the agreed caps and qualities', () => {
    expect(MB).toBe(1024 * 1024)
    expect(FIRST_VIEW_CAP).toBe(4.5 * MB)
    expect(TOTAL_CAP).toBe(10 * MB)
    expect(QUALITIES).toEqual([80, 75, 70, 65, 60, 55, 50])
  })
})

describe('firstViewFrames', () => {
  it('returns sorted unique union of stations and 0..second station', () => {
    expect(firstViewFrames([0, 3, 10])).toEqual([0, 1, 2, 3, 10])
    expect(firstViewFrames([5, 2, 9])).toEqual([0, 1, 2, 5, 9])
  })
})

describe('budget', () => {
  it('fits when both under caps', () => {
    expect(budget([100, 100, 100, 100], [0, 1, 3])).toEqual({
      firstView: 300,
      total: 400,
      fits: true,
    })
  })

  it('counts only first-view frames for firstView', () => {
    expect(budget([1, 2, 4, 8, 16], [0, 1, 4])).toEqual({
      firstView: 1 + 2 + 16,
      total: 31,
      fits: true,
    })
  })

  it('does not fit when first view cap is exceeded', () => {
    const b = budget([FIRST_VIEW_CAP, 1, 1], [0, 1, 2])
    expect(b.firstView).toBeGreaterThanOrEqual(FIRST_VIEW_CAP)
    expect(b.fits).toBe(false)
  })

  it('does not fit when total cap is exceeded', () => {
    const sizes = [1, 1, 1, ...Array.from({ length: 5 }, () => 2 * MB)]
    const b = budget(sizes, [0, 1, 2])
    expect(b.firstView).toBe(3)
    expect(b.total).toBeGreaterThanOrEqual(TOTAL_CAP)
    expect(b.fits).toBe(false)
  })
})

describe('budgetError', () => {
  it('formats the exact message', () => {
    expect(budgetError('landscape', { firstView: 5 * MB, total: 11.25 * MB, fits: false })).toBe(
      'landscape frames do not fit the budget at quality 50: first view 5.0 MB (cap 4.5 MB), total 11.3 MB (cap 10 MB)',
    )
  })
})

describe('creditErrors', () => {
  it('accepts valid credits', () => {
    expect(creditErrors([credit])).toEqual([])
  })
  it('accepts an empty array', () => {
    expect(creditErrors([])).toEqual([])
  })
  it('reports a missing field', () => {
    const { author: _a, ...rest } = credit
    expect(creditErrors([rest])).toEqual(['credits.json entry 0 is missing author'])
  })
  it('reports empty strings in field order', () => {
    expect(creditErrors([credit, { ...credit, url: '', title: '' }])).toEqual([
      'credits.json entry 1 is missing title',
      'credits.json entry 1 is missing url',
    ])
  })
  it('rejects non-arrays', () => {
    expect(creditErrors({})).toEqual(['credits.json must be an array'])
  })
})
