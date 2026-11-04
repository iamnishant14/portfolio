import { fireEvent, render, screen } from '@testing-library/react'
import Home from '@/page'
import { earlierRoles, roles } from '@/data/experience'
import { projects } from '@/data/projects'
import { skillGroups } from '@/data/skills'

const known = skillGroups.flatMap((group) => group.skills)
const marked = (container: HTMLElement) =>
  [...container.querySelectorAll<HTMLElement>('[data-skills].match')].map((element) => element.id || element.textContent)

describe('skill explorer', () => {
  it('starts on one skill without outlining any cards', () => {
    const { container } = render(<Home />)
    expect(screen.getByRole('button', { name: 'Django' })).toHaveAttribute('aria-pressed', 'true')
    expect(marked(container)).toEqual([])
  })

  it('marks exactly the roles and projects that list a skill, and announces them', () => {
    const { container } = render(<Home />)
    fireEvent.click(screen.getByRole('button', { name: 'React' }))
    const expected = [...roles.filter((role) => role.skills.includes('React')), ...projects.filter((project) => project.techStack.includes('React'))]
    expect(marked(container)).toEqual(expected.map((item) => item.id))
    expect(container.querySelector('.usage-status')).toHaveTextContent(`React. Used in ${expected.length} places on this page.`)
    expect(container.querySelectorAll('[data-skill].match').length).toBe(expected.length)
  })

  it('announces through a status region that is always there', () => {
    const { container } = render(<Home />)
    expect(container.querySelector('.usage-status')).toHaveAttribute('role', 'status')
  })

  it('moves aria-pressed to the selected skill', () => {
    render(<Home />)
    fireEvent.click(screen.getByRole('button', { name: 'Redux' }))
    expect(screen.getByRole('button', { name: 'Redux' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Django' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('says when no role or project names a skill', () => {
    const { container } = render(<Home />)
    fireEvent.click(screen.getByRole('button', { name: 'MongoDB' }))
    expect(container.querySelector('.usage-status')).toHaveTextContent('No single role or project on this page names it.')
    expect(marked(container)).toEqual([])
  })

  it('links each use to its role or project', () => {
    render(<Home />)
    fireEvent.click(screen.getByRole('button', { name: 'Redux' }))
    expect(screen.getByRole('link', { name: /Full-Stack Engineering Leader/ })).toHaveAttribute('href', '#lead')
  })
})

describe('skill and project data', () => {
  it('gives every project a diagram', () => {
    projects.forEach((project) => expect(project.flow.length).toBeGreaterThan(1))
  })

  it('only lists skills the explorer knows', () => {
    const used = [...roles, ...earlierRoles].flatMap((role) => role.skills).concat(projects.flatMap((project) => project.techStack))
    used.forEach((skill) => expect(known).toContain(skill))
  })
})
