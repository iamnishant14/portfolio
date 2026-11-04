"use client"

import { useEffect, useState } from 'react'
import type { SkillGroup, SkillUse } from '@/types'
import Reveal from './Reveal'

const FIRST_SKILL = 'Django'

const countText = (uses: SkillUse[]) => {
  if (uses.length === 0) return 'Listed as a skill on my résumé. No single role or project on this page names it.'
  return `Used in ${uses.length} ${uses.length === 1 ? 'place' : 'places'} on this page.`
}

export default function SkillExplorer({ groups, usage }: { groups: SkillGroup[]; usage: Record<string, SkillUse[]> }) {
  const [selected, setSelected] = useState(FIRST_SKILL)
  // The opening example fills the panel only, so cards aren't outlined before anyone picks a skill
  const [picked, setPicked] = useState(false)
  const uses = usage[selected] ?? []

  // The command palette picks a skill through this event
  useEffect(() => {
    const onSelect = (event: Event) => {
      setSelected((event as CustomEvent<string>).detail)
      setPicked(true)
    }
    window.addEventListener('select-skill', onSelect)
    return () => window.removeEventListener('select-skill', onSelect)
  }, [])

  useEffect(() => {
    if (!picked) return
    document.querySelectorAll<HTMLElement>('[data-skills]').forEach((element) => {
      element.classList.toggle('match', (element.dataset.skills ?? '').split('|').includes(selected))
    })
    document.querySelectorAll<HTMLElement>('[data-skill]').forEach((element) => {
      element.classList.toggle('match', element.dataset.skill === selected)
    })
  }, [picked, selected])

  return (
    <div className="explorer">
      <Reveal className="panel groups">
        {groups.map((group) => (
          <div key={group.title} className="group skill-row">
            <h3 className="label-mono group-title">{group.title}</h3>
            <div className="chips">
              {group.skills.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  aria-pressed={skill === selected}
                  className={`chip ${usage[skill]?.length ? '' : 'chip-unlinked'}`}
                  onClick={() => {
                    setSelected(skill)
                    setPicked(true)
                  }}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>
        ))}
      </Reveal>

      <Reveal as="div" className="panel usage no-print">
        <p className="label-mono">Where it’s used</p>
        <p className="usage-skill">{selected}</p>
        {/* Always mounted, so a change is announced once, without reading every link */}
        <p role="status" className="usage-status">{`${selected}. ${countText(uses)}`}</p>
        {uses.length > 0 && (
          <ul className="usage-list">
            {uses.map((use) => (
              <li key={use.name}>
                <a href={use.href}>
                  <span>{use.name}</span>
                  <small>{use.type}</small>
                </a>
              </li>
            ))}
          </ul>
        )}
      </Reveal>
    </div>
  )
}
