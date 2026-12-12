import type { TvChannel } from './types'
import { ContactChannel } from './tv/ContactChannel'
import { ExperienceChannel } from './tv/ExperienceChannel'
import { IdleChannel } from './tv/IdleChannel'
import { ProjectsChannel } from './tv/ProjectsChannel'
import { SkillsChannel } from './tv/SkillsChannel'

type Props = {
  channel: TvChannel | 'idle'
}

export function Tv({ channel }: Props) {
  return (
    <div id="tv" aria-live="polite">
      <div className="tv-bezel">
        <IdleChannel active={channel === 'idle'} />
        <ExperienceChannel active={channel === 'experience'} />
        <ProjectsChannel active={channel === 'projects'} />
        <SkillsChannel active={channel === 'skills'} />
        <ContactChannel active={channel === 'contact'} />
      </div>
    </div>
  )
}
