import Hero from '@/components/Hero'
import ResultsLedger from '@/components/ResultsLedger'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Contact from '@/components/Contact'
import PanelGlow from '@/components/PanelGlow'

export default function Home() {
  return (
    <>
      <Hero />
      <ResultsLedger />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
      <PanelGlow />
    </>
  )
}
