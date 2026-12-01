import { projects, roles } from '@/content/site'
import type { Role } from '@/content/types'
import { seasons, topics } from '@/lib/room-content'

describe('seasons', () => {
  it('runs oldest role first, numbered from 1', () => {
    expect(seasons().map((s) => [s.number, s.title])).toEqual([
      [1, 'Software Engineer II'],
      [2, 'Associate'],
      [3, 'Technical Team Lead'],
    ])
  })

  it('turns every highlight into one episode, in order', () => {
    for (const s of seasons()) {
      const role = (roles as readonly Role[]).find((r) => r.title === s.title)!
      expect(s.period).toBe(role.period)
      expect(s.episodes.map((e) => e.text)).toEqual(role.highlights.map((h) => h.text))
      expect(s.episodes.map((e) => e.metric)).toEqual(role.highlights.map((h) => h.metric))
      expect(s.episodes.map((e) => e.number)).toEqual(role.highlights.map((_, i) => i + 1))
    }
  })
})

describe('topics', () => {
  it('names topics from the project kind, in first-appearance order', () => {
    expect(topics().map((t) => t.name)).toEqual([
      'personal-project',
      'jpmorgan-chase-co',
      'android-app',
    ])
  })

  it('holds every project exactly once, offsets from 0 per topic', () => {
    const ids = topics().flatMap((t) => t.messages.map((m) => m.project.id))
    expect([...ids].sort()).toEqual(projects.map((p) => p.id).sort())
    for (const t of topics()) {
      expect(t.messages.map((m) => m.offset)).toEqual(t.messages.map((_, i) => i))
    }
  })

  it('never mentions NetGenie', () => {
    expect(JSON.stringify(topics())).not.toMatch(/netgenie/i)
  })
})
