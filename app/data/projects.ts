import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: 'ai-desk',
    title: 'AI Desk',
    kind: 'Personal project',
    description:
      'Built and deployed a full-stack platform for AI image, audio, and video generation using OpenAI APIs; React/Next.js with a Node.js middleware layer, Django and FastAPI backend services, hosted on Railway.',
    outcome: 'React/Next.js front end, a Node.js middleware layer, and Django and FastAPI backend services, hosted on Railway.',
    techStack: ['React', 'Next.js', 'Node.js', 'Django', 'FastAPI', 'OpenAI API', 'Railway'],
    flow: ['React / Next.js', 'Node.js', 'Django + FastAPI', 'OpenAI API'],
    featured: true,
  },
  {
    id: 'network-observability',
    title: 'Blast Radius · AI Network Observability',
    kind: 'JPMorgan Chase & Co.',
    description:
      'Built Blast Radius, a full-stack network observability application (React, Django) using OpenAI APIs for incident impact summarization, natural-language queries over network data, and root-cause suggestions.',
    outcome: 'Cut mean time to detect (MTTD) network incidents by 50%.',
    techStack: ['React', 'Django', 'OpenAI API', 'Observability'],
    flow: ['React', 'Django', 'OpenAI API'],
  },
  {
    id: 'capacity-management',
    title: 'Capacity Management Tool',
    kind: 'JPMorgan Chase & Co.',
    description:
      'Developed Version 1 in Core Python with intensive CI/CD for capacity analysis across locations. Developed Version 2 in ReactJS and Django reaching 100% utility and 95% efficiency in capacity planning and performance metrics.',
    outcome: 'Reached 95% planning efficiency, and took legacy scripts from ~10 hours to 20 minutes.',
    techStack: ['Python', 'React', 'Django', 'Active Directory', 'CI/CD'],
    flow: ['v1 Core Python', 'v2 React + Django'],
  },
  {
    id: 'network-infrastructure-service',
    title: 'Network Infrastructure Service',
    kind: 'JPMorgan Chase & Co.',
    description:
      'Optimized and reduced application memory consumption by 65% and database CPU by 50% using Django, MVC architecture, rolling cache techniques, and MySQL query optimization.',
    outcome: 'Cut memory use by 65% and database CPU use by 50%.',
    techStack: ['Django', 'MVC', 'MySQL', 'Caching', 'Query Optimization'],
    flow: ['Django MVC', 'Rolling cache', 'MySQL'],
  },
  {
    id: 'feed-k',
    title: 'Feed K',
    kind: 'Android app · 2017 – 2018',
    description: 'Android custom keyboard app with custom emoticon support; deployed APK with 3000+ active downloads.',
    outcome: 'Deployed as an APK with 3000+ active downloads.',
    techStack: ['Android'],
    flow: ['Custom keyboard', 'Emoticons', 'APK'],
  },
]
