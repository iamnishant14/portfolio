'use client'

import { useSyncExternalStore } from 'react'
import { MoonIcon, SunIcon } from './icons'

type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'
const lightQuery = '(prefers-color-scheme: light)'

/** The theme on screen: data-theme when set, otherwise the system setting. */
function currentTheme(): Theme {
  const set = document.documentElement.dataset.theme
  if (set === 'light' || set === 'dark') return set
  return matchMedia(lightQuery).matches ? 'light' : 'dark'
}

function subscribe(onChange: () => void) {
  const media = matchMedia(lightQuery)
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] })
  media.addEventListener('change', onChange)
  return () => {
    observer.disconnect()
    media.removeEventListener('change', onChange)
  }
}

/**
 * Switches between the dark and light themes. The first visit follows the
 * system setting; a choice is saved and applied before first paint by the
 * inline script in layout.tsx. The 3D field watches data-theme and recolours.
 */
export function ThemeToggle() {
  // The server cannot know the theme, so it renders the dark-theme button and
  // the client corrects it after hydration.
  const theme = useSyncExternalStore(subscribe, currentTheme, () => 'dark' as Theme)
  const next: Theme = theme === 'dark' ? 'light' : 'dark'

  const toggle = () => {
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage blocked: the choice lasts for this page view only.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className="inline-flex size-10 items-center justify-center rounded-full border border-line text-ink-muted transition-colors duration-200 hover:border-violet hover:text-ink [&_svg]:size-[18px]"
    >
      {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}
