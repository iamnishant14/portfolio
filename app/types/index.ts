// app/types/index.ts
export interface NavLink {
  title: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  lastName: string;
  role: string;
  location: string;
  tagline: [string, string];
  lede: string;
  heroStats: { value: string; label: string }[];
  /** Site-relative path to a portrait in public/. The ID card shows initials without it. */
  portrait?: string;
  headline: string;
  headlineFocus: string;
  summary: string;
  email: string;
  siteUrl: string;
  social: { label: string; href: string }[];
  navLinks: NavLink[];
}

export interface ImpactMetric {
  label: string;
  change: string;
  detail: string;
  before: number;
  after: number;
  count?: number;
  wide?: boolean;
  single?: boolean;
}

export interface Highlight {
  metric?: string;
  text: string;
}

export interface Role {
  id: string;
  title: string;
  period: string;
  summary?: string;
  highlights: Highlight[];
  skills: string[];
}

export interface EarlierRole {
  title: string;
  company: string;
  period: string;
  description: string;
  skills: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
}

export interface Project {
  id: string;
  title: string;
  kind: string;
  description: string;
  outcome?: string;
  techStack: string[];
  flow: string[];
  liveDemo?: string;
  repo?: string;
  featured?: boolean;
}

export interface Milestone {
  year: string;
  title: string;
  text: string;
  tag: string;
}

export interface SkillUse {
  name: string;
  type: string;
  href: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}
