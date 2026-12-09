import { person } from '@/content/site'
import { DownloadIcon, MailIcon } from '@/app/components/icons'

const name = `${person.firstName} ${person.lastName}`

export function CouchStation() {
  return (
    <section id="top" className="couch-panel" aria-labelledby="room-name">
      <h1 id="room-name" className="type-name">
        {name}
      </h1>
      <p className="couch-role max-w-[34ch] text-[clamp(1.05rem,2.2vw,1.35rem)] leading-[1.35] font-medium">
        {person.role}
      </p>
      <p className="couch-lede max-w-[46ch] text-ink-muted">{person.lede}</p>
      <div className="couch-actions flex flex-wrap gap-3">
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
  )
}
