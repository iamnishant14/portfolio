import { awards, earlierRoles, education, languages, roles } from '@/data/experience'
import { projects } from '@/data/projects'
import { skillGroups } from '@/data/skills'
import type { SkillUse } from '@/types'
import Reveal from './Reveal'
import Section from './Section'
import SkillExplorer from './SkillExplorer'

const usedIn = (skill: string): SkillUse[] => [
  ...roles.filter((role) => role.skills.includes(skill)).map((role) => ({ name: role.title, type: 'Role', href: `#${role.id}` })),
  ...projects.filter((project) => project.techStack.includes(skill)).map((project) => ({ name: project.title, type: 'Project', href: `#${project.id}` })),
  ...earlierRoles.filter((role) => role.skills.includes(skill)).map((role) => ({ name: `${role.title}, ${role.company}`, type: 'Earlier', href: '#experience' })),
]

const usage = Object.fromEntries(skillGroups.flatMap((group) => group.skills).map((skill) => [skill, usedIn(skill)]))

export default function Skills() {
  return (
    <Section id="skills" label="Elements" title="The tools I reach for, set out like a periodic table. Pick one to see where I've used it.">
      <SkillExplorer groups={skillGroups} usage={usage} />

      <div className="facts">
        <Reveal className="fact">
          <h3 className="label-mono">Education</h3>
          <ul className="mt-3 space-y-3">
            {education.map((item) => (
              <li key={item.degree}>
                <p className="font-medium">{item.degree}</p>
                <p className="text-sm text-muted">
                  {item.school} · {item.period}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="fact">
          <h3 className="label-mono">Languages</h3>
          <ul className="mt-3 space-y-1">
            {languages.map((language) => (
              <li key={language.name}>
                <span className="font-medium">{language.name}</span>
                <span className="text-muted"> · {language.level}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="fact">
          <h3 className="label-mono">Recognition</h3>
          <ul className="mt-3 space-y-1">
            {awards.map((award) => (
              <li key={award} className="font-medium">{award}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
