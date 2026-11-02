import type { SiteConfig } from "@/types";

export const config: SiteConfig = {
  name: 'Nishant',
  role: 'Technical Team Lead',
  location: 'Bengaluru, India',
  headline: 'builds full-stack platforms that catch problems sooner and keep systems running.',
  summary:
    'Technical Team Lead with 8+ years in software engineering, specializing in full-stack platforms, performance optimization, and AI-powered tooling.',
  email: 'nishantnks@hotmail.com',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://iamnishant14.vercel.app',
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/iamnishant14/' },
    { label: 'GitHub', href: 'https://github.com/iamnishant14' },
  ],
  navLinks: [
    { title: 'Results', href: '/#results' },
    { title: 'Experience', href: '/#experience' },
    { title: 'Projects', href: '/#projects' },
    { title: 'Skills', href: '/#skills' },
    { title: 'Contact', href: '/#contact' },
  ],
}
