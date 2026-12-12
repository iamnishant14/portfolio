import { topics } from '@/lib/room/content'

export function MonitorKafkaPanel() {
  const all = topics()
  const msg = all[0]?.messages[0]
  if (!msg) return <p className="text-ink-muted">No project stream.</p>

  const p = msg.project
  return (
    <div className="station-card" data-station="monitor">
      <h3>Projects · Kafka</h3>
      <dl className="station-kafka">
        <dt>topic=</dt>
        <dd>
          {msg.topic} partition={msg.partition} offset={msg.offset} key={msg.key}
        </dd>
      </dl>
      <p className="mt-2 font-medium">{p.title}</p>
      <p className="mt-1 text-sm text-ink-muted">{p.description}</p>
      <p className="mt-1 text-sm font-medium">{p.outcome}</p>
      <p className="mt-1 text-sm text-ink-muted">Stack: {p.stack.join(', ')}</p>
    </div>
  )
}

export function MonitorStationPanel() {
  return (
    <div id="station-monitor">
      <MonitorKafkaPanel />
    </div>
  )
}
