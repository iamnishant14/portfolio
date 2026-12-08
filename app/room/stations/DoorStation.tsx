import { person } from '@/content/site'

export function DoorPanel() {
  return (
    <aside className="station-card" data-station="door">
      <h3>Shuttle out</h3>
      <p className="mt-2 text-sm text-ink-muted">
        Leave the room — same links as the TV contact channel.
      </p>
      <div className="mt-3 flex flex-col gap-2">
        <a className="btn btn-primary !h-10 text-sm" href={`mailto:${person.email}`}>
          Email me
        </a>
        {person.social.map((link) => (
          <a key={link.href} className="btn btn-ghost !h-10 text-sm" href={link.href}>
            {link.label}
          </a>
        ))}
      </div>
    </aside>
  )
}

export function DoorStationPanel() {
  return (
    <div id="station-door">
      <DoorPanel />
    </div>
  )
}
