import { render, screen, within } from '@testing-library/react'
import Home from '@/page'
import Header from '@/components/Header'
import { ThemeProvider } from '@/hooks/useTheme'
import { config } from '@/data/config'
import { awards, earlierRoles, education, roles } from '@/data/experience'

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
