"use client"

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { config } from '@/data/config'
import { earlierRoles, roles } from '@/data/experience'
import { projects } from '@/data/projects'
import { skillGroups } from '@/data/skills'
import { useCopyEmail } from '@/hooks/useCopyEmail'
import { useTheme } from '@/hooks/useTheme'

interface Command {
  label: string
  type: string
  run: () => void
  // Copying confirms inside the palette, so it stays open
  staysOpen?: boolean
}

const jumpTo = (target: HTMLElement) => {
  // Setting the same hash again does nothing, so scroll by hand
  if (window.location.hash === `#${target.id}`) target.scrollIntoView()
  else window.location.hash = target.id
}

const openInNewTab = (href: string) => window.open(href, '_blank', 'noopener,noreferrer')

export default function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { theme, toggleTheme } = useTheme()
  const { status, copy, reset } = useCopyEmail()
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  const goTo = (id: string) => {
    const target = document.getElementById(id)
    // shortcut: from the 404 page a picked skill isn't kept, only its section opens; pass it in the URL if that matters
    if (target) jumpTo(target)
    else router.push(`/#${id}`)
  }

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      // Native modal: traps focus, closes on Escape, and returns focus to the opener
      dialog.showModal()
      inputRef.current?.focus()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex])

  const commands: Command[] = [
    ...config.navLinks.map((link) => ({
      label: link.title,
      type: 'Section',
      run: () => goTo(link.href.split('#')[1]),
    })),
    { label: 'Copy email', type: 'Action', run: copy, staysOpen: true },
    {
      label: 'Download résumé',
      type: 'Action',
      run: () => {
        const link = document.createElement('a')
        link.href = '/resume.pdf'
        link.download = 'Nishant_Sharma_Resume.pdf'
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
      },
    },
    {
      label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`,
      type: 'Action',
      run: () => toggleTheme({ x: window.innerWidth / 2, y: window.innerHeight / 2 }),
    },
    ...config.social.map((link) => ({ label: link.label, type: 'Link', run: () => openInNewTab(link.href) })),
    ...roles.map((role) => ({ label: role.title, type: 'Role', run: () => goTo(role.id) })),
    ...earlierRoles.map((role) => ({ label: `${role.title} · ${role.company}`, type: 'Role', run: () => goTo('experience') })),
    ...projects.map((project) => ({ label: project.title, type: 'Project', run: () => goTo(project.id) })),
    ...skillGroups.flatMap((group) =>
      group.skills.map((skill) => ({
        label: skill,
        type: 'Skill',
        run: () => {
          window.dispatchEvent(new CustomEvent('select-skill', { detail: skill }))
          goTo('skills')
        },
      }))
    ),
  ]

  const needle = query.trim().toLowerCase()
  const results = commands.filter((command) => `${command.label} ${command.type}`.toLowerCase().includes(needle))
  const active = Math.min(activeIndex, Math.max(results.length - 1, 0))

  const clearSearch = () => {
    setQuery('')
    setActiveIndex(0)
    reset()
  }

  const run = (command: Command | undefined) => {
    if (!command) return
    // Closes first, so focus is back on the page before the command moves it or opens print
    if (!command.staysOpen) {
      dialogRef.current?.close()
      // The close event comes a moment later, too late if Ctrl+K is pressed again straight away
      clearSearch()
      onClose()
    }
    command.run()
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (results.length === 0) return
      const step = event.key === 'ArrowDown' ? 1 : -1
      setActiveIndex((active + step + results.length) % results.length)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      run(results[active])
    }
  }

  const announcement =
    status === 'copied'
      ? 'Email address copied.'
      : status === 'failed'
        ? `Couldn’t copy. The address is ${config.email}`
        : `${results.length} ${results.length === 1 ? 'result' : 'results'}`

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search this site"
      className="palette no-print"
      onClose={() => {
        // Already reopened by the time this late event arrived, so leave the new search alone
        if (dialogRef.current?.open) return
        clearSearch()
        onClose()
      }}
      // A click on the dialog itself, not its contents, is a click on the backdrop
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close()
      }}
    >
      <div className="palette-body">
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-label="Search roles, projects, skills, and actions"
          aria-expanded="true"
          aria-controls="palette-results"
          aria-autocomplete="list"
          aria-activedescendant={results.length > 0 ? `palette-option-${active}` : undefined}
          autoComplete="off"
          spellCheck={false}
          placeholder="Search roles, projects, skills, and actions"
          className="palette-input"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setActiveIndex(0)
            reset()
          }}
          onKeyDown={onKeyDown}
        />
        <ul ref={listRef} id="palette-results" role="listbox" aria-label="Results" className="palette-list">
          {results.map((command, index) => (
            <li
              key={`${command.type}-${command.label}`}
              id={`palette-option-${index}`}
              role="option"
              aria-selected={index === active}
              className="palette-option"
              onMouseMove={() => setActiveIndex(index)}
              onClick={() => run(command)}
            >
              <span>{command.label}</span>
              <small>{command.type}</small>
            </li>
          ))}
        </ul>
        {results.length === 0 && <p className="palette-empty">Nothing on this page matches that.</p>}
        {/* Always mounted, so counts and the copy confirmation are announced */}
        <p role="status" className="palette-status">{announcement}</p>
      </div>
    </dialog>
  )
}
