import { projects } from '@/data/projects'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'
import Section from './Section'

export default function Projects() {
  return (
    <Section id="projects" label="Projects" title="Things I’ve built and shipped.">
      <ul className="grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => (
          <li key={project.id} className={project.featured ? 'md:col-span-2' : undefined}>
            <Reveal delay={index * 0.08} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
