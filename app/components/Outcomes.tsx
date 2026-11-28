import { outcomes, projectById, sections, skillLens } from '@/content/site'

/** Default lens highlight = first ledger row (no-JS / before motion). */
const defaultSkills = new Set<string>(outcomes[0]?.skills ?? [])

export function Outcomes() {
  return (
    <section
      id="outcomes"
      aria-labelledby="outcomes-title"
      className="border-t border-line bg-bg-panel px-(--gutter) py-[clamp(2.25rem,6vh,4rem)]"
      data-reveal
    >
      <div className="mx-auto grid max-w-[80rem] gap-8 wide:grid-cols-[minmax(0,1fr)_13.125rem] wide:items-start wide:gap-10">
        <div>
          <p className="eyebrow">{sections.outcomes.eyebrow}</p>
          <h2 id="outcomes-title" className="section-title">
            {sections.outcomes.title}
          </h2>
          <p className="section-intro">{sections.outcomes.intro}</p>

          <ul className="ledger">
            {outcomes.map((row) => {
              const project = projectById(row.projectId)
              return (
                <li key={row.id}>
                  <a
                    href={`#${row.projectId}`}
                    data-skills={row.skills.join(',')}
                    data-radius={String(row.radius)}
                    data-shape={project?.shape ?? 'rings'}
                    data-project={row.projectId}
                  >
                    <span className="metric">{row.metric}</span>
                    <span>
                      <span className="metric-label">{row.label}</span>
                      {'delta' in row && row.delta ? (
                        <span className="delta">{row.delta}</span>
                      ) : null}
                    </span>
                    <span className="metric-system">{project?.systemCode ?? row.projectId}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <aside className="lens" aria-label="Skill lens">
          <h3>Skill lens</h3>
          <ul id="skill-lens">
            {skillLens.map((skill) => (
              <li
                key={skill}
                data-skill={skill}
                className={defaultSkills.has(skill) ? 'on' : undefined}
              >
                {skill}
              </li>
            ))}
          </ul>
          <p className="hint">Lights with the active ledger row or case.</p>
        </aside>
      </div>
    </section>
  )
}
