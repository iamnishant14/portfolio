import { company, earlierRoles, roles } from '@/data/experience'
import Reveal from './Reveal'
import Section from './Section'

export default function Experience() {
  return (
    <Section id="experience" label="Experience" title="8+ years at one company, growing from intern to team lead.">
      <Reveal>
        <p className="font-display text-xl font-medium">{company.name}</p>
        <p className="mt-1 text-sm text-muted">
          {company.location} · {company.period}
        </p>
      </Reveal>

      <ol className="mt-8 border-b border-line">
        {roles.map((role, index) => (
          <Reveal as="li" key={role.title} className="role grid gap-x-6 border-t border-line py-6 md:grid-cols-[3rem_1fr] md:py-8">
            <span className="no-print hidden font-mono text-sm text-muted md:block" aria-hidden>
              {String(roles.length - index).padStart(2, '0')}
            </span>
            <article>
              <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
                <h3 className="font-display text-2xl font-medium tracking-tight">{role.title}</h3>
                <p className="whitespace-nowrap font-mono text-sm text-muted">{role.period}</p>
              </div>
              {role.summary && <p className="mt-2 text-muted">{role.summary}</p>}
              {role.highlights.length > 0 && (
                <ul className="mt-4 space-y-3">
                  {role.highlights.map((item) => (
                    <li
                      key={item.text}
                      className="grid gap-x-6 md:grid-cols-[8.5rem_1fr]"
                    >
                      {item.metric && (
                        <span className="font-mono text-sm font-semibold leading-relaxed tabular-nums">{item.metric}</span>
                      )}
                      <span className={`leading-relaxed ${item.metric ? '' : 'md:col-start-2'}`}>{item.text}</span>
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-4 font-mono text-xs leading-relaxed text-muted">{role.skills.join(' · ')}</p>
            </article>
          </Reveal>
        ))}
      </ol>

      <div className="mt-10">
        <h3 className="label-mono">Earlier</h3>
        <ul className="mt-3 divide-y divide-line border-y border-line">
          {earlierRoles.map((role) => (
            <Reveal as="li" key={role.company} className="role py-4">
              <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
                <p className="font-semibold">
                  {role.title} · {role.company}
                </p>
                <p className="whitespace-nowrap font-mono text-sm text-muted">{role.period}</p>
              </div>
              <p className="mt-1 leading-relaxed text-muted">{role.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  )
}
