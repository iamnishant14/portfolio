"use client"

import { useEffect, useState } from 'react'
import { FaCheckCircle, FaTrophy } from 'react-icons/fa'
import { config } from '@/data/config'
import { projects } from '@/data/projects'

export default function MissionComplete() {
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    // Check if already dismissed in localStorage
    const dismissed = localStorage.getItem('mission-complete-dismissed')
    if (dismissed) return

    // Listen for scroll to bottom of page
    const handleScroll = () => {
      const scrollBottom = window.innerHeight + window.scrollY
      const pageHeight = document.documentElement.scrollHeight
      if (scrollBottom >= pageHeight - 100) {
        setVisible(true)
        // Dismiss the first-visit hint to prevent overlap
        localStorage.setItem('portfolio-first-visit-hint-dismissed', '1')
      } else {
        setVisible(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleDismiss = () => {
    setDismissed(true)
    localStorage.setItem('mission-complete-dismissed', 'true')
  }

  if (dismissed || !visible) return null

  const projectList = projects || []
  const projectCount = projectList.length
  const skillCount = new Set(projectList.flatMap((p) => p.techStack)).size

  return (
    <div className="mission-complete" role="status" aria-live="polite">
      <div className="mission-complete__inner">
        <FaTrophy className="mission-complete__icon" aria-hidden />
        <div className="mission-complete__content">
          <span className="mission-complete__title">Mission Complete</span>
          <span className="mission-complete__stats">
            {projectCount} projects explored · {skillCount}+ skills reviewed · {config.name} ready for action
          </span>
        </div>
        <button
          className="mission-complete__dismiss"
          onClick={handleDismiss}
          aria-label="Dismiss mission complete banner"
        >
          <FaCheckCircle aria-hidden />
        </button>
      </div>
    </div>
  )
}
