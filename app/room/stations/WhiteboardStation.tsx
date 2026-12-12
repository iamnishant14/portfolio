'use client'

import { buildSkillGraph, neighbourText, neighbours } from '@/lib/room/content'
import { useMemo, useState } from 'react'

const graph = buildSkillGraph()

export function WhiteboardPanel() {
  const [selected, setSelected] = useState(graph.nodes[0] ?? '')
  const neighbourLine = useMemo(() => neighbourText(selected, graph), [selected])
  const linked = useMemo(() => neighbours(selected, graph), [selected])

  return (
    <div className="station-card" data-station="whiteboard">
      <h3>Skills · Whiteboard</h3>
      <div className="wb-pills">
        {graph.nodes.slice(0, 16).map((skill) => (
          <button
            key={skill}
            type="button"
            className={`wb-pill${skill === selected ? 'is-selected' : ''}`}
            onClick={() => setSelected(skill)}
          >
            {skill}
          </button>
        ))}
      </div>
      <p className="wb-neighbour" aria-live="polite">
        {neighbourLine}
      </p>
      {linked.length > 0 ? (
        <p className="wb-neighbour text-ink-muted">Drawn edges: {linked.join(' · ')}</p>
      ) : null}
    </div>
  )
}

export function WhiteboardStationPanel() {
  return (
    <div id="station-whiteboard">
      <WhiteboardPanel />
    </div>
  )
}
