import { buildSkillGraph } from '@/lib/room/content'

const nodes = buildSkillGraph().nodes

export function SkillsChannel({ active }: { active: boolean }) {
  return (
    <div className="tv-channel" hidden={!active} data-channel="skills">
      <h2>Skills</h2>
      <div className="tv-graph">
        {nodes.map((skill) => (
          <span key={skill} className="tv-graph-pill">
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}
