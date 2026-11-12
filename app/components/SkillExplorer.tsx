"use client"

import { useEffect, useState } from 'react'
import { skillKinds, skillSymbols } from '@/data/skills'
import type { SkillGroup, SkillUse } from '@/types'
import Reveal from './Reveal'

const FIRST_SKILL = 'Django'

const countText = (uses: SkillUse[]) => {
  if (uses.length === 0) return 'Listed as a skill on my résumé. No single role or project on this page names it.'
  return `Used in ${uses.length} ${uses.length === 1 ? 'place' : 'places'} on this page.`
}

const LEGEND = [
  { kind: 'build', label: 'Languages and frameworks' },
  { kind: 'data', label: 'AI and data' },
  { kind: 'ops', label: 'Delivery and operations' },
]

export default function SkillExplorer({ groups, usage, onSkillSelect }: { groups: SkillGroup[]; usage: Record<string, SkillUse[]>; onSkillSelect?: (skill: string) => void }) {
  const [selected, setSelected] = useState(FIRST_SKILL)
  // The opening example fills the panel only, so rows aren't marked before anyone picks a skill
  const [picked, setPicked] = useState(false)
  const uses = usage[selected] ?? []
  const tiles = groups.flatMap((group) => group.skills.map((skill) => ({ skill, group: group.title })))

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

  const handleSkillClick = (skill: string) => {
    setSelected(skill)
    setPicked(true)
    onSkillSelect?.(skill)
  }

  return (
    <div className="explorer">
      <Reveal className="skill-row">
        <div className="ptable">
          {tiles.map(({ skill, group }, index) => {
            const count = usage[skill]?.length ?? 0
            return (
              <button
                key={skill}
                type="button"
                aria-pressed={skill === selected}
                aria-label={skill}
                title={`${skill} · ${group}`}
                className={`el el-${skillKinds[group] ?? 'build'} ${count ? '' : 'el-unlinked'}`}
                onClick={() => handleSkillClick(skill)}
              >
                <span className="el-top">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <span>{count ? `×${count}` : '–'}</span>
                </span>
                <span className="el-symbol">{skillSymbols[skill] ?? skill.slice(0, 2)}</span>
                <span className="el-name">{skill}</span>
              </button>
            )
          })}
        </div>
        <ul className="ptable-legend no-print">
          {LEGEND.map((item) => (
            <li key={item.kind}>
              <i className={`el-${item.kind}`} aria-hidden="true" />
              {item.label}
            </li>
          ))}
          <li>×N is how many roles and projects here use it</li>
        </ul>
      </Reveal>

      <Reveal as="div" className="panel usage no-print">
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
