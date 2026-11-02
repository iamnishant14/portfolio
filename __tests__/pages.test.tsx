import { render, screen } from '@testing-library/react'
import Home from '@/page'
import About from '@/about/page'
import Projects from '@/projects/page'
import Blog from '@/blog/page'
import Contact from '@/contact/page'

describe('pages', () => {
  it.each([
    ['Home', Home, /Nishant Sharma/],
    ['About', About, 'About Me'],
    ['Projects', Projects, 'Projects'],
    ['Blog', Blog, 'Blog'],
    ['Contact', Contact, 'Contact Me'],
  ])('renders the %s heading', (_name, Page, heading) => {
    render(<Page />)
    expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument()
  })
})
