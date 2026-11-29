import { projects, sections, skillGroups } from '@/content/site'

function casesForSkill(skill: string) {
  return projects.filter((project) => (project.stack as readonly string[]).includes(skill))
}

export function SkillsIndex() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="border-t border-line px-(--gutter) py-[clamp(2.25rem,6vh,4rem)]"
      data-reveal
    >
      <div className="mx-auto max-w-[80rem]">
        <p className="eyebrow">{sections.skills.eyebrow}</p>
        <h2 id="skills-title" className="section-title">
          {sections.skills.title}
        </h2>
        <p className="section-intro">{sections.skills.intro}</p>

        <div className="mt-8 grid gap-8 sm:grid-cols-2 wide:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="font-mono text-[0.68rem] font-medium tracking-[0.08em] text-amber uppercase">
                {group.title}
              </h3>
              <ul className="mt-3 list-none space-y-2 p-0">
                {group.skills.map((skill) => {
                  const linked = casesForSkill(skill)
                  return (
                    <li key={skill} className="text-[0.95rem]">
                      <span className="font-medium">{skill}</span>
                      {linked.length > 0 ? (
                        <span className="mt-0.5 block text-[0.78rem] text-ink-muted">
                          {linked.map((project, index) => (
                            <span key={project.id}>
                              {index > 0 ? ' · ' : null}
                              <a
                                href={`#${project.id}`}
                                className="text-ink-muted underline underline-offset-2 hover:text-amber"
                              >
                                {project.systemCode}
                              </a>
                            </span>
                          ))}
                        </span>
                      ) : null}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
