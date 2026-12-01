import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Field } from './components/Field'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Motion } from './components/Motion'
import { Skills } from './components/Skills'
import { Work } from './components/Work'
import { Controller } from './room/Controller'
import { Room } from './room/Room'

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-30 rounded-full bg-cyan px-4 py-2 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Field />
      <Header />
      <main id="main">
        <Room />
        <Hero />
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <Motion />
      <Controller />
    </>
  )
}
