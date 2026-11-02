"use client"

import { useEffect, useRef } from 'react'

const STAGGER_MS = 90
const MAX_STAGGER = 3

let observer: IntersectionObserver | undefined

function getObserver() {
  // The huge top margin also counts anything already scrolled past, so jumping
  // to a section never leaves the blocks above it hidden.
  observer ??= new IntersectionObserver(
    (entries, current) => {
      let onScreen = 0
      entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        .forEach((entry) => {
          const element = entry.target as HTMLElement
          // Blocks that arrive together follow each other instead of landing at once.
          if (entry.boundingClientRect.bottom > 0) {
            element.style.setProperty('--reveal-delay', `${Math.min(onScreen, MAX_STAGGER) * STAGGER_MS}ms`)
            onScreen += 1
          }
          element.classList.remove('reveal-pending')
          current.unobserve(element)
        })
    },
    { rootMargin: '100000px 0px -8% 0px' }
  )
  return observer
}

// Content is visible in the static HTML. Only blocks still below the screen
// are hidden, and only once JavaScript has loaded, so a failed script hides nothing.
export default function Reveal({
  children,
  as = 'div',
  className = '',
}: {
  children: React.ReactNode
  as?: 'div' | 'li'
  className?: string
}) {
  const ref = useRef<HTMLElement>(null)
  const Tag = as as 'div'

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    if (element.getBoundingClientRect().top < window.innerHeight) return

    element.classList.add('reveal-pending')
    const current = getObserver()
    current.observe(element)
    return () => {
      current.unobserve(element)
      element.classList.remove('reveal-pending')
    }
  }, [])

  return <Tag ref={ref as React.RefObject<HTMLDivElement>} className={`reveal ${className}`}>{children}</Tag>
}
