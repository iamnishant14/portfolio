export type Link = { label: string; href: string }

export type Person = {
  firstName: string
  lastName: string
  role: string
  employer: string
  location: string
  /** One line under the name. */
  roleLine: string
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

/** The 3D field morphs into this shape at the project (plan, step 6). */
export type ProjectShape = 'planes' | 'rings' | 'bars' | 'rack' | 'keys'

export type Project = {
  id: string
  title: string
  kind: string
  description: string
  outcome: string
  stack: readonly string[]
  shape: ProjectShape
}

export type SkillGroup = { title: string; skills: readonly string[] }

export type Education = { degree: string; school: string; period: string }

export type Language = { name: string; level: string }
