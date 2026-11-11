import { render, screen, within } from '@testing-library/react'
import Home from '@/page'
import Header from '@/components/Header'
import { ThemeProvider } from '@/hooks/useTheme'
import { config } from '@/data/config'
import { awards, company, earlierRoles, education, impact, roles } from '@/data/experience'

describe('home page', () => {
  it('has one main heading with the name', () => {
    render(<Home />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(config.name)
  })

  it('has a section for every nav link', () => {
    const { container } = render(<Home />)
    config.navLinks.forEach((link) => {
      expect(container.querySelector(`#${link.href.split('#')[1]}`)).toBeInTheDocument()
    })
  })

  it('lists every role', () => {
    render(<Home />)
    roles.forEach((role) => {
      expect(screen.getByRole('heading', { name: role.title })).toBeInTheDocument()
    })
  })

  it('lists earlier work, every degree, and awards', () => {
    const { container } = render(<Home />)
    earlierRoles.forEach((role) => expect(container).toHaveTextContent(role.company))
    education.forEach((item) => expect(container).toHaveTextContent(item.degree))
    awards.forEach((award) => expect(container).toHaveTextContent(award))
  })

  it('names the employer in the hero and offers both actions', () => {
    const { container } = render(<Home />)
    const hero = container.querySelector('section')!
    expect(hero).toHaveTextContent(company.name)
    expect(within(hero).getByRole('link', { name: /résumé/i })).toBeInTheDocument()
    expect(within(hero).getByRole('link', { name: 'Email me' })).toHaveAttribute('href', `mailto:${config.email}`)
  })

  it('lists every result', () => {
    const { container } = render(<Home />)
    const rows = container.querySelectorAll('#results li')
    expect(rows).toHaveLength(impact.length)
    impact.forEach((item, index) => expect(rows[index]).toHaveTextContent(item.label))
  })

  it('keeps every final figure in the page', () => {
    const { container } = render(<Home />)
    impact.forEach((item) => expect(container.querySelector('#results')).toHaveTextContent(item.change))
  })

  it('only counts up to percentages, because the counter adds a % sign', () => {
    impact.filter((item) => item.count !== undefined).forEach((item) => expect(item.change).toMatch(/%$/))
  })

  it('never shows the drawn bar values as text', () => {
    const { container } = render(<Home />)
    const results = container.querySelector('#results')!.cloneNode(true) as HTMLElement
    results.querySelectorAll('[aria-hidden="true"]').forEach((element) => element.remove())
    expect(results.textContent).not.toMatch(/Before|After|Level|3\.3|87/)
    expect(container.querySelector('.meter')).toHaveAttribute('aria-hidden', 'true')
  })

  it('gives every role a summary, highlights, and skills', () => {
    roles.forEach((role) => {
      expect(role.summary).toBeTruthy()
      expect(role.highlights.length).toBeGreaterThan(0)
      expect(role.skills.length).toBeGreaterThan(0)
    })
  })

  it('keeps every part of the job history in the page', () => {
    const { container } = render(<Home />)
    ;['Technology Intern', 'Software Engineer (', 'Software Engineer II (', 'Mumbai'].forEach((text) =>
      expect(container).toHaveTextContent(text)
    )
  })

  it('has no contact form', () => {
    const { container } = render(<Home />)
    expect(container.querySelector('form')).not.toBeInTheDocument()
  })

  it('does not publish a phone number', () => {
    const { container } = render(<Home />)
    expect(container.textContent).not.toMatch(/\d{10}/)
  })
})

describe('Header', () => {
  it('links to every section', () => {
    render(
      <ThemeProvider>
        <Header />
      </ThemeProvider>
    )
    const nav = screen.getByRole('navigation', { name: 'Main' })
    config.navLinks.forEach((link) => {
      expect(within(nav).getByRole('link', { name: link.title })).toHaveAttribute('href', link.href)
    })
  })
})
