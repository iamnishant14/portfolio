import { projects } from '@/content/site'
import { Pills, Section } from './Section'

/**
 * Selected work as full-width rows split by a rule, not a grid of equal cards.
 * Each row carries data-shape so the 3D field can morph to it in step 6.
 * From 900px the title column sticks while its description scrolls past (a
 * CSS pin, so it holds with JavaScript off).
 */
export function Work() {
  return (
    <Section
      id="work"
      title="Selected work"
      intro="Network observability, capacity planning and AI tools, from JPMorgan Chase & Co. and my own projects."
    >
      <ol className="border-b border-line">
        {projects.map((project) => (
          <li key={project.id}>
            <article
              id={project.id}
              data-shape={project.shape}
              aria-labelledby={`${project.id}-title`}
              className="grid gap-6 border-t border-line py-10 md:py-14 wide:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] wide:gap-12"
            >
              <div className="wide:sticky wide:top-[calc(var(--header-h)+28px)] wide:self-start">
                <h3 id={`${project.id}-title`} className="type-title">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm text-ink-muted">{project.kind}</p>
              </div>
              <div className="max-w-[62ch]">
                <p>{project.description}</p>
                <p className="mt-4 border-l border-violet pl-4 font-medium">{project.outcome}</p>
                <div className="mt-6">
                  <Pills items={project.stack} label={`${project.title} stack`} />
                </div>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  )
}
