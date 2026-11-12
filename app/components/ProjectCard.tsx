import { FaArrowRight, FaCode } from 'react-icons/fa'
import type { Project } from '@/types'
import ProjectDiagram from './ProjectDiagram'

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="work">
      <p className="work-kind">{project.kind}</p>
      <div className="min-w-0">
        <h3 className="work-title">{project.title}</h3>
        <p className="work-text">{project.description}</p>
        {project.outcome && <p className="work-outcome">{project.outcome}</p>}
        <ProjectDiagram flow={project.flow} />
        <div className="tags">
          {project.techStack.map((skill) => (
            <span key={skill} className="tag" data-skill={skill}>{skill}</span>
          ))}
        </div>
        {(project.liveDemo || project.repo) && (
          <div className="no-print mt-3 flex gap-5 text-sm font-semibold">
            {project.liveDemo && (
              <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-signal hover:underline">
                Live demo
                <FaArrowRight aria-hidden />
              </a>
            )}
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-signal">
                <FaCode aria-hidden />
                Source
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
