import type { EarlierRole, Education, ImpactMetric, Role } from "@/types";

export const company = {
  name: 'JPMorgan Chase & Co.',
  location: 'Bengaluru, Karnataka, India',
  period: '2018 – Present',
}

// `before` and `after` only draw the bars, on one scale per panel. They aren't measurements, so never show them as text.
export const impact: ImpactMetric[] = [
  {
    label: 'Time to detect incidents',
    change: '−50%',
    detail: 'OpenAI-powered observability app',
    before: 100,
    after: 50,
    count: -50,
    wide: true,
  },
  {
    label: 'Application memory use',
    change: '−65%',
    detail: 'Network Infrastructure Service',
    before: 100,
    after: 35,
    count: -65,
  },
  {
    label: 'Database CPU use',
    change: '−50%',
    detail: 'Rolling cache, query optimization',
    before: 100,
    after: 50,
    count: -50,
  },
  {
    label: 'System downtime',
    change: '−60%',
    detail: '$500K saved each year',
    before: 100,
    after: 40,
    count: -60,
    wide: true,
  },
  {
    label: 'Legacy script runtime',
    change: '10 h → 20 min',
    detail: 'Capacity management scripts',
    before: 100,
    after: 3.3,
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
    detail: 'Capacity Management Tool v2',
    before: 0,
    after: 95,
    count: 95,
    single: true,
  },
]

export const roles: Role[] = [
  {
    id: 'lead',
    title: 'Full-Stack Engineering Leader',
    period: 'Jan 2024 – Present',
    summary: 'Leading full-stack and AI-powered tooling for network infrastructure, driving innovation in observability and system reliability.',
    highlights: [
      {
        metric: '−50%',
        text: 'Built a full-stack network observability app (React, Django) using OpenAI APIs for incident impact summaries, natural-language queries over network data, and root-cause suggestions, cutting mean time to detect network incidents.',
      },
      { metric: '−60%', text: 'Reduced system downtime, saving $500K a year in operational costs and mitigating major incidents.' },
      { metric: '−65%', text: 'Cut memory consumption of the Network Infrastructure Service application using Django and MVC architecture.' },
      { metric: '−50%', text: 'Reduced database CPU use with rolling cache techniques in the backend and MySQL query optimization.' },
      { metric: '−50%', text: 'Shortened deployment time by implementing automated CI/CD pipelines.' },
      { metric: '+15%', text: 'Raised customer satisfaction by redesigning the user interface in line with client feedback.' },
      { metric: '50%', text: 'Led the team to deliver newly designed infrastructure dashboard components (ReactJS, Redux) with a 50% improvement in development time.' },
    ],
    skills: ['React', 'Redux', 'Django', 'MVC', 'MySQL', 'OpenAI API', 'CI/CD', 'Observability'],
  },
  {
    id: 'associate',
    title: 'Senior Software Engineer',
    period: 'Jan 2021 – Jan 2024',
    summary: 'Rebuilt capacity planning tooling and automated how it ships, establishing myself as a technical lead in the team.',
    highlights: [
      { metric: '95%', text: 'Developed Capacity Management Tool v2 (ReactJS, Django), reaching 100% utility and 95% efficiency in capacity planning and performance-metric analysis for a business location.' },
      { metric: '−70%', text: 'Reduced login time with custom Active Directory authentication, making communication between the UI and backend more robust.' },
      { metric: '−85%', text: 'Cut manual intervention by embedding fully automated CI/CD builds for the UI, backend, and database.' },
      { metric: '95%', text: 'Reached a 95% client satisfaction rate by streamlining processes and implementing automation.' },
    ],
    skills: ['React', 'Django', 'Active Directory', 'CI/CD', 'Automation'],
  },
  {
    id: 'engineer',
    title: 'Software Engineer II',
    period: 'Jan 2018 – Jan 2021',
    summary: 'Joined as a Technology Intern in Mumbai (Jan – Jul 2018), became a Software Engineer (Jul 2018 – Jan 2020), then a Software Engineer II (Jan 2020 – Jan 2021). Demonstrated growth from intern to senior engineer, contributing to core platform development.',
    highlights: [
      { metric: '10 h → 20 min', text: 'Reduced the runtime of legacy capacity management scripts from about 10 hours to 20 minutes.' },
      { text: 'Developed Capacity Management Tool v1 in Core Python, with intensive CI/CD, for capacity analysis and failover scenarios across several locations.' },
      { text: 'Delivered a best-in-class customer experience through the performance and delivery of the capacity management tool.' },
    ],
    skills: ['Python', 'CI/CD', 'Performance Optimization'],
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
