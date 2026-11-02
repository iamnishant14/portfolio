import { FaArrowRight, FaCode } from 'react-icons/fa'
import type { Project } from '@/types'

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col border-t border-line pt-5">
      <p className="label-mono">{project.kind}</p>
      <h3 className="mt-2 font-display text-2xl font-medium tracking-tight">{project.title}</h3>
      <p className="mt-2 leading-relaxed text-muted">{project.description}</p>
      {project.outcome && <p className="mt-2 font-medium leading-relaxed">{project.outcome}</p>}
      <p className="mt-3 font-mono text-xs leading-relaxed text-muted">{project.techStack.join(' · ')}</p>
      {(project.liveDemo || project.repo) && (
        <div className="no-print mt-3 flex gap-5 text-sm font-semibold">
          {project.liveDemo && (
            <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-accent hover:underline">
              Live demo
              <FaArrowRight aria-hidden />
            </a>
          )}
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-accent">
              <FaCode aria-hidden />
              Source
            </a>
          )}
        </div>
      )}
    </article>
  )
}
