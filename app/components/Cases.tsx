import { projects, sections } from '@/content/site'

export function Cases() {
  return (
    <section
      id="cases"
      aria-labelledby="cases-title"
      className="border-t border-line px-(--gutter) py-[clamp(2.25rem,6vh,4rem)]"
      data-reveal
    >
      <div className="mx-auto max-w-[80rem]">
        <p className="eyebrow">{sections.cases.eyebrow}</p>
        <h2 id="cases-title" className="section-title">
          {sections.cases.title}
        </h2>
        <p className="section-intro">{sections.cases.intro}</p>

        <div className="mt-10 flex flex-col gap-14">
          {projects.map((project) => (
            <article
              key={project.id}
              id={project.id}
              className="case-block grid gap-6 border-t border-line pt-8 wide:grid-cols-[minmax(0,1fr)_13.125rem] wide:gap-10"
            >
              <div>
                <p className="font-mono text-[0.72rem] font-medium tracking-[0.06em] text-amber uppercase">
                  {project.systemCode}
                </p>
                <h3 className="mt-2 font-display text-[clamp(1.35rem,2.8vw,1.9rem)] font-bold leading-tight tracking-[-0.02em]">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-[0.78rem] text-ink-muted">{project.kind}</p>

                <dl className="mt-6 space-y-4">
                  <div>
                    <dt className="font-mono text-[0.68rem] font-medium tracking-[0.08em] text-ink-muted uppercase">
                      Context
                    </dt>
                    <dd className="mt-1 max-w-[56ch] text-ink-muted">{project.description}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.68rem] font-medium tracking-[0.08em] text-ink-muted uppercase">
                      Result
                    </dt>
                    <dd className="mt-1 max-w-[56ch] font-medium text-ink">{project.outcome}</dd>
                  </div>
                </dl>

                <ul className="mt-5 flex flex-wrap gap-2 wide:hidden" aria-label="Stack">
                  {project.stack.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-[4px] border border-line px-2.5 py-1 font-mono text-[0.72rem] text-ink-muted"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <aside className="lens hidden wide:block" aria-label={`${project.systemCode} stack`}>
                <h3>Stack</h3>
                <ul>
                  {project.stack.map((skill) => (
                    <li key={skill} className="on">
                      {skill}
                    </li>
                  ))}
                </ul>
              </aside>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
