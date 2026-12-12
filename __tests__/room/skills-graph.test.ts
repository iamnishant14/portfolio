import { buildSkillGraph, neighbourText, neighbours } from '@/lib/room/content'

const w = (g: ReturnType<typeof buildSkillGraph>, a: string, b: string) =>
  g.edges.find((e) => (e.a === a && e.b === b) || (e.a === b && e.b === a))?.weight

describe('room skills graph — production', () => {
  it('includes every skill from site skillGroups', () => {
    expect(buildSkillGraph().nodes).toHaveLength(34)
  })
})

describe('room skills graph — fixtures', () => {
  const groups = [{ skills: ['A', 'B', 'C'] }, { skills: ['D', 'E'] }, { skills: ['Z'] }]

  it('weights pairs by shared projects and ignores stack tokens not in nodes', () => {
    const g = buildSkillGraph(groups, [{ stack: ['A', 'B', 'X'] }, { stack: ['A', 'B', 'C'] }])
    expect(g.nodes).toEqual(['A', 'B', 'C', 'D', 'E', 'Z'])
    expect(w(g, 'A', 'B')).toBe(2)
    expect(w(g, 'A', 'C')).toBe(1)
    expect(w(g, 'B', 'C')).toBe(1)
  })

  it('adds weight-0 group edges when a skill has no positive-weight links', () => {
    const g = buildSkillGraph(groups, [{ stack: ['A', 'B'] }])
    expect(w(g, 'C', 'A')).toBe(0)
    expect(w(g, 'C', 'B')).toBe(0)
    expect(w(g, 'D', 'E')).toBe(0)
    expect(neighbours('D', g)).toEqual(['E'])
  })

  it('React neighbours: three skills with non-increasing weights', () => {
    const g = buildSkillGraph()
    const list = neighbours('React', g)
    expect(list).toHaveLength(3)
    const ws = list.map((s) => w(g, 'React', s)!)
    expect(ws).toEqual([...ws].sort((a, b) => b - a))
    expect(neighbourText('React', g)).toBe(`React: linked to ${list.join(', ')}`)
  })

  it('single-skill group has no neighbours with empty project list', () => {
    const g = buildSkillGraph(groups, [])
    expect(neighbours('Z', g)).toEqual([])
  })

  it('unknown skill returns no-link text', () => {
    expect(neighbourText('Nope')).toBe('Nope: no linked skills')
  })
})
