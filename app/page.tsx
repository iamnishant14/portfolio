"use client"

import { useEffect, useState } from 'react'
import Hero from '@/components/Hero'
import ResultsLedger from '@/components/ResultsLedger'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Contact from '@/components/Contact'
import PanelGlow from '@/components/PanelGlow'
import ScrollProgressBar from '@/components/ScrollProgressBar'
import FirstVisitHint from '@/components/FirstVisitHint'
import MissionComplete from '@/components/MissionComplete'
import SocialProof from '@/components/SocialProof'

export default function Home() {
  const [interactiveMode, setInteractiveMode] = useState(false)



  // Toggle interactive mode with ⌘+I (or Ctrl+I on Windows/Linux)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'i') {
        e.preventDefault()
        setInteractiveMode((prev) => !prev)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className={interactiveMode ? 'interactive-mode' : ''}>
      <ScrollProgressBar />
      <SocialProof />
      <Hero interactiveMode={interactiveMode} />
      <ResultsLedger />
      <Experience />
      <Projects interactiveMode={interactiveMode} />
      <Skills />
      <Contact />
      <PanelGlow />
      <FirstVisitHint />
      <MissionComplete />
    </div>
  )
}
