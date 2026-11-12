import { FaEnvelope } from 'react-icons/fa'
import { config } from '@/data/config'
import HeroNetwork from './HeroNetwork'
import IdCard from './IdCard'
import NetworkFallback from './NetworkFallback'
import SaveResumeButton from './SaveResumeButton'

export default function Hero() {
  const [first, second] = config.tagline

  return (
    <HeroNetwork fallback={<NetworkFallback />}>
      <div className="hero-grid">
        <div className="hero-copy">
          {/* The spaces keep the name readable as one sentence once the lines stack */}
          <h1 className="hero-title">
            <span className="hero-line settle">{config.name}</span>{' '}
            <span className="hero-line hero-outline settle [--settle-delay:60ms]">{config.lastName}</span>{' '}
            <span className="hero-line settle [--settle-delay:120ms]">{first}</span>{' '}
            <span id="w-problems" className="hero-line settle [--settle-delay:180ms]">{second}</span>
          </h1>
          <p className="hero-lede settle [--settle-delay:240ms]">{config.lede}</p>
          <div className="settle [--settle-delay:300ms] no-print mt-6 flex flex-wrap items-center gap-3">
            <SaveResumeButton />
            <a href={`mailto:${config.email}`} className="btn-secondary">
              <FaEnvelope aria-hidden />
              Email me
            </a>
          </div>
          <dl className="hero-stats settle [--settle-delay:360ms] no-print">
            {config.heroStats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
          <p className="hidden print:block">{config.summary}</p>
        </div>
        <IdCard />
      </div>
    </HeroNetwork>
  )
}
