import { DownloadIcon } from '@/app/components/icons'
import { person } from '@/content/site'
import { Overlay } from '../Overlay'

/** Station 0 and the no-JS hero: the page's only h1. */
export function Couch() {
  return (
    <Overlay station="couch" boxWidth={510} boxHeight={272} inert={false}>
      <div className="couch">
        <h1 id="room-couch-title" className="font-display text-[2.25rem] leading-none font-bold">
          {person.firstName} {person.lastName}
        </h1>
        <p className="mt-3 font-semibold">{person.roleLine}</p>
        <p className="mt-2 text-ink-muted">{person.lede}</p>
        <a
          href={person.resume.href}
          download={person.resume.downloadName}
          data-focus
          className="btn btn-primary mt-4"
        >
          <DownloadIcon />
          Download résumé
        </a>
      </div>
    </Overlay>
  )
}
