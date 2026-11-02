import { awards, education, languages } from '@/data/experience'
import { skillGroups } from '@/data/skills'
import Reveal from './Reveal'
import Section from './Section'

export default function Skills() {
  return (
    <Section id="skills" label="Skills" title="From the interface to the infrastructure.">
      <dl className="divide-y divide-line border-y border-line">
        {skillGroups.map((group) => (
          <Reveal key={group.title} className="grid gap-3 py-5 md:grid-cols-[10rem_1fr] md:gap-6">
            <dt className="label-mono pt-1.5">{group.title}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="rounded-md border border-line px-3 py-1.5 text-sm font-medium">
                    {skill}
                  </li>
                ))}
              </ul>
            </dd>
          </Reveal>
        ))}
      </dl>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        <Reveal className="h-full">
          <div className="h-full rounded-2xl border border-line bg-surface p-6">
            <h3 className="label-mono">Education</h3>
            <ul className="mt-3 space-y-4">
              {education.map((item) => (
                <li key={item.degree}>
                  <p className="font-display text-lg font-semibold">{item.degree}</p>
                  <p className="mt-1 text-muted">
                    {item.school} · {item.period}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="h-full">
          <div className="h-full rounded-2xl border border-line bg-surface p-6">
            <h3 className="label-mono">Languages</h3>
            <ul className="mt-3 space-y-1">
              {languages.map((language) => (
                <li key={language.name}>
                  <span className="font-display text-lg font-semibold">{language.name}</span>
                  <span className="text-muted"> · {language.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.16} className="h-full">
          <div className="h-full rounded-2xl border border-line bg-surface p-6">
            <h3 className="label-mono">Recognition</h3>
            <ul className="mt-3 space-y-1">
              {awards.map((award) => (
                <li key={award} className="font-display text-lg font-semibold">
                  {award}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
