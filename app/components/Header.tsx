"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { FaBars, FaMoon, FaSun, FaTimes } from 'react-icons/fa'
import { useTheme } from '@/hooks/useTheme'
import { config } from '@/data/config'

export default function Header() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = config.navLinks
      .map((link) => document.getElementById(link.href.split('#')[1]))
      .filter((el): el is HTMLElement => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
          else setActive((current) => (current === entry.target.id ? '' : current))
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const isActive = (href: string) => href.split('#')[1] === active

  return (
    <header className="no-print sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-page items-center justify-between px-5 md:px-8">
        <Link href="/" className="font-display text-lg font-semibold tracking-tight">
          {config.name}
        </Link>

        <div className="flex items-center gap-1">
          <ul className="mr-2 hidden items-center gap-1 md:flex">
            {config.navLinks.map((link) => (
              <li key={link.title}>
                <a
                  href={link.href}
                  aria-current={isActive(link.href) ? 'true' : undefined}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-accent ${
                    isActive(link.href) ? 'text-accent' : 'text-muted'
                  }`}
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="flex h-10 w-10 items-center justify-center rounded-md text-muted transition-colors hover:bg-raised hover:text-ink"
          >
            {theme === 'dark' ? <FaSun aria-hidden /> : <FaMoon aria-hidden />}
          </button>
          <button
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="flex h-10 w-10 items-center justify-center rounded-md text-muted transition-colors hover:bg-raised hover:text-ink md:hidden"
          >
            {menuOpen ? <FaTimes aria-hidden /> : <FaBars aria-hidden />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <ul id="mobile-menu" className="border-t border-line px-5 py-2 md:hidden">
          {config.navLinks.map((link) => (
            <li key={link.title}>
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block py-3 font-medium text-ink hover:text-accent"
              >
                {link.title}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
