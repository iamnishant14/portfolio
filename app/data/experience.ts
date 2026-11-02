import type { EarlierRole, Education, ImpactMetric, Role } from "@/types";

export const company = {
  name: 'JPMorgan Chase & Co.',
  location: 'Bengaluru, Karnataka, India',
  period: '2018 – Present',
}

export const impact: ImpactMetric[] = [
  {
    label: 'Time to detect incidents',
    change: '−50%',
    detail: 'AI-powered observability app',
    remaining: 50,
  },
  {
    label: 'System downtime',
    change: '−60%',
    detail: '$500K saved each year',
    remaining: 40,
  },
  {
    label: 'Application memory use',
    change: '−65%',
    detail: 'Network Infrastructure Service',
    remaining: 35,
  },
  {
    label: 'Database CPU use',
    change: '−50%',
    detail: 'Rolling cache, query optimization',
    remaining: 50,
  },
  {
    label: 'Legacy script runtime',
    change: '10 h → 20 min',
    detail: 'Capacity management scripts',
    remaining: 3.3,
  },
]

export const roles: Role[] = [
  {
    title: 'Technical Team Lead',
    period: 'Jan 2024 – Present',
    summary: 'Leading full-stack and AI-powered tooling for network infrastructure.',
    highlights: [
      {
        metric: '−50%',
        text: 'Built a network observability app (React, Django, OpenAI APIs) with incident summaries, natural-language queries, and root-cause suggestions, cutting mean time to detect.',
      },
      { metric: '−60%', text: 'Reduced system downtime, saving $500K a year in operational costs and mitigating major incidents.' },
      { metric: '−65%', text: 'Cut memory consumption of the Network Infrastructure Service application (Django, MVC).' },
      { metric: '−50%', text: 'Reduced database CPU use with rolling cache techniques and MySQL query optimization.' },
      { metric: '−50%', text: 'Shortened deployment time by implementing automated CI/CD pipelines.' },
      { metric: '+15%', text: 'Raised customer satisfaction by redesigning the user interface around client feedback.' },
      { metric: '50%', text: 'Improved development time for new infrastructure dashboard components (ReactJS, Redux).' },
    ],
  },
  {
    title: 'Associate',
    period: 'Jan 2021 – Jan 2024',
    summary: 'Rebuilt capacity planning tooling and automated how it ships.',
    highlights: [
      { metric: '95%', text: 'Developed Capacity Management Tool v2 (ReactJS, Django), reaching 95% efficiency in capacity planning and performance analysis.' },
      { metric: '−70%', text: 'Reduced login time with custom Active Directory authentication between the UI and backend.' },
      { metric: '−85%', text: 'Cut manual intervention with fully automated CI/CD for UI, backend, and database.' },
      { metric: '95%', text: 'Reached a 95% client satisfaction rate by streamlining processes and automating them.' },
    ],
  },
  {
    title: 'Software Engineer II',
    period: 'Jan 2020 – Jan 2021',
    summary: 'Built the first capacity management tool and its delivery pipeline.',
    highlights: [
      { metric: '10 h → 20 min', text: 'Reduced the runtime of legacy capacity management scripts.' },
      { text: 'Developed Capacity Management Tool v1 in Core Python, with intensive CI/CD, for capacity analysis and failover scenarios across several locations.' },
    ],
  },
  {
    title: 'Software Engineer',
    period: 'Jul 2018 – Jan 2020',
    highlights: [],
  },
  {
    title: 'Technology Intern',
    period: 'Jan 2018 – Jul 2018',
    summary: 'Mumbai, India.',
    highlights: [],
  },
]

export const earlierRoles: EarlierRole[] = [
  {
    title: 'Android SDK Developer',
    company: 'GPSDesk Infotech Pvt. Ltd.',
    period: 'May 2017 – Jul 2017',
    description: 'Built an Android SDK for an analytics app from scratch, with strict design constraints and a modular structure.',
  },
  {
    title: 'Android Developer',
    company: 'TruCar.in',
    period: 'Mar 2017 – Apr 2017',
    description: 'Developed and enhanced the company’s Android app.',
  },
]

export const education: Education[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    school: 'National Institute of Technology Durgapur',
    period: '2015 – 2018',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'Birla Institute of Technology',
    period: '2012 – 2015',
  },
]

export const awards = ['97th percentile in Algorithms']

export const languages = [
  { name: 'English', level: 'Proficient' },
  { name: 'Hindi', level: 'Native' },
]
