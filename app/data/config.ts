import type { SiteConfig } from "@/types";

export const config: SiteConfig = {
  name: 'Nishant',
  lastName: 'Sharma',
  role: 'Technical Team Lead',
  location: 'Bengaluru, India',
  // The hero headline: the name, then these two lines
  tagline: ['builds systems', 'that stay up.'],
  lede: 'Technical Team Lead at JPMorgan Chase & Co. in Bengaluru. I build network observability and capacity tools, and lead the team that ships them.',
  heroStats: [
    { value: '8+', label: 'Years at JPMorgan Chase' },
    { value: '−60%', label: 'System downtime' },
    { value: '$500K', label: 'Saved a year' },
  ],
  headline: 'builds full-stack platforms, AI-powered observability, and automation.',
  headlineFocus: 'AI-powered observability, and automation.',
  summary:
    'Technical Team Lead with 8+ years in software engineering, specializing in full-stack platforms, performance optimization, and AI-powered tooling. Built an OpenAI-integrated network observability application that cut incident MTTD by 50%, reduced system downtime by 60% (saving $500K annually), and cut application memory consumption by 65%.',
  email: 'nishantnks@hotmail.com',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://iamnishant14.vercel.app',
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/iamnishant14/' },
    { label: 'GitHub', href: 'https://github.com/iamnishant14' },
  ],
  navLinks: [
    { title: 'Results', href: '#results' },
    { title: 'Experience', href: '#experience' },
    { title: 'Projects', href: '#projects' },
    { title: 'Skills', href: '#skills' },
    { title: 'Contact', href: '#contact' },
  ],
}
