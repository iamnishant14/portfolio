"use client"

import { useEffect, useRef, useState } from 'react'

interface SparklineProps {
  data: number[]
  color?: string
  height?: number
  width?: number
  animated?: boolean
}

export default function Sparkline({
  data,
  color = 'rgb(var(--accent))',
  height = 40,
  width = 120,
  animated = true,
}: SparklineProps) {
  const [visible, setVisible] = useState(false)
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!animated) return
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [animated])

  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1

  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * width
    const y = height - ((val - min) / range) * height
    return `${x},${y}`
  }).join(' ')

  const pathD = `M ${points}`
  const areaD = `${pathD} L ${width},${height} L 0,${height} Z`
  const gradId = `spark-grad-${color.replace(/[\s()/]/g, '')}`
  const endY = height - ((data[data.length - 1] - min) / range) * height

  return (
    <svg
      ref={ref}
      viewBox={`0 ${0} ${width} ${height}`}
      className="sparkline"
      aria-hidden
      style={{ height: `${height}px`, width: `${width}px` }}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <path
        d={areaD}
        fill={`url(#${gradId})`}
        style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.8s ease' }}
      />
      <path
        d={pathD}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeDasharray={animated ? 'none' : '1000'}
        strokeDashoffset={animated && visible ? '0' : '1000'}
        style={{ transition: animated ? 'stroke-dashoffset 1.2s ease' : 'none' }}
      />
      <circle
        cx={width}
        cy={endY}
        r="3"
        fill={color}
        style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.3s ease 1s' }}
      />
    </svg>
  )
}
