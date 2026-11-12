"use client"

import { useEffect, useRef } from 'react'
import { milestones } from '@/data/experience'

const HEADER_HEIGHT = 64

// A strip that swipes sideways. On wide screens with motion allowed, GSAP pins it and scrolling down moves it across.
export default function MilestonesReel() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track || !window.matchMedia) return
    if (!window.matchMedia('(min-width: 900px)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let cancelled = false
    let revert: (() => void) | undefined

    // Loaded on demand, so GSAP never weighs on the first paint
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)
      section.dataset.pinned = 'true'
      const context = gsap.context(() => {
        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: `top top+=${HEADER_HEIGHT}`,
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })
      }, section)
      revert = () => context.revert()
    })

    return () => {
      cancelled = true
      revert?.()
      delete section.dataset.pinned
    }
  }, [])

  return (
    <section ref={sectionRef} aria-labelledby="milestones-title" className="reel-section no-print border-t border-line">
      <div className="sec-head mx-auto max-w-page px-5 md:px-8">
        <h2 id="milestones-title" className="sec-title">
          Milestones
        </h2>
        <p className="sec-lede">From a first degree in 2012 to leading a team in 2024. Scroll and the reel moves sideways; on a phone, swipe it.</p>
      </div>
      <div className="reel-outer" tabIndex={0} role="region" aria-label="Career milestones">
        <ol ref={trackRef} className="reel">
          {milestones.map((item) => (
            <li key={item.year} className="reel-card">
              <p className="reel-year" aria-hidden="true">
                {item.year.slice(2)}
              </p>
              <h3>
                <span className="sr-only">{item.year}: </span>
                {item.title}
              </h3>
              <p className="reel-text">{item.text}</p>
              <p className="reel-tag">{item.tag}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
