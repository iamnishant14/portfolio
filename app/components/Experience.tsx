import { earlierRoles, education, employer, languages, recognition, roles } from '@/content/site'
import type { Highlight } from '@/content/types'
import { Pills, Section } from './Section'

/** One employer, three roles on a timeline, then the shorter facts below. */
export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line pb-5">
        <h3 className="text-xl font-semibold">{employer.name}</h3>
        <p className="text-ink-muted">
          {employer.location} · <span className="type-meta">{employer.period}</span>
        </p>
      </div>

      <ol className="relative mt-10 ml-[5px] border-l border-line">
        {roles.map((role) => (
          <li key={role.id} className="relative pb-14 pl-7 last:pb-2 md:pl-10">
            <span
              aria-hidden="true"
              className="absolute top-[0.45rem] -left-[6px] size-[11px] rounded-full border-2 border-bg bg-accent"
            />
            <p className="type-meta text-ink-muted">{role.period}</p>
            <h4 className="mt-1.5 font-display text-[clamp(1.4rem,3vw,1.9rem)] leading-none font-bold tracking-[-0.02em] [font-stretch:115%]">
              {role.title}
            </h4>
            <p className="mt-3 max-w-[62ch] text-ink-muted">{role.summary}</p>

            <ul className="mt-6 grid max-w-[72ch] gap-3.5">
              {role.highlights.map((h: Highlight) => (
                <li
                  key={h.text}
                  className="grid gap-x-5 gap-y-1 md:grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)]"
                >
                  <span className="type-meta pt-[0.15rem] text-[0.85rem] font-medium text-accent">
                    {h.metric ?? ''}
                  </span>
                  <span>{h.text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <Pills items={role.skills} label={`${role.title} skills`} />
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-16 grid gap-x-12 gap-y-12 border-t border-line pt-10 md:grid-cols-2 wide:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
        <div>
          <h3 className="text-lg font-semibold">Before JPMorgan</h3>
          <ul className="mt-5 grid gap-6">
            {earlierRoles.map((r) => (
              <li key={r.company}>
                <p className="type-meta text-ink-muted">{r.period}</p>
                <p className="mt-1 font-semibold">
                  {r.title} <span className="font-normal text-ink-muted">at {r.company}</span>
                </p>
                <p className="mt-1 max-w-[56ch] text-ink-muted">{r.description}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid content-start gap-10">
          <div>
            <h3 className="text-lg font-semibold">Education</h3>
            <ul className="mt-5 grid gap-5">
              {education.map((e) => (
                <li key={e.degree}>
                  <p className="type-meta text-ink-muted">{e.period}</p>
                  <p className="mt-1 font-semibold">{e.degree}</p>
                  <p className="text-ink-muted">{e.school}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold">Languages</h3>
              <ul className="mt-4 grid gap-1">
                {languages.map((l) => (
                  <li key={l.name}>
                    {l.name} <span className="text-ink-muted">· {l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold">Recognition</h3>
              <ul className="mt-4 grid gap-1">
                {recognition.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
