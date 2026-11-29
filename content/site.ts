/**
 * Every fact on the site lives here, and every one restates public/resume.pdf.
 * __tests__/content.test.ts checks every headline figure, date and project
 * stat against the PDF text, so a number that is not on the résumé fails.
 *
 * Never add the phone number, and never link NishantResume.pdf (it holds
 * private contact details). The build test fails on either.
 */
import type {
  EarlierRole,
  Education,
  Language,
  Link,
  Outcome,
  Person,
  Project,
  Role,
  Sections,
  SkillGroup,
} from './types'

export const person = {
  firstName: 'Nishant',
  lastName: 'Sharma',
  role: 'Technical Team Lead',
  employer: 'JPMorgan Chase & Co.',
  location: 'Bengaluru, Karnataka, India',
  roleLine: 'Technical Team Lead at JPMorgan Chase & Co., Bengaluru',
  pathLine: 'Network → Capacity → AI observability',
  lede: 'I build network observability and capacity tools, and lead the team that ships them.',
  summary:
    'Technical Team Lead with 8+ years in software engineering, specializing in full-stack platforms, performance optimization, and AI-powered tooling. Built an OpenAI-integrated network observability application that cut incident MTTD by 50%, reduced system downtime by 60% (saving $500K annually), and cut application memory consumption by 65%.',
  yearsLine: '8+ years in software · Network engineering to full-stack AI tools',
  email: 'nishantnks@hotmail.com',
  resume: { href: '/resume.pdf', downloadName: 'Nishant_Sharma_Resume.pdf' },
  siteUrl: 'https://iamnishant14.vercel.app',
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/iamnishant14/' },
    { label: 'GitHub', href: 'https://github.com/iamnishant14' },
  ],
} as const satisfies Person

/** Section chrome for Hybrid D / Mix N (UI copy, not résumé quotes). */
export const sections = {
  outcomes: {
    eyebrow: 'Incident queue · résumé metrics',
    title: 'Outcomes',
    intro:
      'Résumé-backed headline results. Each row opens the system that produced it; skills light in the lens.',
  },
  cases: {
    eyebrow: 'Systems',
    title: 'Proof',
    intro: 'Context, build, and result for each named system — stack stays visible on the fly.',
  },
  path: {
    eyebrow: 'Roles',
    title: 'Path',
    intro: 'The roles that led here, with the skills each one used.',
  },
  skills: {
    eyebrow: 'Index',
    title: 'Skills',
    intro: 'Grouped for scanning. Jump back to the systems that use each skill.',
  },
  contact: {
    eyebrow: 'Next step',
    title: 'Contact',
    intro: 'Email is the primary ask. The résumé PDF is here if you still need it.',
  },
} as const satisfies Sections

export const employer = {
  name: 'JPMorgan Chase & Co.',
  location: 'Bengaluru, Karnataka, India',
  period: '2018 – Present',
} as const

export const roles = [
  {
    id: 'lead',
    title: 'Technical Team Lead',
    period: 'Jan 2024 – Present',
    summary:
      'Leading the team that builds full-stack and AI-powered tooling for network infrastructure.',
    highlights: [
      {
        metric: '−50%',
        text: 'Built Blast Radius, a full-stack network observability application (React, Django) that uses OpenAI APIs for incident impact summarization, natural-language queries over network data, and root-cause suggestions, reducing MTTD for network incidents by 50%.',
      },
      {
        metric: '−60%',
        text: 'Reduced system downtime by 60%, saving $500K a year in operational costs and mitigating major incidents.',
      },
      {
        metric: '−65%',
        text: 'Reduced the Network Infrastructure Service application memory consumption by 65% using Django and MVC architecture.',
      },
      {
        metric: '−50%',
        text: 'Reduced database CPU consumption by 50% with rolling cache techniques and MySQL query optimization.',
      },
      { metric: '−50%', text: 'Cut deployment time by 50% with automated CI/CD pipelines.' },
      {
        metric: '+15%',
        text: 'Raised customer satisfaction by 15% by redesigning the user interface in line with client feedback.',
      },
      {
        metric: '50%',
        text: 'Drove the team to deliver newly designed components for an infrastructure dashboard in ReactJS and Redux, with a 50% improvement in development time.',
      },
    ],
    skills: ['React', 'Redux', 'Django', 'MVC', 'MySQL', 'OpenAI API', 'CI/CD', 'Observability'],
  },
  {
    id: 'associate',
    title: 'Associate',
    period: 'Jan 2021 – Jan 2024',
    summary:
      'Built version 2 of the Capacity Management Tool and automated its build and release process.',
    highlights: [
      {
        metric: '95%',
        text: 'Developed Capacity Management Tool Version 2 (ReactJS, Django), reaching 100% utility and 95% efficiency in capacity planning and performance-metric analysis for a business location.',
      },
      {
        metric: '−70%',
        text: 'Created custom Active Directory authentication for more robust UI-to-backend communication, reducing login time by 70%.',
      },
      {
        metric: '−85%',
        text: 'Embedded fully automated CI/CD build processes for UI, backend, and database, reducing manual intervention by 85%.',
      },
      {
        metric: '95%',
        text: 'Reached a 95% client satisfaction rate by streamlining processes and implementing automation.',
      },
    ],
    skills: ['React', 'Django', 'Active Directory', 'CI/CD', 'Automation'],
  },
  {
    id: 'engineer',
    title: 'Software Engineer II',
    period: 'Jan 2018 – Jan 2021',
    summary:
      'Joined as a Technology Intern in Mumbai (Jan – Jul 2018), became a Software Engineer (Jul 2018 – Jan 2020), then a Software Engineer II (Jan 2020 – Jan 2021). Built the first version of the Capacity Management Tool.',
    highlights: [
      {
        metric: '10 h → 20 min',
        text: 'Reduced the runtime of legacy capacity management scripts from about 10 hours to 20 minutes.',
      },
      {
        text: 'Developed Capacity Management Tool Version 1 in Core Python, with intensive CI/CD, for capacity analysis and failover scenarios across several locations.',
      },
      {
        text: 'Worked on performance optimization and delivery of the capacity management tool for its customers.',
      },
    ],
    skills: ['Python', 'CI/CD', 'Performance Optimization', 'Algorithms'],
  },
] as const satisfies readonly Role[]

export const earlierRoles = [
  {
    title: 'Android SDK Developer',
    company: 'GPSDesk Infotech Pvt. Ltd.',
    period: 'May 2017 – Jul 2017',
    description:
      'Built an Android SDK for an analytics app from scratch, with strict design constraints and a modular structure.',
    skills: ['Android', 'Android SDK'],
  },
  {
    title: 'Android Developer',
    company: 'TruCar.in',
    period: 'Mar 2017 – Apr 2017',
    description: 'Developed and enhanced the company’s Android app.',
    skills: ['Android'],
  },
] as const satisfies readonly EarlierRole[]

export const projects = [
  {
    id: 'ai-desk',
    title: 'AI Desk',
    kind: 'Personal project',
    systemCode: 'AI Desk',
    description:
      'A full-stack platform for AI image, audio, and video generation with OpenAI APIs. React and Next.js front end, a Node.js middleware layer, and Django and FastAPI back-end services, hosted on Railway.',
    outcome: 'Built and deployed end to end as a personal project.',
    stack: ['React', 'Next.js', 'Node.js', 'Django', 'FastAPI', 'OpenAI API', 'Railway'],
    shape: 'planes',
  },
  {
    id: 'blast-radius',
    title: 'Blast Radius · AI Network Observability',
    kind: 'JPMorgan Chase & Co.',
    systemCode: 'Blast Radius',
    description:
      'A full-stack network observability application in React and Django. It uses OpenAI APIs to summarize incident impact, answer natural-language queries over network data, and suggest root causes.',
    outcome: 'Cut mean time to detect (MTTD) network incidents by 50%.',
    stack: ['React', 'Django', 'OpenAI API', 'Observability'],
    shape: 'rings',
  },
  {
    id: 'capacity-management',
    title: 'Capacity Management Tool',
    kind: 'JPMorgan Chase & Co.',
    systemCode: 'CMT',
    description:
      'A tool for capacity analysis and failover scenarios across several locations. Version 1 ran on Core Python with CI/CD. Version 2 moved to ReactJS and Django, with custom Active Directory authentication and automated builds.',
    outcome:
      'Reached 95% efficiency and 100% utility in capacity planning for a business location, and cut legacy script runtime from about 10 hours to 20 minutes.',
    stack: ['Python', 'React', 'Django', 'Active Directory', 'CI/CD'],
    shape: 'bars',
  },
  {
    id: 'network-infrastructure-service',
    title: 'Network Infrastructure Service',
    kind: 'JPMorgan Chase & Co.',
    systemCode: 'NIS',
    description:
      'Reworked the service back end with Django and MVC architecture, rolling cache techniques, and MySQL query optimization.',
    outcome: 'Cut application memory consumption by 65% and database CPU consumption by 50%.',
    stack: ['Django', 'MVC', 'MySQL', 'Caching', 'Query Optimization'],
    shape: 'rack',
  },
  {
    id: 'feed-k',
    title: 'Feed K',
    kind: 'Android app · 2017 – 2018',
    systemCode: 'Feed K',
    description: 'A custom Android keyboard app with custom emoticon support.',
    outcome: 'Deployed the APK, which reached 3,000+ active downloads.',
    stack: ['Android'],
    shape: 'keys',
  },
] as const satisfies readonly Project[]

/**
 * Outcomes ledger — Hybrid D hook after the hero.
 * Every metric restates the résumé; projectId + skills drive Stage 8–10 UI.
 */
export const outcomes = [
  {
    id: 'mttd',
    metric: '−50%',
    label: 'MTTD for network incidents',
    projectId: 'blast-radius',
    skills: ['React', 'Django', 'OpenAI API', 'Observability'],
    radius: 1.35,
  },
  {
    id: 'downtime',
    metric: '−60%',
    label: 'System downtime',
    delta: '$500K / year',
    projectId: 'blast-radius',
    skills: ['React', 'Django', 'OpenAI API', 'Observability'],
    radius: 1.55,
  },
  {
    id: 'memory',
    metric: '−65%',
    label: 'App memory consumption',
    projectId: 'network-infrastructure-service',
    skills: ['Django', 'MVC', 'MySQL', 'Caching'],
    radius: 1.1,
  },
  {
    id: 'script-runtime',
    metric: '10h→20m',
    label: 'Legacy capacity script runtime',
    delta: 'before → after',
    projectId: 'capacity-management',
    skills: ['Python', 'React', 'Django', 'CI/CD'],
    radius: 0.95,
  },
  {
    id: 'db-cpu',
    metric: '−50%',
    label: 'Database CPU consumption',
    projectId: 'network-infrastructure-service',
    skills: ['Django', 'MVC', 'MySQL', 'Query Optimization'],
    radius: 1.05,
  },
  {
    id: 'capacity-efficiency',
    metric: '95%',
    label: 'Capacity planning efficiency',
    delta: '100% utility at a business location',
    projectId: 'capacity-management',
    skills: ['Python', 'React', 'Django', 'CI/CD'],
    radius: 1.0,
  },
] as const satisfies readonly Outcome[]

/** Skills shown in the Mix N skill lens (union of ledger row skills). */
export const skillLens = [
  'React',
  'Django',
  'OpenAI API',
  'Observability',
  'Python',
  'MySQL',
  'CI/CD',
  'Caching',
  'MVC',
  'Query Optimization',
] as const

/** The résumé lists skills flat; the group titles are site structure only. */
export const skillGroups = [
  { title: 'Frontend', skills: ['React', 'Next.js', 'Redux'] },
  {
    title: 'Backend',
    skills: [
      'Python',
      'Django',
      'Flask',
      'FastAPI',
      'Node.js',
      'API Design',
      'MVC',
      'Active Directory',
      'Performance Optimization',
    ],
  },
  { title: 'AI', skills: ['LLM API Integration', 'OpenAI API', 'Prompt Engineering'] },
  {
    title: 'Data',
    skills: ['MySQL', 'MongoDB', 'NoSQL', 'ETL', 'Airflow', 'Query Optimization', 'Caching'],
  },
  {
    title: 'DevOps',
    skills: [
      'CI/CD',
      'Continuous Integration',
      'Continuous Deployment',
      'Docker',
      'Kubernetes',
      'Observability',
      'Automation',
      'Railway',
    ],
  },
  { title: 'Mobile', skills: ['Android', 'Android SDK'] },
  { title: 'Foundations', skills: ['Algorithms', 'Data Structures'] },
] as const satisfies readonly SkillGroup[]

export const education = [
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
] as const satisfies readonly Education[]

export const languages = [
  { name: 'English', level: 'Proficient' },
  { name: 'Hindi', level: 'Native' },
] as const satisfies readonly Language[]

/** The only recognition on the résumé. Do not add others. */
export const recognition = ['97th percentile in Algorithms'] as const

export const nav = [
  { label: 'Outcomes', href: '#outcomes' },
  { label: 'Systems', href: '#cases' },
  { label: 'Path', href: '#path' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
] as const satisfies readonly Link[]

/** Look up a project by id (ledger → case). */
export function projectById(id: string) {
  return projects.find((project) => project.id === id)
}
