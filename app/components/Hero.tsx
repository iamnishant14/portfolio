import { FaEnvelope } from 'react-icons/fa'
import { config } from '@/data/config'
import { company } from '@/data/experience'
import SaveResumeButton from './SaveResumeButton'

export default function Hero() {
  return (
    <section>
      <div className="mx-auto max-w-page px-5 pb-8 pt-8 md:px-8 md:pb-12 md:pt-12">
        <p className="settle font-mono text-sm leading-relaxed text-muted">
          {config.role} · <span className="text-ink">{company.name}</span> · 8+ years · {config.location}
        </p>
        <h1 className="settle [--settle-delay:70ms] hero-title mt-4 max-w-5xl text-balance font-display font-normal tracking-tight">
          {config.name} {config.headline}
        </h1>
        <p className="settle [--settle-delay:140ms] mt-4 max-w-3xl leading-relaxed text-muted">{config.summary}</p>
        <div className="settle [--settle-delay:210ms] no-print mt-6 flex flex-wrap items-center gap-3">
          <SaveResumeButton />
          <a href={`mailto:${config.email}`} className="btn-ghost">
            <FaEnvelope aria-hidden />
            Email me
          </a>
          <a href="#projects" className="px-2 py-3 text-sm font-medium text-accent hover:underline">
            See projects
          </a>
        </div>
      </div>
    </section>
  )
}
