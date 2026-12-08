import { topics } from '@/lib/room/content'

export function ProjectsChannel({ active }: { active: boolean }) {
  const lines = topics().flatMap((topic) =>
    topic.messages.map(
      (m) => `topic=${m.topic} partition=${m.partition} offset=${m.offset} key=${m.key}`,
    ),
  )

  return (
    <div className="tv-channel" hidden={!active} data-channel="projects">
      <h2>Projects</h2>
      <p className="tv-kafka">
        {lines.map((line) => (
          <span key={line}>
            {line}
            <br />
          </span>
        ))}
      </p>
    </div>
  )
}
