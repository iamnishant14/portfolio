import { config } from '@/data/config'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-page flex-col gap-1 px-5 py-6 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-8">
        <p className="no-print">© {new Date().getFullYear()} {config.name} {config.lastName}</p>
        <ul className="flex gap-5">
          {config.social.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center transition-colors hover:text-signal">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
