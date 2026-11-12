import type { EarlierRole, Education, ImpactMetric, Milestone, Role } from "@/types";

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
    detail: 'Blast Radius AI observability platform',
    before: 100,
    after: 50,
    count: -50,
    wide: true,
  },
  {
    label: 'Application memory use',
    change: '−65%',
    detail: 'Network Infrastructure Service (Django)',
    before: 100,
    after: 35,
    count: -65,
  },
  {
    label: 'Database CPU use',
    change: '−50%',
    detail: 'Rolling cache & MySQL query tuning',
    before: 100,
    after: 50,
    count: -50,
  },
  {
    label: 'System downtime',
    change: '−60%',
    detail: '$500K saved annually in operations',
    before: 100,
    after: 40,
    count: -60,
    wide: true,
  },
  {
    label: 'Legacy script runtime',
    change: '10 h → 20 min',
    detail: 'Capacity management re-architecture',
    before: 100,
    after: 3.3,
  },
  {
    label: 'Customer satisfaction',
    change: '+15%',
    detail: 'Redesigned interface on client feedback',
    before: 87,
    after: 100,
    count: 15,
  },
  {
    label: 'Capacity planning efficiency',
    change: '95%',
    detail: 'Tool v2 reaching 100% utility',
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
    summary: 'Leading full-stack engineering and AI-driven tooling for network infrastructure, driving platform reliability, performance optimization, and team delivery.',
    highlights: [
      {
        metric: '−50%',
        text: 'Conceived and engineered Blast Radius, a full-stack network observability application (React, Django) utilizing OpenAI APIs for incident impact summarization, natural-language telemetry querying, and root-cause suggestions, cutting MTTD by 50%.',
      },
      { metric: '−60%', text: 'Reduced system downtime by 60%, delivering $500K in annual operational cost savings and mitigating critical enterprise incidents.' },
      { metric: '−65%', text: 'Optimized the Network Infrastructure Service application, slashing memory consumption by 65% via Django MVC architecture.' },
      { metric: '−50%', text: 'Halved database CPU utilization by implementing backend rolling cache strategies and deep MySQL query optimizations.' },
      { metric: '−50%', text: 'Accelerated deployment velocity by 50% through automated CI/CD build and delivery pipelines.' },
      { metric: '+15%', text: 'Boosted customer satisfaction by 15% through user-centered interface redesigns aligned with client feedback.' },
      { metric: '50%', text: 'Led and directed the engineering squad to deliver newly architected components with a 50% improvement in development time for an infrastructure dashboard using ReactJS and Redux.' },
    ],
    skills: ['React', 'Redux', 'Django', 'MVC', 'MySQL', 'OpenAI API', 'CI/CD', 'Observability'],
  },
  {
    id: 'associate',
    title: 'Associate',
    period: 'Jan 2021 – Jan 2024',
    summary: 'Architected full-stack capacity management tooling and enterprise automation pipelines, establishing technical leadership and cross-team delivery standards.',
    highlights: [
      { metric: '95%', text: 'Architected Capacity Management Tool Version 2 (ReactJS, Django), reaching 100% business utility and 95% efficiency in capacity planning and performance analysis.' },
      { metric: '−70%', text: 'Engineered custom Active Directory authentication for hardened UI-to-backend communication, reducing login latency by 70%.' },
      { metric: '−85%', text: 'Built fully automated CI/CD pipelines across UI, backend, and database tiers, eliminating 85% of manual operational interventions.' },
      { metric: '95%', text: 'Maintained a 95% client satisfaction rate by standardizing operational workflows and delivering robust automation tooling.' },
    ],
    skills: ['React', 'Django', 'Active Directory', 'CI/CD', 'Automation'],
  },
  {
    id: 'engineer',
    title: 'Software Engineer II',
    period: 'Jan 2018 – Jan 2021',
    summary: 'Joined as a Technology Intern in Mumbai (Jan – Jul 2018), became a Software Engineer (Jul 2018 – Jan 2020), then a Software Engineer II (Jan 2020 – Jan 2021). Demonstrated continuous progression from intern to senior engineer, engineering core distributed platforms, automation pipelines, and high-performance algorithms.',
    highlights: [
      { metric: '10 h → 20 min', text: 'Re-architected legacy capacity management batch processing, reducing script runtime from ~10 hours down to 20 minutes.' },
      { text: 'Engineered Capacity Management Tool Version 1 in Core Python with comprehensive CI/CD for multi-location failover analysis.' },
      { text: 'Delivered customer-centric performance optimizations and resilient release delivery for the capacity management suite.' },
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

// The career at a glance. Every entry restates a role or degree above.
export const milestones: Milestone[] = [
  { year: '2012', title: 'Started a BCA', text: 'Bachelor of Computer Applications at Birla Institute of Technology, 2012 – 2015.', tag: 'Education' },
  { year: '2015', title: 'MCA at NIT Durgapur', text: 'Master of Computer Applications, Computer Programming, 2015 – 2018.', tag: 'Education' },
  { year: '2017', title: 'First shipped code', text: 'Built an Android SDK for an analytics app at GPSDesk Infotech, after work on the TruCar.in Android app.', tag: 'Android' },
  { year: '2018', title: 'Joined JPMorgan Chase', text: 'Started as a Technology Intern in Mumbai in January, and became a Software Engineer in July.', tag: 'JPMorgan Chase' },
  { year: '2020', title: 'Software Engineer II', text: 'Re-architected capacity batch processing, cutting a script from about 10 hours to 20 minutes.', tag: 'Promotion' },
  { year: '2021', title: 'Associate', text: 'Architected Capacity Management Tool v2 in React and Django, with custom Active Directory sign-in.', tag: 'Promotion' },
  { year: '2024', title: 'Technical Team Lead', text: 'Leading the squad behind Blast Radius, the AI network observability platform that cut MTTD by 50%.', tag: 'Leadership' },
]
