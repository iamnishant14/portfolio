import type { Project } from "@/types";

// Every claim here restates the résumé. Add a figure only when the résumé has it.
export const projects: Project[] = [
  {
    id: 'ai-desk',
    title: 'AI Desk',
    kind: 'Personal project',
    description:
      'A full-stack platform for AI image, audio, and video generation with OpenAI APIs. React and Next.js front end, a Node.js middleware layer, and Django and FastAPI back-end services, hosted on Railway.',
    outcome: 'Built and deployed end to end as a personal project.',
    techStack: ['React', 'Next.js', 'Node.js', 'Django', 'FastAPI', 'OpenAI API', 'Railway'],
    flow: ['React / Next.js', 'Node.js', 'Django + FastAPI', 'OpenAI API'],
    featured: true,
  },
  {
    id: 'network-observability',
    title: 'Blast Radius · AI Network Observability',
    kind: 'JPMorgan Chase & Co.',
    description:
      'A full-stack network observability application in React and Django. It uses OpenAI APIs to summarize incident impact, answer natural-language queries over network data, and suggest root causes.',
    outcome: 'Cut mean time to detect (MTTD) network incidents by 50%.',
    techStack: ['React', 'Django', 'OpenAI API', 'Observability'],
    flow: ['React', 'Django', 'OpenAI API'],
  },
  {
    id: 'capacity-management',
    title: 'Capacity Management Tool',
    kind: 'JPMorgan Chase & Co.',
    description:
      'A tool for capacity analysis and failover scenarios across several locations. Version 1 ran on Core Python with CI/CD. Version 2 moved to ReactJS and Django, with custom Active Directory authentication and automated builds.',
    outcome: 'Reached 95% efficiency and 100% utility in capacity planning for a business location, and cut legacy script runtime from about 10 hours to 20 minutes.',
    techStack: ['Python', 'React', 'Django', 'Active Directory', 'CI/CD'],
    flow: ['v1 Core Python', 'v2 React + Django'],
  },
  {
    id: 'network-infrastructure-service',
    title: 'Network Infrastructure Service',
    kind: 'JPMorgan Chase & Co.',
    description:
      'Reworked the service back end with Django and MVC architecture, rolling cache techniques, and MySQL query optimization.',
    outcome: 'Cut application memory consumption by 65% and database CPU consumption by 50%.',
    techStack: ['Django', 'MVC', 'MySQL', 'Caching', 'Query Optimization'],
    flow: ['Django MVC', 'Rolling cache', 'MySQL'],
  },
  {
    id: 'feed-k',
    title: 'Feed K',
    kind: 'Android app · 2017 – 2018',
    description: 'A custom Android keyboard app with custom emoticon support.',
    outcome: 'Deployed the APK, which reached 3,000+ active downloads.',
    techStack: ['Android'],
    flow: ['Custom keyboard', 'Emoticons', 'APK'],
  },
]
