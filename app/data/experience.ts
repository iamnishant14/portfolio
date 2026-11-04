import type { EarlierRole, Education, ImpactMetric, Role } from "@/types";

export const company = {
  name: 'JPMorgan Chase & Co.',
  location: 'Bengaluru, Karnataka, India',
  period: '2018 – Present',
}

// `before` and `after` only draw the bars, on one scale per panel. They aren't measurements, so never show them as text.
export const impact: ImpactMetric[] = [
  {
    label: 'Incident detection speed (MTTD)',
    change: '−50%',
    detail: 'Blast Radius network observability app',
    before: 100,
    after: 50,
    count: -50,
    wide: true,
  },
  {
    label: 'Application memory use',
    change: '−65%',
    detail: 'Network Infrastructure Service (Django, MVC)',
    before: 100,
    after: 35,
    count: -65,
  },
  {
    label: 'Database CPU use',
    change: '−50%',
    detail: 'Rolling cache, MySQL query optimization',
    before: 100,
    after: 50,
    count: -50,
  },
  {
    label: 'System downtime',
    change: '−60%',
    detail: '$500K saved annually',
    before: 100,
    after: 40,
    count: -60,
    wide: true,
  },
  {
    label: 'Legacy script runtime',
    change: '10 h → 20 min',
    detail: 'Capacity management scripts optimization',
    before: 100,
    after: 3.3,
    count: 20,
  },
  {
    label: 'Customer satisfaction',
    change: '+15%',
    detail: 'Interface redesigned around client feedback',
    before: 87,
    after: 100,
    count: 15,
  },
  {
    label: 'Capacity planning efficiency',
    change: '95%',
    detail: 'Capacity Management Tool Version 2',
    before: 0,
    after: 95,
    count: 95,
    single: true,
  },
]

export const roles: Role[] = [
  {
    id: 'lead',
    title: 'Technical Team Lead',
    period: 'Jan 2024 – Present',
    summary: 'Leading full-stack and AI-powered tooling for network infrastructure, driving innovation in observability, performance optimization, and system reliability.',
    highlights: [
      {
        metric: '−50%',
        text: 'Built Blast Radius, a full-stack network observability application (React, Django) using OpenAI APIs for incident impact summarization, natural-language queries over network data, and root-cause suggestions, reducing mean time to detect (MTTD) by 50%.',
      },
      { metric: '−60%', text: 'Reduced system downtime by 60%, resulting in $500K annual savings in operational costs and mitigating major incidents.' },
      { metric: '−65%', text: 'Optimized and reduced the Network Infrastructure Service application memory consumption by 65% using Django and MVC architecture.' },
      { metric: '−50%', text: 'Reduced database CPU consumption by 50% by implementing rolling cache techniques in the backend using MySQL query optimization.' },
      { metric: '−50%', text: 'Achieved a 50% reduction in deployment time by implementing automated CI/CD pipelines.' },
      { metric: '+15%', text: 'Boosted customer satisfaction by 15% by redesigning the user interface in line with client feedback.' },
      { metric: '50%', text: 'Drove the team to deliver newly designed components with a 50% improvement in development time for an infrastructure dashboard using ReactJS and Redux.' },
    ],
    skills: ['React', 'Redux', 'Django', 'MVC', 'MySQL', 'OpenAI API', 'CI/CD', 'Observability'],
  },
  {
    id: 'associate',
    title: 'Associate',
    period: 'Jan 2021 – Jan 2024',
    summary: 'Developed full-stack capacity management tooling and automated CI/CD pipelines, establishing technical leadership across the team.',
    highlights: [
      { metric: '95%', text: 'Developed Capacity Management Tool Version 2 (ReactJS, Django), reaching 100% utility and 95% efficiency in capacity planning and performance-metric analysis for a business location.' },
      { metric: '−70%', text: 'Created custom Active Directory authentication for more robust UI-to-backend communication, reducing login time by 70%.' },
      { metric: '−85%', text: 'Embedded fully automated CI/CD build processes for UI, backend, and database, reducing manual intervention by 85%.' },
      { metric: '95%', text: 'Reached a 95% client satisfaction rate by streamlining processes and implementing automation solutions.' },
    ],
    skills: ['React', 'Django', 'Active Directory', 'CI/CD', 'Automation'],
  },
  {
    id: 'engineer',
    title: 'Software Engineer II',
    period: 'Jan 2018 – Jan 2021',
    summary: 'Joined as a Technology Intern in Mumbai (Jan – Jul 2018), became a Software Engineer (Jul 2018 – Jan 2020), then a Software Engineer II (Jan 2020 – Jan 2021). Demonstrated growth from intern to senior engineer, contributing to core platform development.',
    highlights: [
      { metric: '10 h → 20 min', text: 'Reduced runtime of legacy capacity management scripts from ~10 hours to 20 minutes.' },
      { text: 'Developed Capacity Management Tool Version 1 with intensive CI/CD in Core Python for capacity analysis and failover scenarios across several locations.' },
      { text: 'Delivered a best-in-class customer experience for performance optimization and delivery of the capacity management tool.' },
    ],
    skills: ['Python', 'CI/CD', 'Performance Optimization', 'Algorithms'],
  },
]

export const earlierRoles: EarlierRole[] = [
  {
    title: 'Android SDK Developer',
    company: 'GPSDesk Infotech Pvt. Ltd.',
    period: 'May 2017 – Jul 2017',
    description: 'Built an Android SDK for an analytics app from scratch, with strict design constraints and a modular structure.',
    skills: ['Android', 'Android SDK'],
  },
  {
    title: 'Android Developer',
    company: 'TruCar.in',
    period: 'Mar 2017 – Apr 2017',
    description: 'Developed and enhanced the company’s Android app.',
    skills: ['Android'],
  },
]

export const education: Education[] = [
  {
    degree: 'Master of Computer Applications (MCA), Computer Programming',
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
