import { Contact } from './Contact'
import { Experience } from './Experience'
import { Intro } from './Intro'
import { Skills } from './Skills'
import { Work } from './Work'

/**
 * Everything the room shows, as an ordinary page under it: the path for no JS,
 * screen readers that skip the room, and anyone who wants to skim.
 * Experience already carries earlier roles, education, languages and recognition.
 */
export function PlainVersion() {
  return (
    <section id="plain" aria-labelledby="plain-title" className="pt-20 md:pt-28">
      <h2 id="plain-title" className="type-section mx-auto mb-8 max-w-[1280px] px-(--gutter)">
        Plain version
      </h2>
      <Intro />
      <Work />
      <Experience />
      <Skills />
      <Contact />
    </section>
  )
}
