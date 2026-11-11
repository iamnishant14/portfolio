"use client"

import { useEffect, useRef, useState } from 'react'
import { FaArrowRight, FaCode, FaStar } from 'react-icons/fa'
import type { Project } from '@/types'
import ProjectDiagram from './ProjectDiagram'

export default function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState('')
  const [hovered, setHovered] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 })

  // 3D tilt + cursor-following glow (Sources #2, #4, #8 — @himanshubuilds, @developer.jot, @sl_tech_journal)
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false) return
    if (!window.matchMedia?.('(hover: hover)')?.matches) return

    const card = cardRef.current
    if (!card) return

    const handlePointerMove = (e: PointerEvent) => {
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      const rotateX = ((y - centerY) / centerY) * -4
      const rotateY = ((x - centerX) / centerX) * 4
      setTransform(`perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`)
      // Cursor-following glow position for gradient border
      setMousePos({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 })
    }

    const handlePointerLeave = () => {
      setTransform('')
      setMousePos({ x: 50, y: 50 })
    }

    card.addEventListener('pointermove', handlePointerMove, { passive: true })
    card.addEventListener('pointerleave', handlePointerLeave)
    return () => {
      card.removeEventListener('pointermove', handlePointerMove)
      card.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [])

  return (
    <article
      ref={cardRef}
      className={`group project-card flex h-full flex-col ${project.featured ? 'project-card--featured' : ''}`}
      style={{
        transform,
        transition: 'transform 150ms ease-out',
        transformStyle: 'preserve-3d',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        ref={innerRef}
        className="flex h-full flex-col rounded-2xl glass-card p-5 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent/30 group-hover:shadow-lg"
        style={{
          boxShadow: hovered
            ? '0 12px 40px rgb(var(--glow-strong)), inset 0 1px 0 rgb(var(--ink) / 0.08)'
            : 'inset 0 1px 0 rgb(var(--ink) / 0.06)',
          '--mx': `${mousePos.x}%`,
          '--my': `${mousePos.y}%`,
        } as React.CSSProperties}
      >
        {project.featured && (
          <span className="inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-widest text-accent">
            <FaStar className="h-2.5 w-2.5" />
            Featured
          </span>
        )}
        <p className="label-mono">{project.kind}</p>
        <h3 className="mt-2 font-display text-2xl font-medium tracking-tight">{project.title}</h3>
        <p className="mt-2 leading-normal text-muted md:leading-relaxed">{project.description}</p>
        {project.outcome && (
          <div className="mt-2.5 flex items-start gap-2 rounded-md border border-line bg-raised/50 px-2.5 py-1.5 text-xs font-medium text-ink">
            <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span className="leading-snug">{project.outcome}</span>
          </div>
        )}
        <ProjectDiagram flow={project.flow} />
        <div className="tags">
          {project.techStack.map((skill) => (
            <span key={skill} className="tag" data-skill={skill}>{skill}</span>
          ))}
        </div>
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
      </div>
    </article>
  )
}