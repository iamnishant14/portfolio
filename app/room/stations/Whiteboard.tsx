import { skillGroups } from '@/content/site'
import { buildSkillGraph, layoutGraph } from '@/lib/skill-graph'
import { Overlay } from '../Overlay'
import { SkillGraph } from './SkillGraph'

const GRAPH = buildSkillGraph()
const POS = layoutGraph(GRAPH)

/** Station 3: skills graph; the grouped list stays as screen-reader text. */
export function Whiteboard() {
  return (
    <Overlay
      station="whiteboard"
      boxWidth={380}
      boxHeight={324}
      label="Skills"
      liveLabel="Open Skills"
    >
      <div className="whiteboard">
        <SkillGraph graph={GRAPH} pos={POS} />
        <h2 id="room-whiteboard-title" className="sr-only">
          Skills
        </h2>
        <div className="sr-only">
          {skillGroups.map((g) => (
            <div key={g.title} className="mb-3 break-inside-avoid">
              <h3 className="font-bold">{g.title}</h3>
              <ul>
                {g.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Overlay>
  )
}
