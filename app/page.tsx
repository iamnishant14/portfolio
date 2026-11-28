import { ThemeToggle } from '@/app/components/ThemeToggle'
import { nav, person, sections } from '@/content/site'

/**
 * Mix N shell — Stage 7 wires content; Stage 8 fills every section statically.
 */
export default function Home() {
  const where = person.roleLine.slice(person.role.length).trim()
  const pathParts = person.pathLine.split('→').map((part) => part.trim())

  return (
    <>
      <a
        href="#main"
        className="sr-only z-30 rounded-[var(--radius-control)] bg-amber px-4 py-2 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <div
        aria-hidden="true"
        className="field-still pointer-events-none fixed top-0 right-0 z-0 hidden h-[100svh] w-min max-w-[720px] min-w-[42vw] wide:block"
      />

      <header className="relative z-10 flex items-center justify-between gap-4 border-b border-line bg-bg/80 px-(--gutter) py-4 backdrop-blur-md">
        <a
          href="#top"
          className="font-display text-[1.05rem] font-bold tracking-[-0.02em] no-underline"
          aria-label={`${person.firstName} ${person.lastName}, home`}
        >
          NS
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-5 sm:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-muted no-underline hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={person.resume.href}
            className="text-sm font-medium text-ink-muted underline underline-offset-3"
          >
            Résumé
          </a>
          <ThemeToggle />
        </div>
      </header>

      <main id="main" className="relative z-10">
        <section
          id="top"
          aria-labelledby="hero-name"
          className="mx-auto grid min-h-[calc(100svh-var(--header-h))] max-w-[640px] content-end px-(--gutter) pb-14 wide:ml-0 wide:max-w-[58%] wide:pb-16"
        >
          <p className="mb-4 font-mono text-[0.72rem] font-medium tracking-[0.06em] text-ink-muted uppercase">
            {pathParts.map((part, index) => (
              <span key={part}>
                {index > 0 ? <span className="text-amber"> → </span> : null}
                {part}
              </span>
            ))}
          </p>
          <h1 id="hero-name" className="type-name">
            <span className="block">{person.firstName}</span>
            <span className="block">{person.lastName}</span>
          </h1>
          <p className="mt-5 max-w-[36ch] text-[clamp(1.05rem,2vw,1.28rem)] font-semibold leading-snug">
            {person.role} <span className="font-normal text-ink-muted">{where}</span>
          </p>
          <p className="mt-3 max-w-[46ch] text-ink-muted">{person.lede}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#outcomes" className="btn btn-primary">
              See outcomes
            </a>
            <a href={`mailto:${person.email}`} className="btn btn-ghost">
              Email me
            </a>
            <a
              href={person.resume.href}
              download={person.resume.downloadName}
              className="text-sm text-ink-muted underline underline-offset-3"
            >
              Download résumé
            </a>
          </div>
          <p className="mt-8 font-mono text-[0.78rem] text-ink-muted">
            {person.yearsLine}
          </p>
        </section>

        <section
          id="outcomes"
          aria-labelledby="outcomes-title"
          className="border-t border-line bg-bg-panel px-(--gutter) py-16"
        >
          <p className="font-mono text-[0.68rem] font-medium tracking-[0.1em] text-amber uppercase">
            {sections.outcomes.eyebrow}
          </p>
          <h2
            id="outcomes-title"
            className="mt-2 font-display text-[clamp(1.7rem,3.5vw,2.4rem)] font-bold tracking-[-0.02em]"
          >
            {sections.outcomes.title}
          </h2>
          <p className="mt-3 max-w-[50ch] text-ink-muted">{sections.outcomes.intro}</p>
          <p className="mt-6 font-mono text-[0.78rem] text-ink-muted">
            Content layer ready — full ledger and cases land in Stage 8.
          </p>
        </section>
      </main>
    </>
  )
}
