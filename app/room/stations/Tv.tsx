import { employer } from '@/content/site'
import { seasons } from '@/lib/room-content'
import { Overlay } from '../Overlay'

/** Station 1: each role is a season, each highlight an episode. */
export function Tv() {
  const all = seasons()
  return (
    <Overlay
      station="tv"
      boxWidth={400}
      boxHeight={225}
      label="Seasons"
      liveLabel="Open Experience"
    >
      <div className="tv">
        <h2 id="room-tv-title" className="text-lg font-bold">
          {employer.name}
        </h2>
        <p className="type-meta text-ink-muted">{all.length} seasons, oldest first</p>
        {all.map((s, i) => (
          <details key={s.number} data-season={s.number} className="mt-3">
            <summary
              {...(i === 0 ? { 'data-focus': '' } : {})}
              className="cursor-pointer font-semibold"
            >
              Season {s.number} · {s.title} · {s.period}
            </summary>
            <p className="mt-2 text-ink-muted">{s.summary}</p>
            <ol className="mt-2 grid gap-2">
              {s.episodes.map((e) => (
                <li key={e.number}>
                  <span className="type-meta text-ink-muted">Ep. {e.number}</span>
                  {e.metric ? (
                    <span className="ml-2 font-semibold text-accent">{e.metric}</span>
                  ) : null}
                  <p>{e.text}</p>
                </li>
              ))}
            </ol>
          </details>
        ))}
      </div>
    </Overlay>
  )
}
