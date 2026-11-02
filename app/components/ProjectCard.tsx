import { FaArrowRight, FaCode } from 'react-icons/fa'
import type { Project } from '@/types'

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent md:p-8">
      <p className="label-mono">{project.kind}</p>
      <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">{project.title}</h3>
      <p className="mt-3 leading-relaxed text-muted">{project.description}</p>
      {project.outcome && <p className="mt-3 font-medium leading-relaxed">{project.outcome}</p>}
      <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label="Technologies">
        {project.techStack.map((tech) => (
          <li key={tech} className="rounded-md bg-raised px-2.5 py-1 font-mono text-xs">
            {tech}
          </li>
        ))}
      </ul>
      {(project.liveDemo || project.repo) && (
        <div className="no-print mt-5 flex gap-5 text-sm font-semibold">
          {project.liveDemo && (
            <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-accent hover:underline">
              Live demo
              <FaArrowRight aria-hidden />
            </a>
          )}
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-accent">
              <FaCode aria-hidden />
              Source
            </a>
          )}
        </div>
      )}
    </article>
  )
}
