import { company, earlierRoles, roles } from '@/data/experience'
import Reveal from './Reveal'
import RoleDots from './RoleDots'
import Section from './Section'

export default function Experience() {
  return (
    <Section id="experience" label="Experience" title="8+ years of engineering leadership at JPMorgan Chase, scaling from Intern to Technical Team Lead." rail>
      <Reveal>
        <p className="font-display text-xl font-medium">{company.name}</p>
        <p className="mt-1 text-sm text-muted">
          {company.location} · {company.period}
        </p>
      </Reveal>

      <ol className="career mt-6">
        {roles.map((role) => (
          <Reveal as="li" key={role.id} id={role.id} data-skills={role.skills.join('|')} className="panel role">
            <span className="node no-print" aria-hidden="true" />
            <article>
              <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
                <div className="flex items-center gap-2.5">
                  <h3 className="font-display text-2xl font-medium tracking-tight">{role.title}</h3>
                  {role.id === 'lead' && (
                    <span className="inline-flex items-center rounded border border-line bg-raised px-2 py-0.5 text-xs font-semibold text-accent">
                      Current
                    </span>
                  )}
                </div>
                <p className="whitespace-nowrap font-mono text-sm text-muted">{role.period}</p>
              </div>
              {role.summary && <p className="mt-2 text-muted">{role.summary}</p>}
              <ul className="mt-3 space-y-2 md:mt-4 md:space-y-3">
                {role.highlights.map((item) => (
                  <li key={item.text} className="md:grid md:grid-cols-[7.5rem_1fr] md:gap-x-4">
                    {item.metric && (
                      <span className="mr-2 whitespace-nowrap font-mono text-sm font-medium leading-relaxed text-accent tabular-nums">{item.metric}</span>
                    )}
                    <span className={`leading-normal md:leading-relaxed ${item.metric ? '' : 'md:col-start-2'}`}>{item.text}</span>
                  </li>
                ))}
              </ul>
              <div className="tags">
                {role.skills.map((skill) => (
                  <span key={skill} className="tag" data-skill={skill}>{skill}</span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </ol>
      <RoleDots />

      <div className="mt-8 md:mt-10">
        <h3 className="label-mono">Earlier</h3>
        <ul className="mt-3 divide-y divide-line border-y border-line">
          {earlierRoles.map((role) => (
            <Reveal as="li" key={role.company} data-skills={role.skills.join('|')} className="earlier role py-4">
              <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
                <p className="font-semibold">
                  {role.title} · {role.company}
                </p>
                <p className="whitespace-nowrap font-mono text-sm text-muted">{role.period}</p>
              </div>
              <p className="mt-1 leading-normal text-muted md:leading-relaxed">{role.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  )
}
