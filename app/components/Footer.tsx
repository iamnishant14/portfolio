import { person } from '@/content/site'

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line px-(--gutter) py-6">
      <p className="font-mono text-[0.72rem] text-ink-muted">
        © {new Date().getFullYear()} {person.firstName} {person.lastName}
      </p>
    </footer>
  )
}
