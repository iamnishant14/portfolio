import { projects } from '@/data/projects'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'
import Section from './Section'

interface ProjectsProps {
  interactiveMode?: boolean
}

export default function Projects({ interactiveMode = false }: ProjectsProps) {
  return (
    <Section id="projects" label="Projects" title="Flagship systems, AI-driven observability, and production platforms." rail>
      <ul className="grid gap-3.5 md:grid-cols-2">
        {projects.map((project) => (
          <Reveal
            as="li"
            key={project.id}
            id={project.id}
            data-skills={project.techStack.join('|')}
            className={`panel project ${project.featured ? 'md:col-span-2' : ''}`}
          >
            <ProjectCard project={project} interactiveMode={interactiveMode} />
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
