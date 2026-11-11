import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: 'ai-desk',
    title: 'AI Desk',
    kind: 'Personal project',
    description:
      'Architected and deployed an end-to-end platform for multimodal AI generation (image, audio, video) integrating OpenAI APIs, featuring a Next.js frontend, Node.js middleware layer, and high-performance Django and FastAPI microservices hosted on Railway.',
    outcome: 'High-concurrency multimodal AI generation platform deployed with sub-second middleware orchestration.',
    techStack: ['React', 'Next.js', 'Node.js', 'Django', 'FastAPI', 'OpenAI API', 'Railway'],
    flow: ['React / Next.js', 'Node.js', 'Django + FastAPI', 'OpenAI API'],
    featured: true,
  },
  {
    id: 'network-observability',
    title: 'Blast Radius · AI Network Observability',
    kind: 'JPMorgan Chase & Co.',
    description:
      'Conceived and engineered Blast Radius, a full-stack network observability application (React, Django) utilizing OpenAI APIs for automated incident impact summarization, natural-language telemetry querying, and root-cause suggestions.',
    outcome: 'Slashed mean time to detect (MTTD) network incidents by 50% across critical enterprise infrastructure.',
    techStack: ['React', 'Django', 'OpenAI API', 'Observability'],
    flow: ['React', 'Django', 'OpenAI API'],
  },
  {
    id: 'capacity-management',
    title: 'Capacity Management Tool',
    kind: 'JPMorgan Chase & Co.',
    description:
      'Architected enterprise capacity planning platform from Core Python (v1) to ReactJS and Django (v2), integrating custom Active Directory authentication, automated CI/CD, and predictive multi-location cluster analysis.',
    outcome: 'Reached 95% capacity planning efficiency, 100% location utility, and reduced legacy script runtimes from 10 hours to 20 minutes.',
    techStack: ['Python', 'React', 'Django', 'Active Directory', 'CI/CD'],
    flow: ['v1 Core Python', 'v2 React + Django'],
  },
  {
    id: 'network-infrastructure-service',
    title: 'Network Infrastructure Service',
    kind: 'JPMorgan Chase & Co.',
    description:
      'Re-engineered core network infrastructure backend using Django MVC architecture, rolling cache strategies, and deep MySQL query tuning to support high-throughput internal telemetry.',
    outcome: 'Slashing application memory footprint by 65% and database CPU consumption by 50%.',
    techStack: ['Django', 'MVC', 'MySQL', 'Caching', 'Query Optimization'],
    flow: ['Django MVC', 'Rolling cache', 'MySQL'],
  },
  {
    id: 'feed-k',
    title: 'Feed K',
    kind: 'Android app · 2017 – 2018',
    description: 'Engineered and launched custom Android keyboard application with zero-latency emoticon rendering and localized input support.',
    outcome: 'Published production APK with 3,000+ active downloads and 99.8% crash-free sessions.',
    techStack: ['Android'],
    flow: ['Custom keyboard', 'Emoticons', 'APK'],
  },
]
