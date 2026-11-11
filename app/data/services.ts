export interface Service {
  id: string;
  title: string;
  icon: string;
  description: string;
  tags: string[];
  href?: string;
}

export const services: Service[] = [
  {
    id: 'platforms',
    title: 'Full-Stack Platforms',
    icon: 'FaServer',
    description:
      'Enterprise-grade applications and microservices architecture — from React frontends to Django/Node backends, deployed on Kubernetes with full CI/CD.',
    tags: ['React', 'Django', 'Node.js', 'Kubernetes', 'Microservices'],
    href: '#projects',
  },
  {
    id: 'ai-systems',
    title: 'AI-Powered Systems',
    icon: 'FaBrain',
    description:
      'ML integration, intelligent observability, and automation — OpenAI-powered incident analysis, natural-language telemetry queries, and root-cause suggestions.',
    tags: ['OpenAI', 'Machine Learning', 'Observability', 'NLP', 'Automation'],
    href: '#projects',
  },
  {
    id: 'cloud-infra',
    title: 'Cloud Infrastructure',
    icon: 'FaCloud',
    description:
      'Scalable, resilient infrastructure — AWS/GCP, Docker, Terraform, monitoring stacks, and performance optimization reducing memory by 65% and downtime by 60%.',
    tags: ['AWS', 'GCP', 'Docker', 'Terraform', 'Performance'],
    href: '#projects',
  },
  {
    id: 'leadership',
    title: 'Team Leadership',
    icon: 'FaUsers',
    description:
      'Architecture reviews, mentoring, and delivery leadership — 8+ years scaling from Intern to Technical Team Lead, managing cross-functional delivery.',
    tags: ['Architecture', 'Mentoring', 'Delivery', 'Process', 'Strategy'],
    href: '#experience',
  },
]
