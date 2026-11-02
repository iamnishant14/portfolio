import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: 'ai-desk',
    title: 'AI Desk',
    kind: 'Personal project',
    description:
      'A full-stack platform for AI image, audio, and video generation using OpenAI APIs, built and deployed end to end.',
    outcome: 'React/Next.js front end, a Node.js middleware layer, and Django and FastAPI services, hosted on Railway.',
    techStack: ['Next.js', 'Node.js', 'Django', 'FastAPI', 'OpenAI API', 'Railway'],
    featured: true,
  },
  {
    id: 'network-observability',
    title: 'AI network observability',
    kind: 'JPMorgan Chase & Co.',
    description:
      'A network observability app that summarizes incident impact, answers natural-language questions about network data, and suggests root causes.',
    outcome: 'Cut mean time to detect network incidents by 50%.',
    techStack: ['React', 'Django', 'OpenAI API'],
  },
  {
    id: 'feed-k',
    title: 'Feed K',
    kind: 'Android app · 2017 – 2018',
    description: 'A custom Android keyboard with custom emoticon support.',
    outcome: 'Deployed as an APK with 3000+ active downloads.',
    techStack: ['Android'],
  },
]
