import Hero from '@/components/Hero'
import ResultsLedger from '@/components/ResultsLedger'
import Experience from '@/components/Experience'
import Services from '@/components/Services'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Contact from '@/components/Contact'
import PanelGlow from '@/components/PanelGlow'
import ScrollProgressBar from '@/components/ScrollProgressBar'

export default function Home() {
  return (
    <>
      <ScrollProgressBar />
      <Hero />
      <ResultsLedger />
      <Experience />
      <Services />
      <Projects />
      <Skills />
      <Contact />
      <PanelGlow />
    </>
  )
}
