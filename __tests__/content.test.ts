import path from 'node:path'
import {
  earlierRoles,
  education,
  employer,
  languages,
  outcomes,
  person,
  projectById,
  projects,
  recognition,
  roles,
  skillLens,
} from '@/content/site'
import { normalise, pdfText, PHONE_PATTERN, root } from './helpers'

const resume = pdfText(path.join(root, 'public/resume.pdf'))
const lower = resume.toLowerCase()

/** True when the résumé contains this text, ignoring case, spacing and dash style. */
const onResume = (text: string) => lower.includes(normalise(text).toLowerCase())

describe('content/site.ts matches the résumé', () => {
  it('has the name, employer and location', () => {
    expect(onResume(`${person.firstName} ${person.lastName}`)).toBe(true)
    expect(onResume(person.role)).toBe(true)
    expect(onResume(employer.name)).toBe(true)
    expect(onResume(employer.location)).toBe(true)
  })

  it('has every role title and period', () => {
    for (const role of roles) {
      expect(onResume(role.title)).toBe(true)
      expect(onResume(role.period)).toBe(true)
    }
    for (const role of earlierRoles) {
      expect(onResume(role.title)).toBe(true)
      expect(onResume(role.company)).toBe(true)
      expect(onResume(role.period)).toBe(true)
    }
  })

  it('has every education entry, language and award', () => {
    for (const entry of education) {
      expect(onResume(entry.school)).toBe(true)
      expect(onResume(entry.period)).toBe(true)
    }
    for (const language of languages) expect(onResume(language.name)).toBe(true)
    for (const item of recognition) expect(onResume(item)).toBe(true)
  })

  it('uses only figures that appear on the résumé', () => {
    const figures = (text: string) => text.match(/\$?\d[\d,]*(?:\.\d+)?\s?[%K+]?/g) ?? []
    const claims = [
      person.summary,
      ...roles.flatMap((role) => [role.summary, ...role.highlights.map((h) => h.text)]),
      ...projects.flatMap((project) => [project.description, project.outcome]),
      ...outcomes.flatMap((row) => [
        row.metric,
        row.label,
        'delta' in row ? (row.delta ?? '') : '',
      ]),
    ]
    for (const claim of claims) {
      for (const figure of figures(claim)) {
        // Version numbers and dates are covered by the role tests.
        if (/^(1|2|19|20)\d{0,2}$/.test(figure.trim()) || /^\d{4}$/.test(figure.trim())) continue
        expect({ claim, figure, found: onResume(figure.trim()) }).toEqual({
          claim,
          figure,
          found: true,
        })
      }
    }
  })

  it('ties every outcome row to a real project and résumé-backed metric', () => {
    expect(outcomes.length).toBeGreaterThanOrEqual(4)
    for (const row of outcomes) {
      const project = projectById(row.projectId)
      expect({ id: row.id, project: project?.id }).toEqual({
        id: row.id,
        project: row.projectId,
      })
      expect(project?.systemCode).toBeTruthy()
      expect(row.skills.length).toBeGreaterThan(0)
      for (const skill of row.skills) {
        expect(skillLens).toContain(skill)
      }
    }
  })

  it('has no phone number and no private résumé link', () => {
    const all = JSON.stringify({ person, roles, earlierRoles, projects, outcomes, education })
    expect(all).not.toMatch(PHONE_PATTERN)
    expect(all).not.toContain('NishantResume')
    expect(person.resume.href).toBe('/resume.pdf')
  })

  it('gives every project a unique id, system code, and field shape', () => {
    const ids = projects.map((project) => project.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(new Set(projects.map((project) => project.shape)).size).toBe(projects.length)
    for (const project of projects) {
      expect(project.systemCode.length).toBeGreaterThan(0)
    }
  })
})
