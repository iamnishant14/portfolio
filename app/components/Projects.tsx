import { projects } from '@/data/projects'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'
import Section from './Section'

export default function Projects() {
  return (
    <Section id="projects" label="Projects" title="Things I’ve built and shipped.">
      <ul className="grid gap-x-10 gap-y-8 md:grid-cols-2">
        {projects.map((project) => (
          <Reveal as="li" key={project.id} className={`project ${project.featured ? 'md:col-span-2' : ''}`}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
