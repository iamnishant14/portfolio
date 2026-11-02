export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  image: string
  liveDemo?: string
  repo?: string
  techStack: string[]
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: 'portfolio',
    title: 'Portfolio Website',
    description: 'A modern, responsive portfolio built with Next.js, React, and Tailwind CSS.',
  tags: ['React', 'Next.js', 'Tailwind', 'Framer Motion'],
  image: '/assets/portfolio.png',
  liveDemo: 'https://portfolio.example.com',
  repo: 'https://github.com/nishantsharma/portfolio',
    techStack: ['React', 'TypeScript', 'Tailwind', 'Next.js'],
    featured: true,
  },
]