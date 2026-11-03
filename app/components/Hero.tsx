import { FaEnvelope } from 'react-icons/fa'
import { config } from '@/data/config'
import { company } from '@/data/experience'
import HeroNetwork from './HeroNetwork'
import NetworkFallback from './NetworkFallback'
import SaveResumeButton from './SaveResumeButton'

export default function Hero() {
  const [lead] = config.headline.split(config.headlineFocus)

  return (
    <HeroNetwork fallback={<NetworkFallback />}>
      <p className="settle font-mono text-sm leading-relaxed text-muted">
        {config.role} · <span className="text-ink">{company.name}</span> · 8+ years · {config.location}
      </p>
      <h1 className="settle [--settle-delay:40ms] hero-title mt-4 max-w-5xl text-balance font-display">
        {config.name} {lead}
        <span id="w-problems">{config.headlineFocus}</span>
      </h1>
      {/* On phones the summary moves below the results, so results reach the first screen */}
      <p className="settle [--settle-delay:80ms] mt-4 hidden max-w-3xl leading-relaxed text-muted md:block print:block">{config.summary}</p>
      <div className="settle [--settle-delay:120ms] no-print mt-6 flex flex-wrap items-center gap-3">
        <SaveResumeButton />
        <a href={`mailto:${config.email}`} className="btn-ghost">
          <FaEnvelope aria-hidden />
          Email me
        </a>
        <a href="#projects" className="hidden px-2 py-3 text-sm font-medium text-accent hover:underline md:inline">
          See projects
        </a>
      </div>
    </HeroNetwork>
  )
}
