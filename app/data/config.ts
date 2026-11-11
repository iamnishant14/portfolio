import type { SiteConfig } from "@/types";

export const config: SiteConfig = {
  name: 'Nishant',
  role: 'Technical Team Lead',
  location: 'Bengaluru, India',
  headline: 'architects high-scale platforms, AI-driven observability, and resilient enterprise systems.',
  headlineFocus: 'AI-driven observability, and resilient enterprise systems.',
  summary:
    'Technical Team Lead with 8+ years architecting mission-critical platforms, high-throughput microservices, and AI-powered infrastructure at JPMorgan Chase. Engineered an OpenAI-integrated observability platform cutting MTTD by 50%, reduced system downtime by 60% ($500K annual savings), and optimized application memory footprint by 65%.',
  email: 'nishantnks@hotmail.com',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://iamnishant14.vercel.app',
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/iamnishant14/' },
    { label: 'GitHub', href: 'https://github.com/iamnishant14' },
  ],
  navLinks: [
    { title: 'Results', href: '/#results' },
    { title: 'Experience', href: '/#experience' },
    { title: 'Services', href: '/#services' },
    { title: 'Projects', href: '/#projects' },
    { title: 'Skills', href: '/#skills' },
    { title: 'Contact', href: '/#contact' },
  ],
}
