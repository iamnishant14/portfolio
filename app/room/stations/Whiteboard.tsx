import { skillGroups } from '@/content/site'
import { Overlay } from '../Overlay'

/** Station 3: skill groups as headed lists. */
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
        <p data-skill-neighbours aria-live="polite" className="mb-2 font-medium" />
        <h2 id="room-whiteboard-title" className="sr-only">
          Skills
        </h2>
        {/* tabIndex: something to focus on a jump; the lists hold no controls */}
        <div data-focus tabIndex={-1} className="columns-2 gap-4 outline-none">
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
