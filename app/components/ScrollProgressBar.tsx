"use client"

import { useEffect, useState } from 'react'

export default function ScrollProgressBar() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // JS fallback for browsers without animation-timeline: view()
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      if (docHeight > 0) {
        setProgress(Math.min(1, scrollTop / docHeight))
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div
      className="scroll-progress scroll-progress--gradient"
      style={{ transform: `scaleX(${progress})` } as React.CSSProperties}
    >
      <div className="scroll-fill" />
    </div>
  )
}
