import { projects, roles } from '@/content/site'
import type { Project } from '@/content/types'

export { buildSkillGraph, neighbours, neighbourText } from './skills-graph'
export type { SkillGraph, SkillEdge } from './skills-graph'

export type Episode = {
  number: number
  code: string
  metric?: string
  text: string
}

export type Season = {
  number: number
  title: string
  period: string
  summary: string
  episodes: Episode[]
}

export function episodeCode(season: number, episode: number): string {
  return `S${String(season).padStart(2, '0')}E${String(episode).padStart(2, '0')}`
}

export function seasons(): Season[] {
  const chronological = [...roles].reverse()
  return chronological.map((role, index) => {
    const number = index + 1
    const episodes: Episode[] = role.highlights.map((highlight, episodeIndex) => {
      const episodeNumber = episodeIndex + 1
      return {
        number: episodeNumber,
        code: episodeCode(number, episodeNumber),
        ...('metric' in highlight ? { metric: highlight.metric } : {}),
        text: highlight.text,
      }
    })
    return {
      number,
      title: role.title,
      period: role.period,
      summary: role.summary,
      episodes,
    }
  })
}

/**
 * Topic slug: segment of `kind` before first `·`, lowercased.
 * Replace each run of non-alphanumerics with one `-`, trim leading/trailing dashes.
 */
export function topicSlug(kind: string): string {
  const segment = kind.split('·')[0]!.toLowerCase()
  return segment.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

export type KafkaMessage = {
  topic: string
  partition: number
  offset: number
  key: string
  project: Project
}

export type KafkaTopic = {
  name: string
  messages: KafkaMessage[]
}

export function topics(): KafkaTopic[] {
  const bySlug = new Map<string, KafkaMessage[]>()
  const slugOrder: string[] = []

  for (const project of projects) {
    const slug = topicSlug(project.kind)
    if (!bySlug.has(slug)) {
      bySlug.set(slug, [])
      slugOrder.push(slug)
    }
    const messages = bySlug.get(slug)!
    const offset = messages.length
    messages.push({
      topic: slug,
      partition: 0,
      offset,
      key: project.id,
      project: project as Project,
    })
  }

  return slugOrder.map((name) => ({ name, messages: bySlug.get(name)! }))
}
