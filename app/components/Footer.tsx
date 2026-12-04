import { person } from '@/content/site'
import type { Credit } from '@/lib/frames'
import manifest from '@/public/room/manifest.json'
import { ArrowUpIcon } from './icons'

// CC-BY assets in the room renders must be credited on the page (DESIGN.md, Room).
const credits: Credit[] = manifest.credits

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
        {credits.length > 0 && (
          <ul className="w-full text-xs">
            {credits.map((c) => (
              <li key={c.url}>
                <a href={c.url} className="link">
                  {c.title}
                </a>{' '}
                by {c.author}, {c.license}
              </li>
            ))}
          </ul>
        )}
      </div>
    </footer>
  )
}
