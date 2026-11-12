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
    { title: 'Results', href: '#results' },
    { title: 'Experience', href: '#experience' },
    { title: 'Projects', href: '#projects' },
    { title: 'Skills', href: '#skills' },
    { title: 'Contact', href: '#contact' },
  ],
}
