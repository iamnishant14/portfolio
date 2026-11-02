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
