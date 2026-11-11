import { render, screen } from '@testing-library/react'
import ProjectCard from '@/components/ProjectCard'
import type { Project } from '@/types'

const project: Project = {
  id: 'demo',
  title: 'Demo',
  kind: 'Personal project',
  description: 'A demo project',
  techStack: ['React'],
  flow: ['Front end', 'Back end'],
}

describe('ProjectCard', () => {
  it('shows only the links the project has', () => {
    render(<ProjectCard project={{ ...project, repo: 'https://example.com/repo' }} />)
    expect(screen.getByRole('heading', { name: 'Demo' })).toBeInTheDocument()
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Source' })).toHaveAttribute('href', 'https://example.com/repo')
    expect(screen.queryByRole('link', { name: /Live demo/ })).not.toBeInTheDocument()
  })

  it('labels the diagram with every step', () => {
    render(<ProjectCard project={project} />)
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', 'Built with Front end, then Back end')
  })

  it('shows no links when a project has none', () => {
    render(<ProjectCard project={project} />)
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })
})
