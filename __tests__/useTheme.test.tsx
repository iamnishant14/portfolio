import { StrictMode } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { ThemeProvider, useTheme } from '@/hooks/useTheme'

function Toggle() {
  const { theme, toggleTheme } = useTheme()
  return <button onClick={toggleTheme}>{theme}</button>
}

const renderToggle = () =>
  render(
    <StrictMode>
      <ThemeProvider>
        <Toggle />
      </ThemeProvider>
    </StrictMode>
  )

describe('useTheme', () => {
  beforeEach(() => localStorage.clear())

  it('defaults to dark', () => {
    renderToggle()
    expect(screen.getByRole('button')).toHaveTextContent('dark')
    expect(document.documentElement).toHaveClass('dark')
  })

  describe('when the system prefers light', () => {
    beforeEach(() => {
      window.matchMedia = jest.fn().mockReturnValue({
        matches: true,
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
      })
    })

    afterEach(() => {
      // @ts-expect-error jsdom has no matchMedia by default
      delete window.matchMedia
    })

    it('follows the system on a first visit', () => {
      renderToggle()
      expect(screen.getByRole('button')).toHaveTextContent('light')
      expect(document.documentElement).not.toHaveClass('dark')
    })

    it('lets a saved choice win', () => {
      localStorage.setItem('theme', 'dark')
      renderToggle()
      expect(screen.getByRole('button')).toHaveTextContent('dark')
    })
  })

  it('keeps a saved theme on load', () => {
    localStorage.setItem('theme', 'light')
    renderToggle()
    expect(screen.getByRole('button')).toHaveTextContent('light')
    expect(localStorage.getItem('theme')).toBe('light')
    expect(document.documentElement).not.toHaveClass('dark')
  })

  it('saves and applies the theme when toggled', () => {
    renderToggle()
    fireEvent.click(screen.getByRole('button', { name: 'dark' }))
    expect(screen.getByRole('button')).toHaveTextContent('light')
    expect(localStorage.getItem('theme')).toBe('light')
    expect(document.documentElement).not.toHaveClass('dark')
  })
})
