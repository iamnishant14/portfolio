import { person } from '@/content/site'
import { ArrowUpIcon } from './icons'

export function Footer() {
  const host = new URL(person.siteUrl).host

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-(--gutter) py-8 text-sm text-ink-muted">
        <p>
          {person.firstName} {person.lastName} · {host}
        </p>
        <a
          href="#room"
          className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-ink [&_svg]:size-4"
        >
          Back to top
          <ArrowUpIcon />
        </a>
      </div>
    </footer>
  )
}
