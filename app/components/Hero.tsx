import { person } from '@/content/site'

export function Hero() {
  const where = person.roleLine.slice(person.role.length).trim()
  const pathParts = person.pathLine.split('→').map((part) => part.trim())

  return (
    <section
      id="top"
      aria-labelledby="hero-name"
      className="mx-auto grid min-h-[calc(100svh-var(--header-h))] max-w-[640px] content-end px-(--gutter) pt-[min(42svh,280px)] pb-14 wide:ml-0 wide:max-w-[58%] wide:pt-0 wide:pb-16"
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
        <span className="name-row block">{person.firstName}</span>
        <span className="name-row block">{person.lastName}</span>
      </h1>
      <p className="mt-5 max-w-[36ch] text-[clamp(1.05rem,2vw,1.28rem)] leading-snug font-semibold">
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
      <p className="mt-8 font-mono text-[0.78rem] text-ink-muted">{person.yearsLine}</p>
    </section>
  )
}
