import { Cases } from '@/app/components/Cases'
import { Contact } from '@/app/components/Contact'
import { Footer } from '@/app/components/Footer'
import { Hero } from '@/app/components/Hero'
import { Motion } from '@/app/components/Motion'
import { Outcomes } from '@/app/components/Outcomes'
import { Path } from '@/app/components/Path'
import { SiteHeader } from '@/app/components/SiteHeader'
import { SkillsIndex } from '@/app/components/SkillsIndex'

/**
 * Mix N page — Hybrid D spine.
 * Stage 9: GSAP motion. Stage 10: clipped field.
 */
export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-30 rounded-[var(--radius-control)] bg-amber px-4 py-2 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <div aria-hidden="true" className="field-still pointer-events-none fixed z-0" />

      <SiteHeader />

      <main id="main" className="relative z-10">
        <Hero />
        <Outcomes />
        <Cases />
        <Path />
        <SkillsIndex />
        <Contact />
      </main>

      <Footer />
      <Motion />
    </>
  )
}
