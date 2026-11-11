"use client"

import { useEffect, useRef, useState } from 'react'
import { FaEnvelope, FaCaretDown } from 'react-icons/fa'
import { config } from '@/data/config'
import { company } from '@/data/experience'
import HeroNetwork from './HeroNetwork'
import NetworkFallback from './NetworkFallback'
import SaveResumeButton from './SaveResumeButton'

export default function Hero({ interactiveMode = false }: { interactiveMode?: boolean }) {
  const [lead] = config.headline.split(config.headlineFocus)
  const heroRef = useRef<HTMLDivElement>(null)
  const scrollIndicatorRef = useRef<HTMLDivElement>(null)
  const [scrollY, setScrollY] = useState(0)
  const [isScrolledPast, setIsScrolledPast] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  // Check if scroll indicator was dismissed
  useEffect(() => {
    const dismissed = localStorage.getItem('scroll-indicator-dismissed')
    if (dismissed) setDismissed(true)
  }, [])

  // Parallax effect on hero text + scroll indicator visibility (cinematic scrolling pattern)
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const handleScroll = () => {
      const hero = heroRef.current
      if (!hero) return
      const rect = hero.getBoundingClientRect()
      if (rect.bottom > 0) {
        setScrollY(Math.max(0, rect.top / window.innerHeight))
        // Fade out scroll indicator when hero is mostly scrolled past
        if (scrollIndicatorRef.current) {
          setIsScrolledPast(rect.top < -100)
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleDismissScrollIndicator = () => {
    setDismissed(true)
    localStorage.setItem('scroll-indicator-dismissed', 'true')
  }

  return (
    <section ref={heroRef} className={`relative overflow-hidden ${interactiveMode ? 'interactive-mode--hero' : ''}`}>
      <HeroNetwork fallback={<NetworkFallback />}>
        {/* Ambient gradient overlay for cinematic effect */}
        <div className="hero-ambient" />
        
        <div
          className="will-change-transform"
          style={{
            transform: `translateY(${scrollY * 40}px)`,
            opacity: Math.max(0.3, 1 - scrollY * 0.8),
            transition: 'transform 100ms linear, opacity 100ms linear',
          }}
        >
          <p className="settle font-mono text-sm leading-relaxed text-muted">
            {config.role} · <span className="text-ink">{company.name}</span> · 8+ years · {config.location}
          </p>
          <h1 className="settle [--settle-delay:40ms] hero-title mt-4 max-w-5xl text-balance font-display">
            {config.name} {lead}
            <span id="w-problems" className="bg-gradient-to-r from-accent to-accent/70 bg-clip-text text-transparent">{config.headlineFocus}</span>
          </h1>
          {/* On phones the summary moves below the results, so results reach the first screen */}
          <p className="settle [--settle-delay:80ms] mt-4 hidden max-w-3xl leading-relaxed text-muted md:block print:block">{config.summary}</p>
          <div className="settle [--settle-delay:120ms] no-print mt-6 flex flex-wrap items-center gap-3">
            <SaveResumeButton />
            <a href={`mailto:${config.email}`} className="btn-secondary">
              <FaEnvelope aria-hidden />
              Email me
            </a>
            <a href="#projects" className="md:hidden px-2 py-3 text-sm font-medium text-accent hover:underline">
              See projects
            </a>
          </div>
        </div>

        {/* Scroll indicator with bouncing chevron — dismissible */}
        {!dismissed && (
          <div
            ref={scrollIndicatorRef}
            className={`scroll-indicator ${isScrolledPast ? 'scroll-indicator--fade' : ''}`}
          >
            <span className="scroll-indicator__text">Scroll</span>
            <FaCaretDown className="scroll-indicator__chevron" aria-hidden />
            <button
              className="scroll-indicator__dismiss"
              onClick={handleDismissScrollIndicator}
              aria-label="Dismiss scroll indicator"
            >
              ×
            </button>
          </div>
        )}
      </HeroNetwork>
    </section>
  )
}
