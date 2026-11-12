import { person } from '@/content/site'
import { DownloadIcon, MailIcon } from './icons'

/**
 * Full-height hero, text anchored bottom-left. The field sits on the right from
 * 900px and above the text below that. The still glow shows until the 3D field
 * (app/components/Field.tsx) draws its first frame, and stays on devices that
 * do not get the field.
 */
export function Hero() {
  const [years, path] = person.yearsLine.split(' · ')
  const where = person.roleLine.slice(person.role.length).trim()

  return (
    <section
      id="top"
      aria-labelledby="hero-name"
      className="relative mx-auto grid min-h-[calc(100svh-var(--header-h))] max-w-[1280px] grid-rows-[minmax(220px,1fr)_auto] px-(--gutter) pb-14 wide:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] wide:grid-rows-1 wide:pb-20"
    >
      <div
        aria-hidden="true"
        className="field-still pointer-events-none -mx-(--gutter) wide:order-2 wide:mx-0 wide:-mr-(--gutter)"
      />

      <div className="flex flex-col justify-end wide:order-1">
        <h1 id="hero-name" className="type-name">
          <span className="block">{person.firstName}</span>
          <span className="block">{person.lastName}</span>
        </h1>

        <p
          data-intro
          className="mt-7 max-w-[34ch] text-[clamp(1.05rem,2.2vw,1.35rem)] leading-snug font-semibold"
        >
          {person.role} <span className="font-normal text-ink-muted">{where}</span>
        </p>

        <p data-intro className="mt-3.5 max-w-[46ch] text-ink-muted">
          {person.lede}
        </p>

        <div data-intro className="mt-9 flex flex-wrap gap-3">
          <a
            href={person.resume.href}
            download={person.resume.downloadName}
            className="btn btn-primary"
          >
            <DownloadIcon />
            Download résumé
          </a>
          <a href={`mailto:${person.email}`} className="btn btn-ghost">
            <MailIcon />
            Email me
          </a>
        </div>

        <p data-intro className="mt-9 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
          <span>{years}</span>
          <span>{path}</span>
        </p>
      </div>
    </section>
  )
}
