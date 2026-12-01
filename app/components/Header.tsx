import { nav, person } from '@/content/site'
import { ThemeToggle } from './ThemeToggle'

/** Sticky bar. Phones show only the mark, the résumé pill and the theme switch (DESIGN.md). */
export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg">
      <div className="mx-auto flex h-(--header-h) max-w-[1280px] items-center justify-between gap-6 px-(--gutter)">
        <a
          href="#room"
          aria-label={`NS, ${person.firstName} ${person.lastName}, home`}
          className="font-display text-xl font-bold tracking-[-0.02em] [font-stretch:125%]"
        >
          NS
        </a>
        <nav aria-label="Sections" className="flex items-center gap-3 md:gap-7">
          <ul className="hidden items-center gap-7 md:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-[0.95rem] text-ink-muted transition-colors duration-200 hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={person.resume.href}
            download={person.resume.downloadName}
            className="inline-flex h-10 items-center rounded-full border border-line px-4 text-[0.95rem] font-semibold transition-colors duration-200 hover:border-violet"
          >
            Résumé
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
