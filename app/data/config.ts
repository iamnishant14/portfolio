import type { SiteConfig } from "@/types";

export const config: SiteConfig = {
  name: 'Nishant Sharma',
  bio: 'Full‑stack developer focused on building performant, accessible web applications.',
  social: {
    linkedin: 'https://www.linkedin.com/in/nishantsharma/',
    github: 'https://github.com/nishantsharma',
    twitter: 'https://twitter.com/nishantsharma',
  },
  navLinks: [
    { title: 'About', href: '/about' },
    { title: 'Projects', href: '/projects' },
    { title: 'Blog', href: '/blog' },
    { title: 'Contact', href: '/contact' },
  ],
}