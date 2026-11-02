import { company, earlierRoles, roles } from '@/data/experience'
import Reveal from './Reveal'
import Section from './Section'

export default function Experience() {
  return (
    <Section id="experience" label="Experience" title="8+ years at one company, growing from intern to team lead.">
      <p className="font-display text-xl font-semibold">{company.name}</p>
      <p className="mt-1 text-sm text-muted">
        {company.location} · {company.period}
      </p>

      <ol className="mt-10 space-y-12 border-l border-line">
        {roles.map((role) => (
          <li key={role.title} className="relative pl-6 md:pl-10">
            <span
              className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full bg-accent"
              aria-hidden
            />
            <Reveal>
              <article>
                <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
                  <h3 className="font-display text-2xl font-semibold tracking-tight">{role.title}</h3>
                  <p className="whitespace-nowrap font-mono text-sm text-muted">{role.period}</p>
                </div>
                {role.summary && <p className="mt-2 text-muted">{role.summary}</p>}
                {role.highlights.length > 0 && (
                  <ul className="mt-6 divide-y divide-line border-y border-line">
                    {role.highlights.map((item) => (
                      <li
                        key={item.text}
                        className="grid gap-1 py-4 md:grid-cols-[8.5rem_1fr] md:gap-6"
                      >
                        {item.metric && (
                          <span className="font-mono text-sm font-semibold text-accent">{item.metric}</span>
                        )}
                        <span className={`leading-relaxed ${item.metric ? '' : 'md:col-start-2'}`}>{item.text}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal>
        <div className="mt-14">
          <h3 className="label-mono">Earlier</h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {earlierRoles.map((role) => (
              <li key={role.company} className="py-4">
                <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
                  <p className="font-semibold">
                    {role.title} · {role.company}
                  </p>
                  <p className="whitespace-nowrap font-mono text-sm text-muted">{role.period}</p>
                </div>
                <p className="mt-1 leading-relaxed text-muted">{role.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  )
}
