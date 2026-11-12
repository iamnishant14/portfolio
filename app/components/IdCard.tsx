"use client"

import { useState } from 'react'
import { config } from '@/data/config'
import { company, education } from '@/data/experience'

const facts = [
  { term: 'Role', detail: config.role },
  { term: 'Employer', detail: `${company.name}, since 2018` },
  { term: 'Stack', detail: 'React, Django, Python, OpenAI API' },
  { term: 'Focus', detail: 'Network observability and capacity tooling' },
  { term: 'Based in', detail: `${config.location} · IST, UTC+5:30` },
  { term: 'Studied', detail: `MCA, ${education[0].school}` },
]

// A staff pass that flips. Its facts all appear elsewhere on the page, so the button only needs a label.
export default function IdCard() {
  const [flipped, setFlipped] = useState(false)
  const initials = `${config.name[0]}${config.lastName[0]}`

  return (
    <div className="idcard-scene no-print settle [--settle-delay:200ms]">
      <button
        type="button"
        className="idcard"
        data-flipped={flipped}
        aria-pressed={flipped}
        aria-label="Flip the ID card"
        onClick={() => setFlipped((value) => !value)}
      >
        <span className="idcard-face">
          <span className="idcard-slot" />
          <span className="idcard-portrait">
            {config.portrait ? (
              // A plain img: the site is a static export with no image optimizer
              // eslint-disable-next-line @next/next/no-img-element
              <img src={config.portrait} alt="" />
            ) : (
              <span className="idcard-initials">{initials}</span>
            )}
          </span>
          <span className="idcard-name">
            {config.name}
            <br />
            {config.lastName}
          </span>
          <span className="idcard-row">
            <span>{config.role}</span>
            <span>Since 2018</span>
          </span>
          <span className="idcard-barcode" />
        </span>
        <span className="idcard-face idcard-back">
          <span className="idcard-slot" />
          <span className="idcard-facts">
            {facts.map((fact) => (
              <span key={fact.term} className="idcard-fact">
                <span>{fact.term}</span>
                <span>{fact.detail}</span>
              </span>
            ))}
          </span>
          <span className="idcard-barcode" />
        </span>
      </button>
      <p className="idcard-hint" aria-hidden="true">
        Click the card to flip it
      </p>
    </div>
  )
}
