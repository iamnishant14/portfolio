import { projects, skillGroups } from '@/content/site'
import { seeded } from '@/lib/seeded'

export type SkillGraph = { nodes: string[]; edges: { a: string; b: string; weight: number }[] }

type Group = { skills: readonly string[] }

export function buildSkillGraph(
  groups: readonly Group[] = skillGroups,
  list: readonly { stack: readonly string[] }[] = projects,
): SkillGraph {
  const nodes = groups.flatMap((g) => [...g.skills])
  const order = new Map(nodes.map((n, i) => [n, i]))
  const weights = new Map<string, number>()
  const key = (a: string, b: string) =>
    order.get(a)! < order.get(b)! ? `${a}\0${b}` : `${b}\0${a}`
  for (const p of list) {
    const hit = [...new Set(p.stack.filter((s) => order.has(s)))]
    for (let i = 0; i < hit.length; i++)
      for (let j = i + 1; j < hit.length; j++) {
        const k = key(hit[i]!, hit[j]!)
        weights.set(k, (weights.get(k) ?? 0) + 1)
      }
  }
  const linked = new Set<string>()
  for (const k of weights.keys()) k.split('\0').forEach((s) => linked.add(s))
  for (const g of groups)
    for (const s of g.skills)
      if (!linked.has(s))
        for (const o of g.skills) if (o !== s && !weights.has(key(s, o))) weights.set(key(s, o), 0)
  const edges = [...weights].map(([k, weight]) => {
    const [a, b] = k.split('\0') as [string, string]
    return { a, b, weight }
  })
  return { nodes, edges }
}

export function neighbours(skill: string, graph: SkillGraph = buildSkillGraph()): string[] {
  const order = new Map(graph.nodes.map((n, i) => [n, i]))
  return graph.edges
    .filter((e) => e.a === skill || e.b === skill)
    .map((e) => ({ other: e.a === skill ? e.b : e.a, weight: e.weight }))
    .sort((x, y) => y.weight - x.weight || order.get(x.other)! - order.get(y.other)!)
    .slice(0, 3)
    .map((n) => n.other)
}

export function neighbourText(skill: string): string {
  const list = neighbours(skill)
  return list.length ? `${skill}: linked to ${list.join(', ')}` : `${skill}: no linked skills`
}

const LO = 0.06
const HI = 0.94
const MIN = 0.04
const clamp = (v: number) => Math.min(HI, Math.max(LO, v))

export function layoutGraph(graph: SkillGraph, seed = 5): Record<string, [number, number]> {
  const rand = seeded(seed)
  const n = graph.nodes.length
  const idx = new Map(graph.nodes.map((s, i) => [s, i]))
  const p = graph.nodes.map((): [number, number] => [
    LO + rand() * (HI - LO),
    LO + rand() * (HI - LO),
  ])
  const pt = (i: number) => p[i]!
  const push = (i: number, j: number, amount: number) => {
    let dx = pt(i)[0] - pt(j)[0]
    let dy = pt(i)[1] - pt(j)[1]
    let d = Math.hypot(dx, dy)
    if (d < 1e-6) {
      dx = rand() - 0.5
      dy = rand() - 0.5
      d = Math.hypot(dx, dy) || 1
    }
    const f = amount / d
    pt(i)[0] = clamp(pt(i)[0] + dx * f)
    pt(i)[1] = clamp(pt(i)[1] + dy * f)
    pt(j)[0] = clamp(pt(j)[0] - dx * f)
    pt(j)[1] = clamp(pt(j)[1] - dy * f)
  }
  for (let it = 0; it < 300; it++) {
    const step = 0.02 * (1 - it / 300) + 0.001
    for (let i = 0; i < n; i++)
      for (let j = i + 1; j < n; j++) {
        const d = Math.hypot(pt(i)[0] - pt(j)[0], pt(i)[1] - pt(j)[1])
        push(i, j, Math.min(step, 0.0005 / (d * d + 1e-4)))
      }
    for (const e of graph.edges) {
      if (!e.weight) continue
      const i = idx.get(e.a)!
      const j = idx.get(e.b)!
      const d = Math.hypot(pt(i)[0] - pt(j)[0], pt(i)[1] - pt(j)[1])
      if (d > 0.1) push(i, j, -Math.min(step, 0.002 * e.weight))
    }
  }
  // Hard guarantee: push apart any pair under the minimum distance.
  for (let pass = 0; pass < 200; pass++) {
    let moved = false
    for (let i = 0; i < n; i++)
      for (let j = i + 1; j < n; j++)
        if (Math.hypot(pt(i)[0] - pt(j)[0], pt(i)[1] - pt(j)[1]) < MIN + 1e-3) {
          push(i, j, 0.005)
          moved = true
        }
    if (!moved) break
  }
  return Object.fromEntries(
    graph.nodes.map((s, i) => [s, [pt(i)[0], pt(i)[1]] as [number, number]]),
  )
}
