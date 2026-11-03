"use client"

import { useEffect, useState, useSyncExternalStore } from 'react'
import dynamic from 'next/dynamic'
import { FaSearch } from 'react-icons/fa'

// Loads on first open, so visitors who never search don't pay for it
const CommandPalette = dynamic(() => import('./CommandPalette'), { ssr: false })

const noSubscribe = () => () => {}
const shortcutLabel = () => (/Mac|iPhone|iPad/.test(navigator.platform) ? '⌘K' : 'Ctrl K')

export default function CommandPaletteButton() {
  const [open, setOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const shortcut = useSyncExternalStore(noSubscribe, shortcutLabel, () => '⌘K')

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey) || event.shiftKey || event.altKey) return
      event.preventDefault()
      setLoaded(true)
      setOpen((current) => !current)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <>
      <button
        type="button"
        aria-label="Search"
        aria-haspopup="dialog"
        aria-keyshortcuts="Meta+K Control+K"
        className="palette-button no-print"
        onClick={() => {
          setLoaded(true)
          setOpen(true)
        }}
      >
        <FaSearch aria-hidden />
        <span className="hidden lg:inline">Search</span>
        <kbd className="hidden font-mono text-xs lg:inline">{shortcut}</kbd>
      </button>
      {loaded && <CommandPalette open={open} onClose={() => setOpen(false)} />}
    </>
  )
}
