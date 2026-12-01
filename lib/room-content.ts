import { projects, roles } from '@/content/site'
import type { Project, Role } from '@/content/types'

/** The TV station: each role is a season, each highlight an episode. */
export type Episode = { number: number; metric?: string; text: string }
export type Season = {
  number: number
  title: string
  period: string
  summary: string
  episodes: Episode[]
}

/** The monitor station: projects are messages on topics, one per project kind. */
export type Message = { offset: number; project: Project }
export type Topic = { name: string; messages: Message[] }

/** Seasons run oldest role first; `roles` in content is newest first. */
export function seasons(): Season[] {
  const all: readonly Role[] = roles
  return [...all].reverse().map((role, i) => ({
    number: i + 1,
    title: role.title,
    period: role.period,
    summary: role.summary,
    episodes: role.highlights.map((h, j) => ({ number: j + 1, metric: h.metric, text: h.text })),
  }))
}

/** Topic name: the part of `kind` before any `·`, as a slug. */
function topicName(kind: string): string {
  return kind
    .split('·')[0]!
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function topics(): Topic[] {
  const byName = new Map<string, Topic>()
  for (const project of projects) {
    const name = topicName(project.kind)
    const topic = byName.get(name) ?? { name, messages: [] }
    topic.messages.push({ offset: topic.messages.length, project })
    byName.set(name, topic)
  }
  return [...byName.values()]
}
