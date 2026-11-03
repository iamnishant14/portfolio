import type { SiteConfig } from "@/types";

export const config: SiteConfig = {
  name: 'Nishant',
  role: 'Full-Stack Engineering Leader',
  location: 'Bengaluru, India',
  headline: 'designs and builds full-stack platforms that solve complex engineering challenges.',
  headlineFocus: 'complex engineering challenges.',
  summary:
    'I design and build robust full-stack platforms that solve complex engineering challenges. With 8+ years of experience, I specialize in creating scalable solutions that improve performance, reduce system downtime, and integrate AI-powered tooling to anticipate issues before they occur. My work bridges the gap between technical innovation and business impact.',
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
