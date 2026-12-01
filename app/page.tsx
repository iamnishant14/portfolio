import { Field } from './components/Field'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Motion } from './components/Motion'
import { PlainVersion } from './components/PlainVersion'
import { Controller } from './room/Controller'
import { Room } from './room/Room'

export default function Home() {
  return (
    <>
      <a
        href="#plain"
        className="sr-only z-30 rounded-full bg-cyan px-4 py-2 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to plain version
      </a>
      <Field />
      <Header />
      <main id="main">
        <Room />
        <PlainVersion />
      </main>
      <Footer />
      <Motion />
      <Controller />
    </>
  )
}
