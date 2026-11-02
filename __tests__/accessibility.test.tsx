import { render } from '@testing-library/react'
import { axe, toHaveNoViolations } from 'jest-axe'
import Home from '@/page'
import NotFound from '@/not-found'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { ThemeProvider } from '@/hooks/useTheme'

expect.extend(toHaveNoViolations)

// jsdom has no layout, so axe can't check color contrast here. Lighthouse covers that on a preview.
describe('accessibility', () => {
  it('reports a known violation', async () => {
    expect(await axe('<img src="/photo.png">')).not.toHaveNoViolations()
  })

  it('has no violations on the home page', async () => {
    const { container } = render(
      <ThemeProvider>
        <Header />
        <main id="main">
          <Home />
        </main>
        <Footer />
      </ThemeProvider>
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no violations on the 404 page', async () => {
    const { container } = render(<NotFound />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
