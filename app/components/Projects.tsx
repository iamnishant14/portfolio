import { projects } from '@/data/projects'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'
import Section from './Section'

export default function Projects() {
  return (
    <Section id="projects" label="Selected work" title="Five systems, with what changed for the people using them.">
      <ul className="work-list">
        {projects.map((project) => (
          <Reveal as="li" key={project.id} id={project.id} data-skills={project.techStack.join('|')} className="project">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
