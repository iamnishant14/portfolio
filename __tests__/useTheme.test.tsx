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

  it('keeps a saved theme on load', () => {
    localStorage.setItem('theme', 'dark')
    renderToggle()
    expect(screen.getByRole('button')).toHaveTextContent('dark')
    expect(localStorage.getItem('theme')).toBe('dark')
    expect(document.documentElement).toHaveClass('dark')
  })

  it('saves and applies the theme when toggled', () => {
    renderToggle()
    fireEvent.click(screen.getByRole('button', { name: 'light' }))
    expect(screen.getByRole('button')).toHaveTextContent('dark')
    expect(localStorage.getItem('theme')).toBe('dark')
    expect(document.documentElement).toHaveClass('dark')
  })
})
