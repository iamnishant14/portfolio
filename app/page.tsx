import Hero from '@/components/Hero'
import ResultsLedger from '@/components/ResultsLedger'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Contact from '@/components/Contact'
import ScrollProgressIndicator from '@/components/ScrollProgressIndicator'

export default function Home() {
  return (
    <>
      <ScrollProgressIndicator />
      <Hero />
      <ResultsLedger />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </>
  )
}
