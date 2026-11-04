"use client"

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FaBars, FaMoon, FaSun, FaTimes } from 'react-icons/fa'
import { useTheme } from '@/hooks/useTheme'
import { config } from '@/data/config'
import CommandPaletteButton from './CommandPaletteButton'
import SaveResumeButton from './SaveResumeButton'

const isContact = (href: string) => href === '/#contact'

export default function Header() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')
  const headerRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const linksRef = useRef<HTMLUListElement>(null)
  const pillRef = useRef<HTMLSpanElement>(null)
  const pathname = usePathname()

  // The header outlives page changes, so it looks for the sections again on each page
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
  }, [pathname])

  // One pill slides between links, measured because link widths differ
  useEffect(() => {
    const movePill = () => {
      const pill = pillRef.current
      if (!pill) return
      const link = linksRef.current?.querySelector<HTMLElement>('[aria-current="true"]')
      pill.style.opacity = link ? '1' : '0'
      if (!link) return
      pill.style.width = `${link.offsetWidth}px`
      pill.style.transform = `translateX(${link.offsetLeft}px)`
    }
    movePill()
    document.fonts?.ready.then(movePill)
    window.addEventListener('resize', movePill)
    return () => window.removeEventListener('resize', movePill)
  }, [active])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setMenuOpen(false)
      menuButtonRef.current?.focus()
    }
    const closeOnOutsideTap = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOnOutsideTap)
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOnOutsideTap)
    }
  }, [menuOpen])

  const isActive = (href: string) => href.split('#')[1] === active

  return (
    <header ref={headerRef} className="no-print sticky top-0 z-40 border-b border-line bg-canvas md:bg-canvas/70 md:backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-page items-center justify-between px-5 md:px-8">
        <Link href="/" className="flex h-11 items-center gap-2.5 font-display text-xl font-bold tracking-tight max-[359px]:text-lg">
          <span>{config.name}</span>
          <span className="hidden sm:inline-flex items-center rounded px-2 py-0.5 text-xs font-semibold text-muted bg-raised border border-line">
            Lead Software Engineer
          </span>
        </Link>

        <div className="relative flex items-center">
          {/* One list, so Contact stays visible on phones without a duplicate link */}
          <span ref={pillRef} className="nav-pill" aria-hidden="true" />
          <ul ref={linksRef} className="relative flex items-center gap-1">
            {config.navLinks.map((link) => (
              <li key={link.title} className={isContact(link.href) ? undefined : 'hidden md:block'}>
                <a
                  href={link.href}
                  aria-current={isActive(link.href) ? 'true' : undefined}
                  className="nav-link"
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
          <SaveResumeButton compact />
          <CommandPaletteButton />
          <button
            onClick={(event) => {
              const box = event.currentTarget.getBoundingClientRect()
              toggleTheme({ x: box.left + box.width / 2, y: box.top + box.height / 2 })
            }}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="icon-btn"
          >
            {theme === 'dark' ? <FaSun aria-hidden /> : <FaMoon aria-hidden />}
          </button>
          <button
            ref={menuButtonRef}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="icon-btn md:hidden"
          >
            {menuOpen ? <FaTimes aria-hidden /> : <FaBars aria-hidden />}
          </button>
        </div>
      </nav>

      <ul id="mobile-menu" data-open={menuOpen} className="mobile-menu md:hidden">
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

      {/* One tick per section, in page order. Absolute, so it adds no height */}
      <div data-ticks aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-px flex h-0.5">
        {config.navLinks.map((link) => (
          <span
            key={link.title}
            className={`h-full flex-1 origin-left bg-accent transition-transform duration-200 ${
              isActive(link.href) ? 'scale-x-100' : 'scale-x-0'
            }`}
          />
        ))}
      </div>
    </header>
  )
}
