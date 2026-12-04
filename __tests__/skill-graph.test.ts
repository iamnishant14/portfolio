import { buildSkillGraph, layoutGraph, neighbourText, neighbours } from '@/lib/skill-graph'

const w = (g: ReturnType<typeof buildSkillGraph>, a: string, b: string) =>
  g.edges.find((e) => (e.a === a && e.b === b) || (e.a === b && e.b === a))?.weight

describe('skill graph', () => {
  const groups = [{ skills: ['A', 'B', 'C'] }, { skills: ['D', 'E'] }, { skills: ['Z'] }]

  it('weights pairs by shared projects, ignoring non-nodes', () => {
    const g = buildSkillGraph(groups, [{ stack: ['A', 'B', 'X'] }, { stack: ['A', 'B', 'C'] }])
    expect(g.nodes).toEqual(['A', 'B', 'C', 'D', 'E', 'Z'])
    expect(w(g, 'A', 'B')).toBe(2)
    expect(w(g, 'A', 'C')).toBe(1)
    expect(w(g, 'B', 'C')).toBe(1)
  })

  it('falls back to weight-0 group edges for unlinked skills', () => {
    const g = buildSkillGraph(groups, [{ stack: ['A', 'B'] }])
    expect(w(g, 'C', 'A')).toBe(0)
    expect(w(g, 'C', 'B')).toBe(0)
    expect(w(g, 'D', 'E')).toBe(0)
    expect(neighbours('D', g)).toEqual(['E'])
  })

  it('React neighbours: 3 items sorted by weight', () => {
    const g = buildSkillGraph()
    const list = neighbours('React', g)
    expect(list).toHaveLength(3)
    const ws = list.map((s) => w(g, 'React', s)!)
    expect(ws).toEqual([...ws].sort((a, b) => b - a))
    expect(neighbourText('React')).toBe(`React: linked to ${list.join(', ')}`)
  })

  it('one-skill group has no linked skills', () => {
    const g = buildSkillGraph(groups, [])
    expect(neighbours('Z', g)).toEqual([])
  })

  it('no-link text', () => {
    expect(neighbourText('Nope')).toBe('Nope: no linked skills')
  })

  it('layout is deterministic, in bounds, spaced', () => {
    const g = buildSkillGraph()
    const a = layoutGraph(g)
    expect(layoutGraph(g)).toEqual(a)
    const pts = Object.values(a)
    expect(pts).toHaveLength(g.nodes.length)
    for (const [x, y] of pts) {
      expect(x).toBeGreaterThanOrEqual(0.06)
      expect(x).toBeLessThanOrEqual(0.94)
      expect(y).toBeGreaterThanOrEqual(0.06)
      expect(y).toBeLessThanOrEqual(0.94)
    }
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++)
        expect(Math.hypot(pts[i]![0] - pts[j]![0], pts[i]![1] - pts[j]![1])).toBeGreaterThanOrEqual(
          0.04,
        )
  })
})
