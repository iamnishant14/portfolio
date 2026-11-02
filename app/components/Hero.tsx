import { FaArrowDown, FaMapMarkerAlt } from 'react-icons/fa'
import { config } from '@/data/config'
import ImpactPanel from './ImpactPanel'
import SaveResumeButton from './SaveResumeButton'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="hero-grid absolute inset-0" aria-hidden />
      <div className="relative mx-auto grid max-w-page items-center gap-12 px-5 py-14 md:px-8 md:py-24 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div className="rise">
          <p className="font-mono text-sm text-accent">{config.role}</p>
          <h1 className="mt-4 font-display text-5xl font-bold leading-[1.02] tracking-tight md:text-7xl">
            {config.name}
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-snug md:text-2xl">{config.headline}</p>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">{config.summary}</p>
          <p className="mt-5 flex items-center gap-2 text-sm text-muted">
            <FaMapMarkerAlt aria-hidden className="text-accent" />
            {config.location}
          </p>
          <div className="no-print mt-8 flex flex-wrap gap-3">
            <a href="#experience" className="btn-primary">
              See my work
              <FaArrowDown aria-hidden />
            </a>
            <SaveResumeButton />
          </div>
        </div>
        <div className="rise [animation-delay:120ms]">
          <ImpactPanel />
        </div>
      </div>
    </section>
  )
}
