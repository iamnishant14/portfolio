'use client'

import { useState } from 'react'
import { neighbours, neighbourText, type SkillGraph as Graph } from '@/lib/skill-graph'

/** Frames-mode skills graph: click a skill to light it and its neighbours. */
export function SkillGraph({
  graph,
  pos,
}: {
  graph: Graph
  pos: Record<string, [number, number]>
}) {
  const [picked, setPicked] = useState<string | null>(null)
  const at = (n: string): [number, number] => pos[n] ?? [0, 0]
  const lit = picked ? new Set([picked, ...neighbours(picked, graph)]) : null
  return (
    <>
      <p data-skill-neighbours aria-live="polite" className="mb-2 font-medium">
        {picked ? neighbourText(picked) : ''}
      </p>
      <div
        data-focus
        tabIndex={-1}
        role="group"
        aria-label="Skills graph"
        className="skill-graph outline-none"
      >
        <svg viewBox="0 0 380 324" aria-hidden="true" focusable="false">
          {graph.edges
            .filter((e) => e.weight > 0)
            .map((e) => (
              <line
                key={`${e.a}|${e.b}`}
                x1={at(e.a)[0] * 380}
                y1={at(e.a)[1] * 324}
                x2={at(e.b)[0] * 380}
                y2={at(e.b)[1] * 324}
                data-hot={
                  (!!lit && (e.a === picked || e.b === picked) && lit.has(e.a) && lit.has(e.b)) ||
                  undefined
                }
              />
            ))}
        </svg>
        {graph.nodes.map((n) => (
          <button
            key={n}
            type="button"
            data-skill={n}
            aria-pressed={picked === n}
            data-lit={lit ? (lit.has(n) ? 'on' : 'off') : undefined}
            data-flip={at(n)[0] > 0.75 || undefined}
            style={{ left: `${at(n)[0] * 100}%`, top: `${at(n)[1] * 100}%` }}
            onClick={() => setPicked((p) => (p === n ? null : n))}
          >
            <span className="dot" aria-hidden="true" />
            {n}
          </button>
        ))}
      </div>
    </>
  )
}
