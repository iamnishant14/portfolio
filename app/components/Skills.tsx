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

// Category color mapping (Source #5, #8 — periodic table of skills)
const categoryColor = (groupTitle: string): string => {
  const colors: Record<string, string> = {
    'Frontend': '30 35 42',       // accent (dark)
    'Backend': '34 197 94',        // green-500
    'AI': '168 85 240',            // purple-500
    'Data': '59 130 246',          // blue-500
    'DevOps': '245 158 11',        // amber-500
    'Mobile': '236 72 153',        // pink-500
    'Foundations': '107 114 128',  // gray-500
  }
  return colors[groupTitle] ?? '88 97 107'
}

export default function Skills() {
  return (
    <Section id="skills" label="Skills" title="Pick a skill to see where I've used it." rail>
      <SkillExplorer groups={skillGroups} usage={usage} />

      {/* Phase 3: Periodic table of skills (Sources #5, #8 — @codemure, @sl_tech_journal) */}
      <div className="mt-8">
        <h3 className="label-mono mb-3">Skills Matrix</h3>
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <div key={group.title} className="skill-group">
              <p className="skill-group-title">{group.title}</p>
              <div className="skill-cells">
                {group.skills.map((skill) => {
                  const uses = usage[skill]
                  const color = categoryColor(group.title)
                  return (
                    <div
                      key={skill}
                      className={`skill-node ${uses?.length ? 'skill-node--linked' : 'skill-node--orphan'}`}
                      style={{ '--skill-color': color } as React.CSSProperties}
                      title={uses?.length ? `Used in ${uses.length} place${uses.length > 1 ? 's' : ''}` : 'No single role or project on this page names it'}
                    >
                      <span className="skill-node-label">{skill.length > 12 ? skill.slice(0, 11) + '·' : skill}</span>
                      {uses?.length ? (
                        <span className="skill-node-count">×{uses.length}</span>
                      ) : null}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-3">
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
