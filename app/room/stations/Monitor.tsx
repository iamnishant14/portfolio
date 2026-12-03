import { topics } from '@/lib/room-content'
import { Overlay } from '../Overlay'

/** Station 2: projects as messages on topics; opening one marks it read. */
export function Monitor() {
  return (
    <Overlay
      station="monitor"
      boxWidth={360}
      boxHeight={222}
      label="Projects"
      liveLabel="Open Projects"
    >
      <div className="monitor font-mono">
        <h2 id="room-monitor-title" className="sr-only">
          Projects
        </h2>
        {topics().map((t, i) => (
          <section key={t.name} aria-label={t.name} className="mt-3 first:mt-0">
            <h3 className="text-cyan">{t.name}</h3>
            {t.messages.map((m, j) => (
              <details key={m.project.id} data-project={m.project.id} className="mt-1">
                <summary
                  {...(i === 0 && j === 0 ? { 'data-focus': '' } : {})}
                  className="cursor-pointer"
                >
                  offset {m.offset} · {m.project.title}
                </summary>
                <div className="mt-1 mb-3 grid gap-1 pl-4 font-sans">
                  <p>{m.project.description}</p>
                  <p className="font-medium">{m.project.outcome}</p>
                  <p className="type-meta text-ink-muted">{m.project.stack.join(' · ')}</p>
                </div>
              </details>
            ))}
          </section>
        ))}
      </div>
    </Overlay>
  )
}
