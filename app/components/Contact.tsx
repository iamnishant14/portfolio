import { education, languages, person, recognition, sections } from '@/content/site'

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-line bg-bg-panel px-(--gutter) py-[clamp(2.25rem,6vh,4rem)]"
      data-reveal
    >
      <div className="mx-auto max-w-[80rem]">
        <p className="eyebrow">{sections.contact.eyebrow}</p>
        <h2 id="contact-title" className="section-title">
          {sections.contact.title}
        </h2>
        <p className="section-intro">{sections.contact.intro}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={`mailto:${person.email}`} className="btn btn-primary">
            Email me
          </a>
          <a
            href={person.resume.href}
            download={person.resume.downloadName}
            className="btn btn-ghost"
          >
            Download résumé
          </a>
        </div>

        <ul className="mt-6 flex flex-wrap gap-4" aria-label="Social">
          {person.social.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-ink-muted underline underline-offset-3 hover:text-amber"
                rel="noopener noreferrer"
                target="_blank"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
          <div>
            <h3 className="font-mono text-[0.68rem] font-medium tracking-[0.08em] text-ink-muted uppercase">
              Education
            </h3>
            <ul className="mt-3 list-none space-y-3 p-0">
              {education.map((entry) => (
                <li key={entry.school}>
                  <p className="font-medium">{entry.degree}</p>
                  <p className="text-sm text-ink-muted">
                    {entry.school} · {entry.period}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-mono text-[0.68rem] font-medium tracking-[0.08em] text-ink-muted uppercase">
              Languages
            </h3>
            <ul className="mt-3 list-none space-y-1 p-0">
              {languages.map((language) => (
                <li key={language.name} className="text-ink-muted">
                  <span className="font-medium text-ink">{language.name}</span> · {language.level}
                </li>
              ))}
            </ul>
            <h3 className="mt-6 font-mono text-[0.68rem] font-medium tracking-[0.08em] text-ink-muted uppercase">
              Recognition
            </h3>
            <ul className="mt-3 list-none p-0">
              {recognition.map((item) => (
                <li key={item} className="text-ink-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
