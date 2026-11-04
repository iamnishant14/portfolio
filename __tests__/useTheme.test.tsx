import { StrictMode } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { ThemeProvider, useTheme } from '@/hooks/useTheme'

function Toggle() {
  const { theme, toggleTheme } = useTheme()
  return <button onClick={() => toggleTheme()}>{theme}</button>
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

    it('stays dark on a first visit', () => {
      renderToggle()
      expect(screen.getByRole('button')).toHaveTextContent('dark')
      expect(document.documentElement).toHaveClass('dark')
    })

    it('lets a saved choice win', () => {
      localStorage.setItem('theme', 'light')
      renderToggle()
      expect(screen.getByRole('button')).toHaveTextContent('light')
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

  it('still works, and toggles both ways, when the browser blocks storage', () => {
    const blocked = () => {
      throw new DOMException('denied', 'SecurityError')
    }
    const read = jest.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked)
    const write = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked)
    renderToggle()
    const button = screen.getByRole('button')
    // The unsaved choice outlives a single render, so this starts from whatever the last test left
    const start = button.textContent
    fireEvent.click(button)
    expect(button).not.toHaveTextContent(start as string)
    fireEvent.click(button)
    expect(button).toHaveTextContent(start as string)
    read.mockRestore()
    write.mockRestore()
  })
})
