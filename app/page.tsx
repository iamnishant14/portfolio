import {
  earlierRoles,
  education,
  employer,
  languages,
  person,
  projects,
  recognition,
  roles,
  skillGroups,
} from '@/content/site'
import type { Highlight } from '@/content/types'
import { ThemeToggle } from './components/ThemeToggle'
import { DownloadIcon, MailIcon } from './components/icons'

const name = `${person.firstName} ${person.lastName}`

export default function Home() {
  return (
    <>
      <a
        href="#plain"
        className="sr-only z-30 rounded-full bg-cyan px-4 py-2 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to plain version
      </a>
      <header className="flex min-h-14 items-center justify-end px-[var(--gutter)] py-4">
        <ThemeToggle />
      </header>
      <main id="main">
        <section id="top" className="px-[var(--gutter)] pb-20">
          <h1 className="type-name">{name}</h1>
          <p className="mt-[22px] max-w-[34ch] text-[clamp(1.05rem,2.2vw,1.35rem)] leading-[1.35] font-medium">
            {person.role}
          </p>
          <p className="mt-3.5 max-w-[46ch] text-ink-muted">{person.lede}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              className="btn btn-primary"
              href={person.resume.href}
              download={person.resume.downloadName}
            >
              <DownloadIcon />
              Download résumé
            </a>
            <a className="btn btn-ghost" href={`mailto:${person.email}`}>
              <MailIcon />
              Email me
            </a>
          </div>
        </section>

        <section id="plain" aria-label="All content" className="px-[var(--gutter)] pb-24">
          <p className="max-w-[62ch] font-medium">
            {person.firstName} {person.lastName}
          </p>
          <p className="mt-4 max-w-[62ch] text-ink-muted">{person.lede}</p>
          <p className="mt-4 max-w-[62ch] text-ink-muted">
            <a className="link" href={person.siteUrl}>
              {person.siteUrl}
            </a>
          </p>
          <p className="mt-4 max-w-[62ch] text-ink-muted">{person.summary}</p>
          <p className="mt-4 max-w-[62ch] text-ink-muted">{person.yearsLine}</p>
          <p className="mt-4 max-w-[62ch] text-ink-muted">{person.roleLine}</p>
          <p className="mt-4 max-w-[62ch] text-ink-muted">
            {person.employer} · {person.location}
          </p>

          <h2 id="experience" className="type-section mt-16">
            Experience
          </h2>
          <p className="mt-4 max-w-[52ch] font-medium">{employer.name}</p>
          <p className="type-meta mt-1 text-ink-muted">
            {employer.location} · {employer.period}
          </p>
          {roles.map((role) => (
            <article key={role.id} className="mt-8 max-w-[72ch]">
              <h3 className="type-title">{role.title}</h3>
              <p className="type-meta mt-2 text-ink-muted">{role.period}</p>
              <p className="mt-3 text-ink-muted">{role.summary}</p>
              <ul className="mt-4 grid gap-3">
                {role.highlights.map((h: Highlight) => (
                  <li key={h.text}>
                    {h.metric ? (
                      <span className="type-meta font-medium text-accent">{h.metric} </span>
                    ) : null}
                    <span>{h.text}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-ink-muted">
                <span className="font-medium text-ink">Skills:</span> {role.skills.join(', ')}
              </p>
            </article>
          ))}
          {earlierRoles.map((role) => (
            <article key={`${role.company}-${role.period}`} className="mt-8 max-w-[62ch]">
              <h3 className="type-title">{role.title}</h3>
              <p className="type-meta mt-2 text-ink-muted">
                {role.company} · {role.period}
              </p>
              <p className="mt-3 text-ink-muted">{role.description}</p>
              <p className="mt-3 text-ink-muted">
                <span className="font-medium text-ink">Skills:</span> {role.skills.join(', ')}
              </p>
            </article>
          ))}

          <h2 id="work" className="type-section mt-16">
            Work
          </h2>
          {projects.map((project) => (
            <article key={project.id} className="mt-8 max-w-[62ch]">
              <h3 className="type-title">{project.title}</h3>
              <p className="type-meta mt-2 text-ink-muted">{project.kind}</p>
              <p className="mt-3">{project.description}</p>
              <p className="mt-3 font-medium">{project.outcome}</p>
              <p className="mt-3 text-ink-muted">
                <span className="font-medium text-ink">Stack:</span> {project.stack.join(', ')}
              </p>
            </article>
          ))}

          <h2 id="skills" className="type-section mt-16">
            Skills
          </h2>
          {skillGroups.map((group) => (
            <p key={group.title} className="mt-4 max-w-[62ch]">
              <span className="font-medium">{group.title}</span>
              <span className="text-ink-muted"> — {group.skills.join(', ')}</span>
            </p>
          ))}

          <h2 id="education" className="type-section mt-16">
            Education
          </h2>
          {education.map((entry) => (
            <article key={entry.degree} className="mt-6 max-w-[62ch]">
              <p className="type-meta text-ink-muted">{entry.period}</p>
              <p className="mt-1 font-medium">{entry.degree}</p>
              <p className="text-ink-muted">{entry.school}</p>
            </article>
          ))}

          <h2 id="languages" className="type-section mt-16">
            Languages
          </h2>
          <ul className="mt-4 max-w-[62ch]">
            {languages.map((lang) => (
              <li key={lang.name}>
                {lang.name} <span className="text-ink-muted">· {lang.level}</span>
              </li>
            ))}
          </ul>

          <h2 id="recognition" className="type-section mt-16">
            Recognition
          </h2>
          <ul className="mt-4 max-w-[62ch]">
            {recognition.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2 id="contact" className="type-section mt-16">
            Contact
          </h2>
          <p className="mt-4">
            <a className="link" href={`mailto:${person.email}`}>
              {person.email}
            </a>
          </p>
          <p className="mt-4">
            <a
              className="link"
              href={person.resume.href}
              download={person.resume.downloadName}
            >
              Download résumé ({person.resume.href})
            </a>
          </p>
          <ul className="mt-3">
            {person.social.map((link) => (
              <li key={link.href}>
                <a className="link" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  )
}
