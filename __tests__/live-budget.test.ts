import { checkBudget, isThreeChunk } from '@/scripts/live-budget-lib'

const KB = 1024
const ok = {
  chunks: [{ name: '_next/static/chunks/a.js', gzip: 100 * KB, three: true }],
  initial: ['_next/static/chunks/b.js'],
  glbBytes: 1024 * 1024,
}

describe('live budget', () => {
  it('detects three chunks', () => {
    expect(isThreeChunk('new WebGLRenderer()')).toBe(true)
    expect(isThreeChunk('class GLTFLoader{}')).toBe(true)
    expect(isThreeChunk('console.log(1)')).toBe(false)
  })
  it('passes a clean fixture', () => {
    expect(checkBudget(ok)).toEqual([])
  })
  it('flags live chunks over 350 KB', () => {
    const chunks = [{ name: 'a.js', gzip: 400 * KB, three: true }]
    expect(checkBudget({ ...ok, chunks })).toEqual(['live chunks 400.0 KB gzip, over 350 KB'])
  })
  it('flags a 3D chunk in the initial page', () => {
    const initial = ['_next/static/chunks/a.js']
    expect(checkBudget({ ...ok, initial })).toEqual([
      'initial page loads 3D chunk _next/static/chunks/a.js',
    ])
  })
  it('ignores non-three chunks for size and initial', () => {
    const chunks = [{ name: 'x.js', gzip: 999 * KB, three: false }]
    expect(checkBudget({ ...ok, chunks, initial: ['x.js'] })).toEqual([])
  })
  it('flags a big glb', () => {
    expect(checkBudget({ ...ok, glbBytes: 9 * 1024 * 1024 })).toEqual([
      'room.glb 9.0 MB, over 8 MB',
    ])
  })
})
