import { Footer } from './components/Footer'
import { Motion } from './components/Motion'
import { PlainVersion } from './components/PlainVersion'
import { ThemeToggle } from './components/ThemeToggle'
import { Controller } from './room/Controller'
import { Room } from './room/Room'

export default function Home() {
  return (
    <>
      <a
        href="#plain"
        className="sr-only z-30 rounded-full bg-cyan px-4 py-2 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to plain version
      </a>
      {/* The controller replaces the nav; only the theme switch stays on top. */}
      <div className="fixed top-3 right-3 z-20 rounded-full bg-bg/60">
        <ThemeToggle />
      </div>
      <main id="main">
        <Room />
        <PlainVersion />
      </main>
      <Footer />
      <Motion />
      <Controller />
    </>
  )
}
