// app/types/index.ts
export interface NavLink {
  title: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  role: string;
  location: string;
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
  liveDemo?: string;
  repo?: string;
  featured?: boolean;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}
