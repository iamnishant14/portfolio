import { projects, skillGroups } from '@/content/site'

export type SkillEdge = { a: string; b: string; weight: number }

export type SkillGraph = {
  nodes: string[]
  edges: SkillEdge[]
}

type SkillGroupLike = { skills: readonly string[] }
type ProjectStackLike = { stack: readonly string[] }

function edgeKey(order: Map<string, number>, a: string, b: string): string {
  return order.get(a)! < order.get(b)! ? `${a}\0${b}` : `${b}\0${a}`
}

export function buildSkillGraph(
  groups: readonly SkillGroupLike[] = skillGroups,
  projectList: readonly ProjectStackLike[] = projects,
): SkillGraph {
  const nodes = groups.flatMap((g) => [...g.skills])
  const order = new Map(nodes.map((n, i) => [n, i]))
  const weights = new Map<string, number>()

  for (const project of projectList) {
    const inGraph = [...new Set(project.stack.filter((s) => order.has(s)))]
    for (let i = 0; i < inGraph.length; i++) {
      for (let j = i + 1; j < inGraph.length; j++) {
        const k = edgeKey(order, inGraph[i]!, inGraph[j]!)
        weights.set(k, (weights.get(k) ?? 0) + 1)
      }
    }
  }

  const hasPositiveWeight = new Set<string>()
  for (const [k, weight] of weights) {
    if (weight > 0) {
      for (const s of k.split('\0')) hasPositiveWeight.add(s)
    }
  }

  for (const group of groups) {
    for (const skill of group.skills) {
      if (hasPositiveWeight.has(skill)) continue
      for (const other of group.skills) {
        if (other === skill) continue
        const k = edgeKey(order, skill, other)
        if (!weights.has(k)) weights.set(k, 0)
      }
    }
  }

  const edges: SkillEdge[] = [...weights.entries()].map(([k, weight]) => {
    const [a, b] = k.split('\0') as [string, string]
    return { a, b, weight }
  })

  return { nodes, edges }
}

export function neighbours(skill: string, graph: SkillGraph = buildSkillGraph()): string[] {
  const order = new Map(graph.nodes.map((n, i) => [n, i]))
  if (!order.has(skill)) return []

  return graph.edges
    .filter((e) => e.a === skill || e.b === skill)
    .map((e) => ({
      other: e.a === skill ? e.b : e.a,
      weight: e.weight,
    }))
    .sort((x, y) => y.weight - x.weight || order.get(x.other)! - order.get(y.other)!)
    .slice(0, 3)
    .map((entry) => entry.other)
}

export function neighbourText(skill: string, graph: SkillGraph = buildSkillGraph()): string {
  const list = neighbours(skill, graph)
  return list.length ? `${skill}: linked to ${list.join(', ')}` : `${skill}: no linked skills`
}
