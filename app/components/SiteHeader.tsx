import { nav, person } from '@/content/site'
import { ThemeToggle } from './ThemeToggle'

export function SiteHeader() {
  return (
    <header className="relative z-10 flex items-center justify-between gap-4 border-b border-line bg-bg/80 px-(--gutter) py-4 backdrop-blur-md">
      <a
        href="#top"
        className="font-display text-[1.05rem] font-bold tracking-[-0.02em] no-underline"
        aria-label={`NS, ${person.firstName} ${person.lastName} home`}
      >
        NS
      </a>
      <nav aria-label="Sections" className="hidden items-center gap-5 md:flex">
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
  )
}
