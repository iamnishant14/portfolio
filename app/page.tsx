import { ThemeToggle } from './components/ThemeToggle'
import { PlainContent } from './room/PlainContent'
import { RoomPage } from './room/RoomPage'

export default function Home() {
  return (
    <>
      <a
        href="#plain"
        className="sr-only z-30 rounded-full bg-cyan px-4 py-2 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to plain version
      </a>
      <header className="relative z-[6] flex min-h-14 items-center justify-end px-[var(--gutter)] py-4">
        <ThemeToggle />
      </header>
      <main id="main">
        <RoomPage />
        <PlainContent />
      </main>
    </>
  )
}
