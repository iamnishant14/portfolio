import { earlierRoles, employer, roles, sections } from '@/content/site'

export function Path() {
  return (
    <section
      id="path"
      aria-labelledby="path-title"
      className="border-t border-line bg-bg-panel px-(--gutter) py-[clamp(2.25rem,6vh,4rem)]"
      data-reveal
    >
      <div className="mx-auto max-w-[80rem]">
        <p className="eyebrow">{sections.path.eyebrow}</p>
        <h2 id="path-title" className="section-title">
          {sections.path.title}
        </h2>
        <p className="section-intro">{sections.path.intro}</p>

        <p className="mt-2 font-mono text-[0.78rem] text-ink-muted">
          {employer.name} · {employer.period} · {employer.location}
        </p>

        <ol className="mt-8 list-none space-y-0 border-t border-line p-0">
          {roles.map((role) => (
            <li key={role.id} className="border-b border-line py-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-[1.25rem] font-bold tracking-[-0.02em]">
                  {role.title}
                </h3>
                <p className="font-mono text-[0.78rem] text-ink-muted">{role.period}</p>
              </div>
              <p className="mt-2 max-w-[56ch] text-ink-muted">{role.summary}</p>
              <ul className="mt-4 space-y-3" aria-label="Highlights">
                {role.highlights.map((item) => {
                  const metric = 'metric' in item ? item.metric : undefined
                  return (
                    <li
                      key={item.text}
                      className="grid gap-1 sm:grid-cols-[minmax(5rem,7rem)_minmax(0,1fr)] sm:gap-4"
                    >
                      {metric ? (
                        <span className="font-mono text-[0.95rem] font-medium text-amber">
                          {metric}
                        </span>
                      ) : (
                        <span className="hidden sm:block" />
                      )}
                      <span className="text-[0.95rem] text-ink-muted">{item.text}</span>
                    </li>
                  )
                })}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Skills">
                {role.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-[4px] border border-line px-2.5 py-1 font-mono text-[0.72rem] text-ink-muted"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <h3 className="mt-10 font-display text-[1.1rem] font-bold tracking-[-0.02em]">Earlier</h3>
        <ul className="mt-4 list-none space-y-0 border-t border-line p-0">
          {earlierRoles.map((role) => (
            <li key={`${role.company}-${role.title}`} className="border-b border-line py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold">
                  {role.title}{' '}
                  <span className="font-normal text-ink-muted">· {role.company}</span>
                </p>
                <p className="font-mono text-[0.78rem] text-ink-muted">{role.period}</p>
              </div>
              <p className="mt-2 max-w-[56ch] text-ink-muted">{role.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
