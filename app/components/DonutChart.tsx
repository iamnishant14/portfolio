"use client"

import { useEffect, useRef, useState } from 'react'

export interface DonutSegment {
  label: string
  value: number
  color: string
}

export default function DonutChart({ segments }: { segments: DonutSegment[] }) {
  const [animated, setAnimated] = useState(false)
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true) },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const total = segments.reduce((sum, s) => sum + s.value, 0)
  const radius = 45
  const circumference = 2 * Math.PI * radius
  let cumulative = 0

  return (
    <svg
      ref={ref}
      viewBox="0 0 120 120"
      className="donut-chart"
      aria-label="Skill distribution"
      role="img"
      style={{ width: '120px', height: '120px' }}
    >
      {segments.map((seg, i) => {
        const segLength = (seg.value / total) * circumference
        const offset = cumulative
        cumulative += segLength
        return (
          <circle
            key={seg.label}
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke={`rgb(${seg.color})`}
            strokeWidth="8"
            strokeDasharray={animated ? `${segLength} ${circumference - segLength}` : `0 ${circumference}`}
            strokeDashoffset={-offset}
            transform="rotate(-90 60 60)"
            style={{ transition: `stroke-dasharray 1s ease ${i * 0.15}s` }}
          />
        )
      })}
      <text x="60" y="56" textAnchor="middle" className="text-ink font-display text-lg">
        {total}%
      </text>
      <text x="60" y="72" textAnchor="middle" className="text-muted text-xs">
        Coverage
      </text>
    </svg>
  )
}
