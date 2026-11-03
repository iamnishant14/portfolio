import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: 'ai-desk',
    title: 'AI Desk',
    kind: 'Personal project',
    description:
      'A full-stack platform for AI image, audio, and video generation using OpenAI APIs, built and deployed end to end.',
    outcome: 'React/Next.js front end, a Node.js middleware layer, and Django and FastAPI backend services, hosted on Railway.',
    techStack: ['React', 'Next.js', 'Node.js', 'Django', 'FastAPI', 'OpenAI API', 'Railway'],
    flow: ['React / Next.js', 'Node.js', 'Django + FastAPI', 'OpenAI API'],
    featured: true,
  },
  {
    id: 'network-observability',
    title: 'AI network observability',
    kind: 'JPMorgan Chase & Co.',
    description:
      'A full-stack app that summarizes incident impact, answers natural-language questions about network data, and suggests root causes.',
    outcome: 'Cut mean time to detect network incidents by 50%.',
    techStack: ['React', 'Django', 'OpenAI API', 'Observability'],
    flow: ['React', 'Django', 'OpenAI API'],
  },
  {
    id: 'capacity-management',
    title: 'Capacity Management Tool',
    kind: 'JPMorgan Chase & Co.',
    description:
      'Version 1 in Core Python analyzed capacity and failover scenarios across several locations. Version 2 rebuilt it in ReactJS and Django for capacity planning and performance-metric analysis.',
    outcome: 'Reached 95% planning efficiency, and took legacy scripts from about 10 hours to 20 minutes.',
    techStack: ['Python', 'React', 'Django', 'Active Directory', 'CI/CD'],
    flow: ['v1 Core Python', 'v2 React + Django'],
  },
  {
    id: 'network-infrastructure-service',
    title: 'Network Infrastructure Service',
    kind: 'JPMorgan Chase & Co.',
    description:
      'Performance work on the service application and its database, using MVC architecture, a rolling cache in the backend, and MySQL query optimization.',
    outcome: 'Cut memory use by 65% and database CPU use by 50%.',
    techStack: ['Django', 'MVC', 'MySQL', 'Caching', 'Query Optimization'],
    flow: ['Django MVC', 'Rolling cache', 'MySQL'],
  },
  {
    id: 'feed-k',
    title: 'Feed K',
    kind: 'Android app · Bengaluru · 2017 – 2018',
    description: 'A custom Android keyboard app with custom emoticon support.',
    outcome: 'Deployed as an APK with 3000+ active downloads.',
    techStack: ['Android'],
    flow: ['Custom keyboard', 'Emoticons', 'APK'],
  },
]
