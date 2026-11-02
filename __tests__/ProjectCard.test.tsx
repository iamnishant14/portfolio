import { render, screen } from '@testing-library/react'
import ProjectCard from '@/components/ProjectCard'
import type { Project } from '@/types'

const project: Project = {
  id: 'demo',
  title: 'Demo',
  description: 'A demo project',
  tags: ['React'],
  image: '/demo.png',
  techStack: ['React'],
}

describe('ProjectCard', () => {
  it('shows only the links the project has', () => {
    render(<ProjectCard project={{ ...project, repo: 'https://example.com/repo' }} />)
    expect(screen.getByRole('heading', { name: 'Demo' })).toBeInTheDocument()
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('Source').closest('a')).toHaveAttribute('href', 'https://example.com/repo')
    expect(screen.queryByText('Live Demo')).not.toBeInTheDocument()
  })
})
