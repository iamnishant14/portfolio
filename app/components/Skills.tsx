import { awards, education, languages } from '@/data/experience'
import { skillGroups } from '@/data/skills'
import Reveal from './Reveal'
import Section from './Section'

export default function Skills() {
  return (
    <Section id="skills" label="Skills" title="From the interface to the infrastructure.">
      <dl className="divide-y divide-line border-y border-line">
        {skillGroups.map((group) => (
          <Reveal key={group.title} className="skill-row grid gap-1 py-3 md:grid-cols-[10rem_1fr] md:gap-6">
            <dt className="label-mono md:pt-1">{group.title}</dt>
            <dd className="leading-relaxed">{group.skills.join(' · ')}</dd>
          </Reveal>
        ))}
      </dl>

      <div className="mt-8 grid gap-8 md:grid-cols-3">
        <Reveal className="fact">
          <h3 className="label-mono">Education</h3>
          <ul className="mt-3 space-y-3">
            {education.map((item) => (
              <li key={item.degree}>
                <p className="font-medium">{item.degree}</p>
                <p className="text-sm text-muted">
                  {item.school} · {item.period}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="fact">
          <h3 className="label-mono">Languages</h3>
          <ul className="mt-3 space-y-1">
            {languages.map((language) => (
              <li key={language.name}>
                <span className="font-medium">{language.name}</span>
                <span className="text-muted"> · {language.level}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="fact">
          <h3 className="label-mono">Recognition</h3>
          <ul className="mt-3 space-y-1">
            {awards.map((award) => (
              <li key={award} className="font-medium">{award}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
