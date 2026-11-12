import { skillGroups } from '@/content/site'
import { Section } from './Section'

/**
 * Bento by weight: wide tiles for the long groups, narrow ones for the short.
 * Spans on the 12-column grid, by group title. Rows sum to 12.
 * The last row only splits 6/3/3 at xl; below 1280px a 3-column tile is too
 * narrow for the "Foundations" heading.
 */
const span: Record<string, string> = {
  Backend: 'md:col-span-7',
  Frontend: 'md:col-span-5',
  AI: 'md:col-span-5',
  Data: 'md:col-span-7',
  DevOps: 'md:col-span-12 xl:col-span-6',
  Mobile: 'md:col-span-6 xl:col-span-3',
  Foundations: 'md:col-span-6 xl:col-span-3',
}

export function Skills() {
  return (
    <Section
      id="skills"
      title="Skills"
      intro="The tools behind the work above, grouped by where they sit in the stack."
    >
      <ul className="grid gap-3.5 md:grid-cols-12">
        {skillGroups.map((group) => (
          <li
            key={group.title}
            className={`rounded-(--radius-card) border border-line bg-bg-raised p-[22px] md:p-7 ${span[group.title] ?? 'md:col-span-6'}`}
          >
            <h3 className="font-display text-2xl leading-none font-bold tracking-[-0.02em] [font-stretch:115%]">
              {group.title}
            </h3>
            <p className="mt-4 leading-relaxed text-ink-muted">
              {group.skills.map((skill, i) => (
                <span key={skill}>
                  <span className="text-ink">{skill}</span>
                  {i < group.skills.length - 1 ? <span aria-hidden="true"> · </span> : null}
                </span>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
