export interface Skill {
  id: string
  name: string
  proficiency: number
}

export const skills: Skill[] = [
  { id: 'react', name: 'React', proficiency: 90 },
  { id: 'typescript', name: 'TypeScript', proficiency: 85 },
  { id: 'tailwind', name: 'Tailwind CSS', proficiency: 80 },
  { id: 'framer-motion', name: 'Framer Motion', proficiency: 75 },
  { id: 'node', name: 'Node.js', proficiency: 80 },
]