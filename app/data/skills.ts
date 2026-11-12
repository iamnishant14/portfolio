import type { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  { title: 'Frontend', skills: ['React', 'Next.js', 'Redux'] },
  { title: 'Backend', skills: ['Python', 'Django', 'Flask', 'FastAPI', 'Node.js', 'API Design', 'MVC', 'Active Directory', 'Performance Optimization'] },
  { title: 'AI', skills: ['LLM API Integration', 'OpenAI API', 'Prompt Engineering'] },
  { title: 'Data', skills: ['MySQL', 'MongoDB', 'NoSQL', 'ETL', 'Airflow', 'Query Optimization', 'Caching'] },
  { title: 'DevOps', skills: ['CI/CD', 'Continuous Integration', 'Continuous Deployment', 'Docker', 'Kubernetes', 'Observability', 'Automation', 'Railway'] },
  { title: 'Mobile', skills: ['Android', 'Android SDK'] },
  { title: 'Foundations', skills: ['Algorithms', 'Data Structures'] },
]

// Two-letter tile symbols for the periodic table of skills
export const skillSymbols: Record<string, string> = {
  'React': 'Re', 'Next.js': 'Nx', 'Redux': 'Rx',
  'Python': 'Py', 'Django': 'Dj', 'Flask': 'Fl', 'FastAPI': 'Fa', 'Node.js': 'Nd', 'API Design': 'Ap', 'MVC': 'Mv', 'Active Directory': 'Ad', 'Performance Optimization': 'Pf',
  'LLM API Integration': 'Ll', 'OpenAI API': 'Oa', 'Prompt Engineering': 'Pe',
  'MySQL': 'My', 'MongoDB': 'Mg', 'NoSQL': 'Ns', 'ETL': 'Et', 'Airflow': 'Af', 'Query Optimization': 'Qo', 'Caching': 'Ca',
  'CI/CD': 'Ci', 'Continuous Integration': 'Cn', 'Continuous Deployment': 'Cd', 'Docker': 'Dk', 'Kubernetes': 'K8', 'Observability': 'Ob', 'Automation': 'Au', 'Railway': 'Rw',
  'Android': 'An', 'Android SDK': 'As',
  'Algorithms': 'Al', 'Data Structures': 'Ds',
}

// Three tile families, shown in the legend
export const skillKinds: Record<string, 'build' | 'data' | 'ops'> = {
  Frontend: 'build', Backend: 'build', Mobile: 'build', Foundations: 'build',
  AI: 'data', Data: 'data',
  DevOps: 'ops',
}
