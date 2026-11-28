export type Link = { label: string; href: string }

export type Person = {
  firstName: string
  lastName: string
  role: string
  employer: string
  location: string
  /** One line under the name. */
  roleLine: string
  /** Career path micro-line in the hero (site structure, not a résumé quote). */
  pathLine: string
  lede: string
  summary: string
  yearsLine: string
  email: string
  resume: { href: string; downloadName: string }
  siteUrl: string
  social: readonly Link[]
}

export type Highlight = {
  /** The headline figure, as written on the résumé. */
  metric?: string
  text: string
}

export type Role = {
  id: string
  title: string
  period: string
  summary: string
  highlights: readonly Highlight[]
  skills: readonly string[]
}

export type EarlierRole = {
  title: string
  company: string
  period: string
  description: string
  skills: readonly string[]
}

/**
 * Mix N field morph target for a project / ledger row (DESIGN.md).
 * rings = Blast Radius · bars = Capacity · rack = NIS · planes/keys = other.
 */
export type ProjectShape = 'planes' | 'rings' | 'bars' | 'rack' | 'keys'

export type Project = {
  id: string
  title: string
  kind: string
  /** Short system code on the ledger (site label for the named system). */
  systemCode: string
  description: string
  outcome: string
  stack: readonly string[]
  shape: ProjectShape
}

/** One résumé-backed metric row in the outcomes ledger (Hybrid D). */
export type Outcome = {
  id: string
  /** Headline figure as shown on the résumé / site. */
  metric: string
  /** Short label under the metric. */
  label: string
  /** Optional secondary line (e.g. dollar savings, before→after). */
  delta?: string
  /** Project id this row scrolls to. */
  projectId: string
  /** Skills lit in the skill lens for this row. */
  skills: readonly string[]
  /** Field radius severity for Mix N (Stage 10). */
  radius: number
}

export type SkillGroup = { title: string; skills: readonly string[] }

export type Education = { degree: string; school: string; period: string }

export type Language = { name: string; level: string }

/** Section chrome copy (not résumé quotes). */
export type Sections = {
  outcomes: { eyebrow: string; title: string; intro: string }
  cases: { eyebrow: string; title: string; intro: string }
  path: { eyebrow: string; title: string; intro: string }
  skills: { eyebrow: string; title: string; intro: string }
  contact: { eyebrow: string; title: string; intro: string }
}
