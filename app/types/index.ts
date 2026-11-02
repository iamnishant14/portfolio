// app/types/index.ts
export interface Skill {
  id: string;
  name: string;
  proficiency: number; // 0-100 percentage
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string; // relative path or external URL
  liveDemo?: string;
  repo?: string;
  techStack: string[];
  featured?: boolean;
}

export interface SiteConfig {
  name: string;
  bio: string;
  social: Record<string, string>;
  navLinks: { title: string; href: string }[];
}
