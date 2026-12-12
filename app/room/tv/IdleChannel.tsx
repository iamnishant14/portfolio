export function IdleChannel({ active }: { active: boolean }) {
  return (
    <div className="tv-idle" hidden={!active} data-channel="idle">
      <div>
        <p className="tv-idle-strong">Nishant&apos;s Room</p>
        <p className="mt-3 text-ink-muted">
          Press a face button. The room look and this screen change. Scroll pans into the room, then
          back to the couch.
        </p>
      </div>
    </div>
  )
}
