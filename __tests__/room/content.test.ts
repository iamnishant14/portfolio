import { projects, roles } from '@/content/site'
import { buildSkillGraph, episodeCode, seasons, topicSlug, topics } from '@/lib/room/content'
import { PHONE_PATTERN } from '../helpers'

const SITCOM_DENY = ['friends', 'seinfeld', 'office', 'sitcom']

describe('room content — experience (seasons)', () => {
  const chronological = [...roles].reverse()

  it('maps oldest role to season 1 with expected titles', () => {
    const list = seasons()
    expect(list).toHaveLength(roles.length)
    expect(list.map((s) => s.title)).toEqual([
      'Software Engineer II',
      'Associate',
      'Technical Team Lead',
    ])
    expect(list.map((s) => s.number)).toEqual([1, 2, 3])
  })

  it('mirrors period, summary, and every episode field from roles (oldest first)', () => {
    const list = seasons()
    list.forEach((season, i) => {
      const role = chronological[i]!
      expect(season.period).toBe(role.period)
      expect(season.summary).toBe(role.summary)
      expect(season.episodes).toHaveLength(role.highlights.length)
      season.episodes.forEach((ep, j) => {
        const h = role.highlights[j]!
        expect(ep.number).toBe(j + 1)
        expect(ep.code).toBe(episodeCode(season.number, ep.number))
        expect(ep.text).toBe(h.text)
        if ('metric' in h) expect(ep.metric).toBe(h.metric)
        else expect(ep.metric).toBeUndefined()
      })
    })
  })

  it('formats episode codes with zero-padded season and episode', () => {
    expect(episodeCode(3, 1)).toBe('S03E01')
    expect(episodeCode(1, 12)).toBe('S01E12')
  })
})

describe('room content — projects (topics)', () => {
  it('slugifies kind segment before middle dot', () => {
    expect(topicSlug('JPMorgan Chase & Co.')).toBe('jpmorgan-chase-co')
    expect(topicSlug('Personal project')).toBe('personal-project')
    expect(topicSlug('Android app · 2017 – 2018')).toBe('android-app')
  })

  it('lists topics in first-seen slug order', () => {
    expect(topics().map((t) => t.name)).toEqual([
      'personal-project',
      'jpmorgan-chase-co',
      'android-app',
    ])
  })

  it('places every project exactly once with kafka invariants', () => {
    const all = topics().flatMap((t) => t.messages)
    expect(all).toHaveLength(projects.length)
    const ids = all.map((m) => m.project.id).sort()
    expect(ids).toEqual(projects.map((p) => p.id).sort())

    for (const topic of topics()) {
      topic.messages.forEach((m, offset) => {
        expect(m.partition).toBe(0)
        expect(m.offset).toBe(offset)
        expect(m.key).toBe(m.project.id)
        expect(m.topic).toBe(topic.name)
      })
    }
  })

  it('does not mention NetGenie', () => {
    expect(JSON.stringify(topics())).not.toMatch(/netgenie/i)
  })
})

describe('room content — IP and privacy', () => {
  it('does not use copyrighted sitcom titles in season or topic names', () => {
    const names = [...seasons().map((s) => s.title), ...topics().map((t) => t.name)]
    for (const name of names) {
      const lower = name.toLowerCase()
      for (const banned of SITCOM_DENY) {
        expect(lower).not.toBe(banned)
        expect(lower.split(/[\s-]+/)).not.toContain(banned)
      }
    }
  })

  it('serialized helpers contain no phone pattern or NishantResume', () => {
    const blob = JSON.stringify({
      seasons: seasons(),
      topics: topics(),
      graph: buildSkillGraph(),
    })
    expect(blob).not.toMatch(PHONE_PATTERN)
    expect(blob).not.toContain('NishantResume')
  })
})
