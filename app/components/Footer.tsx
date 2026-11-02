import { config } from '@/data/config'

export default function Footer() {
  return (
    <footer className="no-print border-t border-line">
      <div className="mx-auto flex max-w-page flex-col gap-3 px-5 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-8">
        <p>© {new Date().getFullYear()} {config.name}</p>
        <ul className="flex gap-5">
          {config.social.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
