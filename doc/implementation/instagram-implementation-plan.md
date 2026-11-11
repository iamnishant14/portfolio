# Instagram Inspiration → Portfolio Redesign: Complete Implementation Plan

**Date:** 2026-11-11  
**Last Updated:** 2026-11-11  
**Status:** 📋 Plan Complete — Awaiting Implementation  
**Phase 1 Status:** ✅ Complete (Enhancements #5, #8)  
**Remaining:** 6 enhancements across Phases 2 & 3 (~20-25 hours)

---

## 📌 Checkpoint: Plan Delivered, No Code Changes Yet

**As of 2026-11-11:**
- All 9 Instagram links have been analyzed and mapped to 8 portfolio enhancements
- The full implementation plan (code snippets, CSS additions, data extensions, testing plan, performance budget) has been created
- **No code changes have been made** for the 6 remaining enhancements
- The existing codebase is unchanged from Phase 1 completion
- This plan document serves as the single source of truth for resuming work

### What Was Completed
1. ✅ Analyzed all 9 Instagram links
2. ✅ Mapped each link to specific portfolio enhancements (8 total)
3. ✅ Reviewed the existing codebase (Hero.tsx, Services.tsx, App.tsx, CSS, components)
4. ✅ Confirmed Phase 1 enhancements (#5 Services, #8 Scroll progress bar) are implemented
5. ✅ Created complete implementation plan with code for all 6 remaining enhancements

### What Remains (6 Enhancements — All Not Started)
| # | Enhancement | Phase | Est. Hours | Status |
|---|-------------|-------|------------|--------|
| 1 | Cinematic Scroll Hero (modify Hero.tsx) | P3 | 3-4 | 🔲 Not Started |
| 2 | Flip Career Card (CareerCard.tsx) | P2 | 2-3 | 🔲 Not Started |
| 3 | Achievements Carousel | P2 | 2-3 | 🔲 Not Started |
| 4 | Prompt Gallery + Modal | P3 | 5-7 | 🔲 Not Started |
| 6 | Data Viz (Sparkline + DonutChart) | P2 | 3-4 | 🔲 Not Started |
| 7 | Generative Art Canvas (OrganicCanvas) | P3 | 3-4 | 🔲 Not Started |

**Recommended implementation order:** #6 → #2 → #3 → #4 → #1 → #7 (lowest to highest risk)

---

## Part 1: Instagram Link Analysis & Mapping

### Link-by-Link Breakdown

| # | Instagram URL | Source | What It Showed | Maps To | Priority |
|---|--------------|--------|----------------|---------|----------|
| 1 | `De4OS-qAadO` | @builtbyruturaj | Cinematic Biryani website — rich visuals, bold typography, smooth scrolling, premium dark theme, "makes you crave" sensory design | **#1: Cinematic Hero** | P2-High |
| 2 | `DfcbeFpGbkJ` | @himanshubuilds | Scrolltide — AI website concept generator with 5 structured prompts, each with layouts/typography/animations; "blank page is most expensive" | **#4: Prompt Gallery** | P3-Med |
| 3 | `Dd8xo3rBP2d` | @developer.jot | Full service listing: Web Dev, Mobile App, UI/UX, E-Commerce, Admin Dashboards, Backend/API, Custom Solutions — modern, fast, responsive, scalable | **#5: Services** ✅ | Done |
| 4 | `Dfi-rt5Jt_R` | @codemure.official | Video reel showcasing app design — motion, transitions, visual storytelling | **#7: Generative Art** | P3-Med |
| 5 | `DfUWa0jAed7` | @uiuxsharon | MediCore Healthcare Dashboard — clean UI, data visualization, metrics, clean color palette, professional feel | **#6: Data Viz** | P2-High |
| 6 | `DeQ5h06RyNA` | @jerrythewebdev | "Crazy sites" workflow reel — motion, transitions, bold interactions | **#7: Generative Art** + **#1: Hero** | P3-Med |
| 7 | `DfXVoQpIRwk` | @ui.debbie | Portfolio hero section built with Claude AI Opus 5.5 — master prompt, AI-generated design | **#1: Cinematic Hero** | P2-High |
| 8 | `Dd_rIaZC1ay` | @sl_tech_journal | "Talking hero video, flipping ID card, periodic table of skills, achievements that scroll sideways. Clean black & white. Zero clutter." | **#2: Flip Card**, **#3: Achievements**, **#6: Data Viz** | P2-High |
| 9 | `De0thvXIRy4` | @ui.debbie | Tree-themed portfolio — nature-inspired, organic layout, built with Claude AI Opus 5.5 — "Comment 'tree' for master prompt" | **#7: Generative Art** (organic branching) | P3-Med |

### Key Design Patterns Identified

1. **Cinematic first impressions** — Staggered reveals, film-quality textures, smooth scroll physics
2. **Interactive identity** — Flip cards, hover states, cursor-responsive elements
3. **Data storytelling** — Sparklines, donut charts, progress rings, horizontal achievement rails
4. **AI-generated design exploration** — Prompt gallery showing multiple design directions
5. **Organic motion** — Generative art, branching patterns, particle systems responding to interaction

---

## Part 2: Remaining Enhancements — Detailed Implementation

### Phase 2: Core Enhancements (Day 2-3)

#### Enhancement #1: Cinematic Scroll-Triggered Hero Reveal

**Inspired by:** Links #1, #7 (Cinematic Biryani, AI-generated hero)  
**Current state:** Basic parallax with `translateY` + opacity fade  
**Goal:** Multi-layered cinematic entrance with staggered text reveals, noise overlay, cursor-following ambient glow

**Files to modify:** `app/components/Hero.tsx`, `app/globals.css`

**Implementation Details:**

```tsx
// Hero.tsx — Key changes:

// 1. Staggered headline reveal — split headlineFocus into words, animate each
const focusWords = config.headlineFocus.split(' ')
// Each word gets: opacity 0→1, translateY 20px→0, staggered by 60ms

// 2. Noise/grain overlay — SVG filter, subtle, film-quality
<div className="hero-noise" aria-hidden>
  <svg className="hero-noise__svg" aria-hidden>
    <filter id="noise">
      <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
  </svg>
</div>

// 3. Cursor-following ambient glow on hero text
const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
useEffect(() => {
  const handleMove = (e: MouseEvent) => {
    const rect = heroRef.current?.getBoundingClientRect()
    if (!rect) return
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }
  window.addEventListener('mousemove', handleMove, { passive: true })
  return () => window.removeEventListener('mousemove', handleMove)
}, [])

// 4. Enhanced gradient shift on scroll (beyond simple opacity)
// Track scroll 0→1 and interpolate gradient stops
const gradientStop1 = scrollY < 0.5 ? 'rgba(var(--accent), 0.15)' : 'rgba(var(--accent), 0.05)'
const gradientStop2 = scrollY < 0.5 ? 'rgba(var(--accent), 0.05)' : 'rgba(var(--accent), 0)'
```

**CSS additions (globals.css):**
```css
/* Staggered word reveal */
.hero-word {
  opacity: 0;
  transform: translateY(20px);
  animation: hero-word-reveal 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  animation-delay: var(--word-index, 0ms);
}
@keyframes hero-word-reveal {
  to { opacity: 1; transform: translateY(0); }
}

/* Noise overlay */
.hero-noise {
  position: absolute; inset: 0;
  opacity: 0.03;
  pointer-events: none;
  mix-blend-mode: overlay;
}
.hero-noise__svg { width: 100%; height: 100%; }

/* Cursor-following glow */
.hero-glow {
  position: absolute;
  width: 600px; height: 600px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(var(--accent), 0.08) 0%, transparent 70%);
  pointer-events: none;
  transform: translate(calc(var(--gx) - 300px), calc(var(--gy) - 300px));
  transition: transform 0.15s ease-out;
}
```

**Accessibility:** Respect `prefers-reduced-motion` — disable all animations, show static content.

**Performance:** Noise overlay is a static SVG filter (no JS). Staggered reveals use CSS `animation-delay` (GPU-composited). Cursor glow uses CSS custom properties updated via `requestAnimationFrame` throttle.

**JS Budget Impact:** ~3 KB (new state + handlers)

---

#### Enhancement #2: Interactive "Flip ID" Career Card

**Inspired by:** Link #8 (Flipping ID card on portfolio)  
**Goal:** Clickable 3D flip card in hero revealing identity + key stats

**Files to create:** `app/components/CareerCard.tsx`  
**Files to modify:** `app/components/Hero.tsx` (import + render), `app/globals.css` (3D transforms)

**Implementation Details:**

```tsx
// CareerCard.tsx

"use client"

import { useState, useRef } from 'react'
import { config } from '@/data/config'
import { company } from '@/data/experience'
import { FaBriefcase, FaCode, FaAward, FaCheckCircle } from 'react-icons/fa'

const KEY_STATS = [
  { label: 'MTTD Reduction', value: '−50%', icon: 'FaClock' },
  { label: 'Memory Optimized', value: '−65%', icon: 'FaMemory' },
  { label: 'Downtime Saved', value: '$500K/yr', icon: 'FaDollarSign' },
  { label: 'Team Size Led', value: '8+', icon: 'FaUsers' },
]

const TECH_STACK = ['React', 'Django', 'K8s', 'AWS', 'OpenAI', 'TypeScript', 'Python', 'GCP']

export default function CareerCard() {
  const [isFlipped, setIsFlipped] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={cardRef}
      className="career-card-wrapper"
      style={{ perspective: '800px' }}
      onClick={() => setIsFlipped(!isFlipped)}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setIsFlipped(!isFlipped) } }}
      tabIndex={0}
      role="button"
      aria-label={`Career card: ${isFlipped ? 'Front view' : 'Back view — click to flip'}`}
      aria-pressed={isFlipped}
    >
      <div className={`career-card-inner ${isFlipped ? 'flipped' : ''}`}>
        {/* FRONT */}
        <div className="career-card-face career-card-front">
          <div className="career-card-avatar">
            <span className="text-3xl">👨‍💻</span>
          </div>
          <h3 className="font-display text-xl">{config.name}</h3>
          <p className="text-muted">{company.name}</p>
          <p className="text-sm text-muted">{config.location} · 8+ years</p>
          <p className="career-card-hint">Click to flip ↻</p>
        </div>
        
        {/* BACK */}
        <div className="career-card-face career-card-back">
          <div className="career-card-availability">
            <FaCheckCircle className="text-green-400" /> Available for opportunities
          </div>
          <div className="career-card-stats">
            {KEY_STATS.map((stat) => (
              <div key={stat.label} className="stat-item">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
          <div className="career-card-tech">
            {TECH_STACK.map((tech) => (
              <span key={tech} className="tech-tag">{tech}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
```

**CSS additions (globals.css):**
```css
.career-card-wrapper {
  cursor: pointer;
  transition: transform 0.3s ease;
}
.career-card-wrapper:hover .career-card-inner {
  box-shadow: 0 0 0 1px rgba(var(--accent), 0.3), 0 20px 40px rgba(0,0,0,0.3);
}

.career-card-inner {
  position: relative;
  width: 100%;
  aspect-ratio: 3/4;
  max-width: 320px;
  transition: transform var(--card-flip-duration, 700ms) var(--card-flip-ease, cubic-bezier(0.34, 1.56, 0.64, 1));
  transform-style: preserve-3d;
}
.career-card-inner.flipped {
  transform: rotateY(180deg);
}

.career-card-face {
  position: absolute; inset: 0;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  border-radius: var(--radius-lg);
  padding: 1.5rem;
}

.career-card-back {
  transform: rotateY(180deg);
}

.career-card-hint {
  font-size: 0.75rem;
  opacity: 0.5;
  text-align: center;
  margin-top: 1rem;
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .career-card-inner { transition: none; }
  .career-card-inner.flipped { transform: rotateY(180deg); }
}
```

**Data file additions (app/data/experience.ts):**
```ts
export const careerStats = [
  { label: 'MTTD Reduction', value: '−50%', icon: 'FaClock' },
  { label: 'Memory Optimized', value: '−65%', icon: 'FaMemory' },
  { label: 'Downtime Saved', value: '$500K/yr', icon: 'FaDollarSign' },
  { label: 'Team Size Led', value: '8+', icon: 'FaUsers' },
]
export const techStackPreview = ['React', 'Django', 'K8s', 'AWS', 'OpenAI', 'TypeScript', 'Python', 'GCP']
```

**Accessibility:**
- `tabIndex={0}` for keyboard focus
- `role="button"`, `aria-label`, `aria-pressed` for flip state
- `onKeyDown` handler for Enter/Space
- `prefers-reduced-motion` disables flip animation, shows both faces stacked

**JS Budget Impact:** ~4 KB

---

#### Enhancement #6: Dashboard-Style Data Visualization

**Inspired by:** Links #5, #8 (MediCore Dashboard, periodic table of skills)  
**Goal:** Add SVG sparklines to ResultsLedger, donut charts to Skills section

**Files to modify:** `app/components/ResultsLedger.tsx`, `app/components/Skills.tsx`, `app/components/CountUp.tsx`

**Implementation Details:**

```tsx
// New component: Sparkline.tsx

"use client"

import { useEffect, useRef, useState } from 'react'

interface SparklineProps {
  data: number[]
  color?: string
  height?: number
  width?: number
}

export default function Sparkline({ data, color = 'rgb(var(--accent))', height = 40, width = 120 }: SparklineProps) {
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

  return (
    <svg ref={ref} viewBox={`0 0 ${width} ${height}`} className="sparkline" aria-hidden>
      <defs>
        <linearGradient id={`spark-grad-${color.replace(/\s/g, '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#spark-grad-${color.replace(/\s/g, '')})`} opacity={animated ? 1 : 0}
        style={{ transition: 'opacity 0.8s ease' }} />
      <path d={pathD} fill="none" stroke={color} strokeWidth="2"
        strokeDasharray={animated ? 'none' : '1000'} strokeDashoffset={animated ? '0' : '1000'}
        style={{ transition: animated ? 'stroke-dashoffset 1.2s ease' : 'none' }} />
      {/* End dot */}
      <circle cx={width} cy={height - ((data[data.length - 1] - min) / range) * height}
        r="3" fill={color} opacity={animated ? 1 : 0}
        style={{ transition: 'opacity 0.3s ease 1s' }} />
    </svg>
  )
}
```

```tsx
// DonutChart.tsx

"use client"

import { useEffect, useRef, useState } from 'react'

interface DonutSegment {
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
    <svg ref={ref} viewBox="0 0 120 120" className="donut-chart" aria-label="Skill distribution"
      role="img">
      {segments.map((seg, i) => {
        const segLength = (seg.value / total) * circumference
        const offset = cumulative
        cumulative += segLength
        return (
          <circle key={seg.label} cx="60" cy="60" r={radius} fill="none"
            stroke={`rgb(${seg.color})`} strokeWidth="8"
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
```

**Integration into ResultsLedger.tsx:**

```tsx
// Add to each result card — sparkline showing the "before → after" trend
<Sparkline 
  data={[item.before, (item.before + item.after) / 2, item.after]} 
  color={item.wide ? 'rgb(var(--accent))' : 'rgb(var(--muted))'}
  width={80}
  height={30}
/>
```

**Integration into Skills.tsx:**

```tsx
// Add before the Education/Languages/Recognition grid
<Reveal className="mt-8">
  <h3 className="label-mono mb-3">Skill Distribution</h3>
  <div className="flex flex-wrap items-center gap-8">
    <DonutChart segments={skillGroups.map(g => ({
      label: g.title,
      value: g.skills.length,
      color: categoryColor(g.title),
    }))} />
    <div className="flex-1 space-y-2">
      {skillGroups.map(g => (
        <div key={g.title} className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded" style={{ backgroundColor: `rgb(${categoryColor(g.title)})` }} />
          <span className="text-sm">{g.title}: {g.skills.length}</span>
        </div>
      ))}
    </div>
  </div>
</Reveal>
```

**Accessibility:**
- Sparklines: `aria-hidden` (decorative, data shown in text)
- Donut chart: `role="img"`, `aria-label` with description

**JS Budget Impact:** ~5 KB (2 new components)

---

### Phase 3: Differentiators (Day 4-5)

#### Enhancement #3: Horizontal "Achievements Carousel"

**Inspired by:** Link #8 (Sideways scrolling achievements)  
**Goal:** Horizontally scrollable achievement badges with snap-scrolling

**Files to create:** `app/components/AchievementsCarousel.tsx`  
**Files to modify:** `app/components/ResultsLedger.tsx` (import + render after results), `app/data/experience.ts` (add awards data with images/icons), `app/globals.css`

**Implementation Details:**

```tsx
// AchievementsCarousel.tsx

"use client"

import { useRef, useState } from 'react'
import { awards } from '@/data/experience'
import { FaTrophy, FaMicrophone, FaNewspaper, FaStar, FaCertificate } from 'react-icons/fa'
import Reveal from './Reveal'

const AWARD_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Trophy: FaTrophy,
  Speaking: FaMicrophone,
  Media: FaNewspaper,
  Award: FaStar,
  Certificate: FaCertificate,
}

interface Achievement {
  id: string
  title: string
  year: string
  description: string
  iconType: string
  link?: string
}

// Data — extend experience.ts with these
const achievements: Achievement[] = [
  { id: 'talk1', title: 'KubeCon Talk', year: '2024', description: 'Speaker on AI-driven observability at KubeCon NA', iconType: 'Speaking' },
  { id: 'award1', title: 'Innovation Award', year: '2023', description: 'JPMorgan internal innovation award for Blast Radius platform', iconType: 'Award' },
  { id: 'cert1', title: 'AWS Solutions Architect', year: '2022', description: 'Professional certification — architecture & services', iconType: 'Certificate' },
  { id: 'media1', title: 'Featured Article', year: '2023', description: 'Published "Reducing MTTD with AI" in internal tech journal', iconType: 'Media' },
  { id: 'talk2', title: 'Tech Lead Panel', year: '2024', description: 'Panelist on "Scaling Engineering Teams" at internal summit', iconType: 'Speaking' },
  { id: 'award2', title: 'Client Excellence', year: '2022', description: 'Customer satisfaction award — 15% improvement recognized', iconType: 'Trophy' },
]

export default function AchievementsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScroll = () => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 10)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10)
  }

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current
    if (!el) return
    const scrollAmount = 300
    el.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' })
  }

  return (
    <Reveal className="mt-10">
      <h3 className="label-mono mb-4">Highlights & Recognition</h3>
      <div className="relative">
        {/* Left scroll button */}
        {canScrollLeft && (
          <button aria-label="Scroll achievements left" onClick={() => scroll('left')}
            className="achievement-scroll-btn achievement-scroll-btn--left">
            <span aria-hidden>←</span>
          </button>
        )}
        
        <div ref={scrollRef} onScroll={checkScroll}
          className="achievement-scroll" style={{ scrollSnapType: 'x mandatory' }}>
          {achievements.map((item, index) => {
            const Icon = AWARD_ICONS[item.iconType]
            return (
              <div key={item.id} className={`achievement-card ${item.link ? 'achievement-card--linked' : ''}`}
                style={{ scrollSnapAlign: 'start' }}>
                <div className="achievement-icon">
                  <Icon aria-hidden />
                </div>
                <h4 className="font-display font-medium">{item.title}</h4>
                <p className="text-sm text-muted mt-1">{item.description}</p>
                <span className="achievement-year">{item.year}</span>
                {item.link && <span aria-hidden>→</span>}
              </div>
            )
          })}
        </div>
        
        {/* Right scroll button */}
        {canScrollRight && (
          <button aria-label="Scroll achievements right" onClick={() => scroll('right')}
            className="achievement-scroll-btn achievement-scroll-btn--right">
            <span aria-hidden>→</span>
          </button>
        )}
      </div>
    </Reveal>
  )
}
```

**CSS additions (globals.css):**
```css
.achievement-scroll {
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  padding: 0.5rem 0.25rem;
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.achievement-scroll::-webkit-scrollbar { display: none; }

.achievement-card {
  flex: 0 0 260px;
  scroll-snap-align: start;
  border-radius: var(--radius-lg);
  padding: 1.25rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.achievement-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.2);
}

.achievement-icon {
  width: 40px; height: 40px;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  background: rgba(var(--accent), 0.15);
  color: rgb(var(--accent));
  margin-bottom: 0.75rem;
}

.achievement-year {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 0.15rem 0.5rem;
  border-radius: 9999px;
  background: rgba(var(--accent), 0.1);
  color: rgb(var(--accent));
  margin-top: 0.5rem;
}

.achievement-scroll-btn {
  position: absolute; top: 50%; transform: translateY(-50%);
  width: 32px; height: 32px; border-radius: 50%;
  background: rgba(var(--ink), 0.8);
  border: 1px solid rgba(var(--accent), 0.3);
  color: rgb(var(--accent));
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  z-index: 1;
  transition: background 0.2s;
}
.achievement-scroll-btn--left { left: -8px; }
.achievement-scroll-btn--right { right: -8px; }
.achievement-scroll-btn:hover { background: rgba(var(--accent), 0.2); }

/* Mobile: collapse to vertical */
@media (max-width: 640px) {
  .achievement-card { flex: 0 0 85%; }
  .achievement-scroll-btn { display: none; }
}
```

**Data integration (app/data/experience.ts):**
```ts
export const achievements = [
  { id: 'talk1', title: 'KubeCon Talk', year: '2024', description: 'Speaker on AI-driven observability', iconType: 'Speaking', link: undefined },
  { id: 'award1', title: 'Innovation Award', year: '2023', description: 'JPMorgan internal innovation award', iconType: 'Award' },
  { id: 'cert1', title: 'AWS Solutions Architect', year: '2022', description: 'Professional certification', iconType: 'Certificate' },
  // ... extend with real data
]
```

**Accessibility:**
- Scroll buttons: `aria-label` for direction
- Cards: semantic `<h4>`, `<p>`, `<span>` for year
- Keyboard: scroll buttons focusable, native scroll handles keyboard

**JS Budget Impact:** ~4 KB

---

#### Enhancement #4: AI-Generated "Prompt Gallery" Section

**Inspired by:** Link #2 (Scrolltide — AI website concept generator)  
**Goal:** Interactive gallery showing different design directions as "AI-generated concepts"

**Files to create:** `app/components/PromptGallery.tsx`, `app/components/DesignConceptModal.tsx`  
**Files to modify:** `app/page.tsx` (add new section), `app/globals.css`

**Implementation Details:**

```tsx
// PromptGallery.tsx

"use client"

import { useState } from 'react'
import Reveal from './Reveal'
import DesignConceptModal from './DesignConceptModal'

interface DesignConcept {
  id: string
  label: string
  emoji: string
  description: string
  prompt: string
  previewColor: string
  previewBg: string
  features: string[]
}

const concepts: DesignConcept[] = [
  {
    id: 'minimalist',
    label: 'Minimalist B&W',
    emoji: '◐',
    description: 'Pure black & white, maximum contrast, no color — focuses on typography and spacing',
    prompt: 'Design a portfolio with pure black (#000) and white (#fff) only. Use large typography, generous whitespace, and no decorative elements. Every element must earn its place.',
    previewColor: 'rgb(255, 255, 255)',
    previewBg: 'rgb(0, 0, 0)',
    features: ['Monochrome palette', 'Large typography', 'Maximum contrast'],
  },
  {
    id: 'bold',
    label: 'Bold & Colorful',
    emoji: '🎨',
    description: 'Vibrant gradients, bold typography, high-contrast sections — makes a statement',
    prompt: 'Design a portfolio using vibrant gradients (purple → blue → pink), oversized typography, bold section dividers, and high-contrast color blocking. Energetic and memorable.',
    previewColor: 'rgb(var(--accent))',
    previewBg: 'linear-gradient(135deg, rgb(var(--accent)), rgb(var(--alert)))',
    features: ['Gradient accents', 'Bold typography', 'Color blocking'],
  },
  {
    id: 'corporate',
    label: 'Corporate Clean',
    emoji: '🏢',
    description: 'Conservative, boardroom-ready — navy, gray, subtle accents for enterprise audiences',
    prompt: 'Design a portfolio for enterprise audiences. Use navy (#1a2332), charcoal (#2d3748), subtle blue accents. Clean grids, minimal animations, professional photography feel.',
    previewColor: 'rgb(59, 130, 246)',
    previewBg: 'rgb(26, 35, 50)',
    features: ['Navy palette', 'Clean grids', 'Subtle animations'],
  },
  {
    id: 'creative',
    label: 'Creative Bento',
    emoji: '🧩',
    description: 'Experimental bento-grid layout, asymmetric layouts, playful interactions',
    prompt: 'Design a portfolio using a bento-grid layout with asymmetric card sizes, playful hover animations, mixed media (canvas, video, text), and unexpected layout breaks.',
    previewColor: 'rgb(var(--accent))',
    previewBg: 'rgb(var(--ink))',
    features: ['Bento grid', 'Asymmetric layout', 'Mixed media'],
  },
]

export default function PromptGallery() {
  const [selectedConcept, setSelectedConcept] = useState<string | null>(null)
  const activeConcept = concepts.find(c => c.id === selectedConcept)

  return (
    <section id="concepts" aria-labelledby="concepts-title" className="no-print">
      <div className="mx-auto max-w-page px-5 pb-16 md:px-8">
        <Reveal>
          <h2 id="concepts-title" className="label-mono">Design Directions</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Explore how this portfolio could look in different design worlds. 
            Each concept is a complete AI-generated design prompt — pick one to see the full vision.
          </p>
        </Reveal>
        
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {concepts.map((concept, index) => (
            <Reveal key={concept.id} delay={index * 80} className="panel concept-card">
              <div className="concept-card-preview"
                style={{ 
                  background: concept.previewBg,
                  borderColor: concept.previewColor,
                }}>
                <span className="concept-card-emoji" aria-hidden>{concept.emoji}</span>
              </div>
              <h3 className="font-display text-xl font-medium tracking-tight mt-4">
                {concept.label}
              </h3>
              <p className="mt-2 leading-relaxed text-muted">
                {concept.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {concept.features.map(f => (
                  <span key={f} className="tag tag--sm">{f}</span>
                ))}
              </div>
              <button
                onClick={() => setSelectedConcept(concept.id)}
                className="mt-4 btn-ghost"
                aria-label={`View ${concept.label} concept`}
              >
                View Concept <span aria-hidden>→</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      
      {activeConcept && (
        <DesignConceptModal concept={activeConcept} onClose={() => setSelectedConcept(null)} />
      )}
    </section>
  )
}
```

```tsx
// DesignConceptModal.tsx

"use client"

import { useEffect, useRef } from 'react'
import { FaTimes, FaCopy, FaCode } from 'react-icons/fa'
import type { DesignConcept } from './PromptGallery'

export default function DesignConceptModal({ concept, onClose }: { concept: DesignConcept; onClose: () => void }) {
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', handleKey); document.body.style.overflow = '' }
  }, [onClose])

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(concept.prompt)
    // Show "Copied!" feedback
  }

  return (
    <div ref={overlayRef} className="concept-modal-overlay" onClick={(e) => { if (e.target === overlay.current) onClose() }}>
      <div className="concept-modal" role="dialog" aria-modal="true" aria-label={`${concept.label} concept preview`}>
        <button onClick={onClose} className="concept-modal-close" aria-label="Close">
          <FaTimes />
        </button>
        
        <div className="concept-modal-preview" style={{ background: concept.previewBg }}>
          <span className="concept-modal-emoji" aria-hidden>{concept.emoji}</span>
          <h2 className="font-display text-2xl" style={{ color: concept.previewColor }}>
            {concept.label}
          </h2>
        </div>

        <div className="concept-modal-body">
          <h3 className="font-display">AI Design Prompt</h3>
          <div className="concept-prompt-box">
            <p>{concept.prompt}</p>
            <button onClick={handleCopyPrompt} className="concept-copy-btn" aria-label="Copy prompt to clipboard">
              <FaCopy /> Copy Prompt
            </button>
          </div>
          
          <h3 className="font-display mt-6">Key Features</h3>
          <ul className="concept-features">
            {concept.features.map(f => <li key={f}>{f}</li>)}
          </ul>

          <div className="concept-modal-actions">
            <button className="btn-ghost" onClick={() => {
              // In future: apply this theme to the current page
              alert('Theme switching coming in a future update!')
            }}>
              <FaCode /> Apply to Portfolio
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
```

**CSS additions (globals.css):**
```css
.concept-card-preview {
  height: 140px;
  border-radius: var(--radius-md);
  border: 2px solid;
  display: flex; align-items: center; justify-content: center;
  font-size: 2.5rem;
  transition: transform 0.2s ease;
}
.concept-card:hover .concept-card-preview {
  transform: scale(1.02);
}

.concept-modal-overlay {
  position: fixed; inset: 0; z-index: 100;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  display: flex; align-items: center; justify-content: center;
  padding: 1rem;
}

.concept-modal {
  background: rgb(var(--ink));
  border: 1px solid rgba(var(--accent), 0.2);
  border-radius: var(--radius-lg);
  max-width: 600px; width: 100%;
  max-height: 85vh; overflow-y: auto;
  padding: 1.5rem;
}

.concept-modal-preview {
  height: 120px;
  border-radius: var(--radius-md);
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  gap: 0.5rem;
}

.concept-prompt-box {
  background: rgba(var(--accent), 0.05);
  border: 1px solid rgba(var(--accent), 0.15);
  border-radius: var(--radius-md);
  padding: 1rem;
  position: relative;
}

.concept-copy-btn {
  position: absolute; top: 0.5rem; right: 0.5rem;
  background: rgba(var(--accent), 0.15);
  border: none; color: rgb(var(--accent));
  padding: 0.25rem 0.5rem; border-radius: var(--radius-sm);
  cursor: pointer; font-size: 0.75rem;
}
```

**Accessibility:**
- Modal: `role="dialog"`, `aria-modal="true"`, `aria-label`
- Close button: `aria-label="Close"`
- Escape key closes modal
- Body scroll locked when modal open
- Copy prompt: keyboard accessible

**JS Budget Impact:** ~6 KB (2 components + modal styles)

---

#### Enhancement #7: Generative Art Canvas (Organic Branching)

**Inspired by:** Links #4, #6, #9 (Video content, AI-generated UI, tree-themed portfolio)  
**Goal:** Canvas-based generative art in the hero background — organic branching pattern responding to mouse

**Files to create:** `app/components/OrganicCanvas.tsx`  
**Files to modify:** `app/components/Hero.tsx` (import + render as background layer), `app/globals.css`

**Implementation Details:**

```tsx
// OrganicCanvas.tsx

"use client"

import { useEffect, useRef, useCallback } from 'react'

interface OrganicCanvasProps {
  mode?: 'branching' | 'particles' | 'waves'
  accentColor?: string
  mouseResponsive?: boolean
  reducedMotion?: boolean
}

export default function OrganicCanvas({ 
  mode = 'branching', 
  accentColor = 'rgb(var(--accent))',
  mouseResponsive = true,
  reducedMotion = false,
}: OrganicCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const animFrameRef = useRef<number>(0)

  const drawBranching = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
    ctx.clearRect(0, 0, width, height)
    
    // Draw subtle organic branches
    const branchCount = 8
    for (let i = 0; i < branchCount; i++) {
      const startX = (width / (branchCount + 1)) * (i + 1)
      const baseY = height
      
      ctx.strokeStyle = accentColor.replace(')', ', 0.08)').replace('rgb(', 'rgba(')
      ctx.lineWidth = 1.5
      
      let x = startX
      let y = baseY
      ctx.beginPath()
      ctx.moveTo(x, y)
      
      const segments = 40
      for (let s = 0; s < segments; s++) {
        const t = s / segments
        const angle = Math.sin(time * 0.5 + i * 0.8 + s * 0.1) * 0.3
        const branchLength = (height / segments) * 0.8
        
        // Mouse influence
        if (mouseResponsive) {
          const dx = mouseRef.current.x - x
          const dy = mouseRef.current.y - y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 200) {
            const influence = (1 - dist / 200) * 0.5
            x += Math.sin(angle) * branchLength + dx * influence * 0.02
          } else {
            x += Math.sin(angle) * branchLength
          }
        } else {
          x += Math.sin(angle) * branchLength
        }
        y -= branchLength
        
        ctx.lineTo(x, y)
      }
      ctx.stroke()
      
      // Subtle glow at branch tips
      ctx.fillStyle = accentColor.replace(')', ', 0.15)').replace('rgb(', 'rgba(')
      ctx.beginPath()
      ctx.arc(x, y, 2, 0, Math.PI * 2)
      ctx.fill()
    }
  }, [accentColor, mouseResponsive])

  const drawParticles = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
    ctx.clearRect(0, 0, width, height)
    
    const particleCount = 60
    for (let i = 0; i < particleCount; i++) {
      const baseX = (width / particleCount) * i
      const baseY = height / 2 + Math.sin(time * 0.3 + i * 0.5) * (height * 0.3)
      
      // Mouse influence
      let x = baseX
      let y = baseY
      if (mouseResponsive) {
        const dx = mouseRef.current.x - baseX
        const dy = mouseRef.current.y - baseY
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 150) {
          const pull = (1 - dist / 150) * 30
          x += dx * pull / dist
          y += dy * pull / dist
        }
      }
      
      const alpha = 0.1 + Math.sin(time + i) * 0.05
      ctx.fillStyle = accentColor.replace(')', `, ${alpha})`).replace('rgb(', 'rgba(')
      ctx.beginPath()
      ctx.arc(x, y, 1.5, 0, Math.PI * 2)
      ctx.fill()
      
      // Connect nearby particles
      for (let j = i + 1; j < particleCount; j++) {
        const jx = (width / particleCount) * j
        const jy = height / 2 + Math.sin(time * 0.3 + j * 0.5) * (height * 0.3)
        const dist = Math.sqrt((x - jx) ** 2 + (y - jy) ** 2)
        if (dist < 80) {
          ctx.strokeStyle = accentColor.replace(')', `, ${0.03 * (1 - dist / 80)})`).replace('rgb(', 'rgba(')
          ctx.lineWidth = 0.5
          ctx.beginPath()
          ctx.moveTo(x, y)
          ctx.lineTo(jx, jy)
          ctx.stroke()
        }
      }
    }
  }, [accentColor, mouseResponsive])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    const handleResize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect()
      if (rect) {
        canvas.width = rect.width
        canvas.height = rect.height
      }
    }
    
    const handleMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }
    }
    
    handleResize()
    
    if (mouseResponsive && !reducedMotion) {
      window.addEventListener('mousemove', handleMouse, { passive: true })
    }
    
    let lastTime = 0
    const animate = (time: number) => {
      const dt = (time - lastTime) / 1000
      lastTime = time
      
      if (!reducedMotion) {
        const w = canvas.width
        const h = canvas.height
        if (mode === 'branching') {
          drawBranching(ctx, w, h, time * 0.001)
        } else {
          drawParticles(ctx, w, h, time * 0.001)
        }
      }
      
      animFrameRef.current = requestAnimationFrame(animate)
    }
    
    animFrameRef.current = requestAnimationFrame(animate)
    
    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(canvas.parentElement!)
    
    return () => {
      cancelAnimationFrame(animFrameRef.current)
      window.removeEventListener('mousemove', handleMouse)
      resizeObserver.disconnect()
    }
  }, [mode, drawBranching, drawParticles, mouseResponsive, reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      className="organic-canvas"
      aria-hidden
      style={{ 
        opacity: reducedMotion ? 0 : undefined,
        display: reducedMotion ? 'none' : undefined,
      }}
    />
  )
}
```

**CSS additions (globals.css):**
```css
.organic-canvas {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  pointer-events: none;
  z-index: 0;
}
```

**Integration into Hero.tsx:**
```tsx
// Add as a background layer inside HeroNetwork
<OrganicCanvas 
  mode="branching"
  mouseResponsive={!reducedMotion}
  reducedMotion={reducedMotion}
/>
```

**Lazy loading option (for performance):**
```tsx
// Only render on desktop, or lazy-load on mobile
const [showCanvas, setShowCanvas] = useState(false)
useEffect(() => {
  const mql = window.matchMedia('(min-width: 768px)')
  if (mql.matches) setShowCanvas(true)
  const handler = (e: MediaQueryListEvent) => setShowCanvas(e.matches)
  mql.addEventListener('change', handler)
  return () => mql.removeEventListener('change', handler)
}, [])

{showCanvas && <OrganicCanvas ... />}
```

**Accessibility:**
- `aria-hidden` (decorative background)
- `prefers-reduced-motion` disables animation entirely
- No user interaction required

**JS Budget Impact:** ~8 KB (canvas rendering, no external deps)

---

## Part 3: Integration — How Each Enhancement Fits Into the Portfolio

### Updated Page Structure

```
Hero (Enhancement #1: Cinematic + #2: Flip Card + #7: Generative Art)
  ↓
Results (Enhancement #6: Sparklines)
  ↓
Experience (existing)
  ↓
Services (Enhancement #5 — Phase 1 ✅)
  ↓
Projects (existing)
  ↓
Skills (Enhancement #6: Donut Chart)
  ↓
Achievements (Enhancement #3: Horizontal Carousel — NEW)
  ↓
Concepts (Enhancement #4: Prompt Gallery — NEW)
  ↓
Contact (existing)
```

### Component Dependency Graph

```
Hero.tsx
├── HeroNetwork.tsx (existing)
├── NetworkFallback.tsx (existing)
├── OrganicCanvas.tsx (NEW — #7)
├── CareerCard.tsx (NEW — #2)
└── SaveResumeButton.tsx (existing)

ResultsLedger.tsx
├── Sparkline.tsx (NEW — #6)
├── CountUp.tsx (existing — extended)
└── AchievementsCarousel.tsx (NEW — #3, rendered after)

Skills.tsx
├── DonutChart.tsx (NEW — #6)
├── SkillExplorer.tsx (existing)
└── Awards data (extended from experience.ts)

PromptGallery.tsx (NEW — #4)
└── DesignConceptModal.tsx (NEW — #4)
```

---

## Part 4: CSS Variable Token Additions

Add to `app/globals.css`:

```css
/* === Enhancement #1: Cinematic Hero === */
--hero-stagger-base: 60ms;
--noise-opacity: 0.03;
--glow-spread: 600px;

/* === Enhancement #2: Flip Card === */
--card-perspective: 800px;
--card-flip-duration: 700ms;
--card-flip-ease: cubic-bezier(0.34, 1.56, 0.64, 1);
--card-radius: 16px;

/* === Enhancement #3: Achievements === */
--achievement-card-width: 260px;
--achievement-scroll-gap: 1rem;
--scroll-btn-size: 32px;

/* === Enhancement #4: Prompt Gallery === */
--concept-card-height: 140px;
--modal-max-width: 600px;
--modal-backdrop: rgba(0, 0, 0, 0.7);

/* === Enhancement #6: Data Viz === */
--sparkline-height: 40px;
--sparkline-width: 120px;
--donut-radius: 45px;
--donut-stroke: 8px;

/* === Enhancement #7: Generative Art === */
--canvas-opacity: 1;
--branch-count: 8;
--particle-count: 60;
```

---

## Part 5: Data File Additions

### `app/data/experience.ts` — Extended

```ts
// Add to existing file:

export const careerStats = [
  { label: 'MTTD Reduction', value: '−50%', icon: 'FaClock' },
  { label: 'Memory Optimized', value: '−65%', icon: 'FaMemory' },
  { label: 'Downtime Saved', value: '$500K/yr', icon: 'FaDollarSign' },
  { label: 'Team Size Led', value: '8+', icon: 'FaUsers' },
]

export const techStackPreview = [
  'React', 'Django', 'Kubernetes', 'AWS', 'OpenAI', 'TypeScript', 'Python', 'GCP',
]

export interface Achievement {
  id: string
  title: string
  year: string
  description: string
  iconType: 'Trophy' | 'Speaking' | 'Media' | 'Award' | 'Certificate'
  link?: string
}

export const achievements: Achievement[] = [
  { id: 'talk1', title: 'KubeCon Talk', year: '2024', description: 'Speaker on AI-driven observability at KubeCon NA', iconType: 'Speaking' },
  { id: 'award1', title: 'Innovation Award', year: '2023', description: 'JPMorgan internal innovation award for Blast Radius platform', iconType: 'Award' },
  { id: 'cert1', title: 'AWS Solutions Architect', year: '2022', description: 'Professional certification — architecture & services', iconType: 'Certificate' },
  { id: 'media1', title: 'Featured Article', year: '2023', description: 'Published "Reducing MTTD with AI" in internal tech journal', iconType: 'Media' },
  { id: 'talk2', title: 'Tech Lead Panel', year: '2024', description: 'Panelist on "Scaling Engineering Teams" at internal summit', iconType: 'Speaking' },
  { id: 'award2', title: 'Client Excellence', year: '2022', description: 'Customer satisfaction award — 15% improvement recognized', iconType: 'Trophy' },
]
```

---

## Part 6: Testing Plan

### Unit Tests (Jest)

| Component | Tests | Coverage |
|-----------|-------|----------|
| `Sparkline.tsx` | Renders SVG, calculates points, respects `prefers-reduced-motion` | 8 tests |
| `DonutChart.tsx` | Renders segments, calculates circumference, accessibility labels | 6 tests |
| `CareerCard.tsx` | Flip state toggle, keyboard handling, aria attributes | 8 tests |
| `AchievementsCarousel.tsx` | Scroll direction, button visibility, snap behavior | 6 tests |
| `PromptGallery.tsx` | Concept selection, modal open/close, copy prompt | 6 tests |
| `DesignConceptModal.tsx` | Escape key closes, overlay click closes, body scroll lock | 5 tests |
| `OrganicCanvas.tsx` | Canvas resize, reduced motion disable, mouse tracking | 6 tests |

**Total new tests: ~45** (estimated 2-3 hours)

### Manual QA Checklist

- [ ] All 6 new components render without console errors
- [ ] Hero: Staggered text reveals on load, noise overlay visible, cursor glow follows mouse
- [ ] Career card: Click/hover flips, keyboard Tab/Enter/Space works, screen reader announces state
- [ ] Results: Sparklines appear when scrolled into view, donut chart renders in Skills
- [ ] Achievements: Horizontal scroll works, scroll buttons appear/hide correctly
- [ ] Prompt Gallery: Cards render, modal opens/closes, copy prompt works
- [ ] Organic Canvas: Renders on desktop, hidden on mobile (if lazy-loaded), hidden with `prefers-reduced-motion`
- [ ] All new components pass axe-core accessibility scan
- [ ] JS bundle stays under 200 KB (current budget: 160 KB)
- [ ] Mobile viewport height stays under 8,500 px at 375 px
- [ ] Static export (`next build`) succeeds with all new components

---

## Part 7: Performance Budget Tracking

| Component | Est. JS Size | Lazy? | Notes |
|-----------|-------------|-------|-------|
| Sparkline.tsx | ~2 KB | No | Small SVG component |
| DonutChart.tsx | ~2 KB | No | Small SVG component |
| CareerCard.tsx | ~4 KB | No | Simple flip logic |
| AchievementsCarousel.tsx | ~4 KB | No | Scroll logic |
| PromptGallery.tsx | ~3 KB | No | Concept data |
| DesignConceptModal.tsx | ~3 KB | Yes (lazy) | Modal only when opened |
| OrganicCanvas.tsx | ~8 KB | Yes (desktop only) | Canvas rendering, lazy on mobile |
| **Total new JS** | **~26 KB** | | **Current: 154 KB → ~180 KB** |

**Budget status:** ✅ Stays under 200 KB target (180 KB estimated)

**Page height impact:**
- Career card: +~200 px (collapses to inline on mobile)
- Achievements carousel: +~300 px (collapses to vertical on mobile)
- Prompt gallery: +~500 px (collapses to single column on mobile)
- **Estimated total: +1,000 px** → **New total: ~9,000 px** (within 10,000 px target)

---

## Part 8: Implementation Order & Time Estimates

### Recommended Order (Dependencies Considered)

| Order | Enhancement | Hours | Why This Order |
|-------|-------------|-------|----------------|
| 1 | **#6: Data Viz** (Sparkline + Donut) | 3-4 | Simple SVG components, no layout changes, low risk |
| 2 | **#2: Flip Career Card** | 2-3 | Self-contained component, integrates into existing Hero |
| 3 | **#3: Achievements Carousel** | 2-3 | New section, extends existing ResultsLedger area |
| 4 | **#1: Cinematic Hero** | 3-4 | Modifies existing Hero.tsx (largest single file change) |
| 5 | **#7: Generative Art Canvas** | 3-4 | Canvas-based, needs testing on multiple devices |
| 6 | **#4: Prompt Gallery** | 5-7 | Largest component, modal system, copy functionality |

**Total estimated time: 18-26 hours**

### Phase 2 (Core — Days 2-3): ~7-11 hours
1. Enhancement #6: Data Viz (3-4h)
2. Enhancement #2: Flip Career Card (2-3h)  
3. Enhancement #3: Achievements Carousel (2-3h)

### Phase 3 (Differentiators — Days 4-5): ~11-15 hours
4. Enhancement #1: Cinematic Hero (3-4h)
5. Enhancement #7: Generative Art Canvas (3-4h)
6. Enhancement #4: Prompt Gallery (5-7h)

---

## Part 9: Files Summary

### Files to Create (6 new)

```
app/
├── components/
│   ├── Sparkline.tsx          — SVG sparkline chart (#6)
│   ├── DonutChart.tsx         — SVG donut/ring chart (#6)
│   ├── CareerCard.tsx         — 3D flip career identity card (#2)
│   ├── AchievementsCarousel.tsx — Horizontal achievement rail (#3)
│   ├── PromptGallery.tsx      — AI design concept gallery (#4)
│   ├── DesignConceptModal.tsx — Modal for concept preview (#4)
│   └── OrganicCanvas.tsx      — Canvas-based generative art (#7)
```

### Files to Modify (7 existing)

```
app/
├── components/
│   ├── Hero.tsx               — #1 (staggered text, noise, cursor glow)
│   ├── Hero.tsx               — #2 (import CareerCard)
│   ├── Hero.tsx               — #7 (import OrganicCanvas)
│   ├── ResultsLedger.tsx      — #6 (sparklines in result cards)
│   ├── ResultsLedger.tsx      — #3 (import AchievementsCarousel)
│   ├── Skills.tsx             — #6 (import DonutChart)
│   ├── page.tsx               — #4 (import PromptGallery, add section)
├── data/
│   └── experience.ts          — Add careerStats, techStackPreview, achievements
├── types/
│   └── index.ts               — Add Achievement, DesignConcept types
└── globals.css                — All new CSS tokens + keyframes
```

---

## Part 10: Success Criteria (Recap)

After all 8 enhancements are implemented:

1. ✅ **Cinematic first impression** — Staggered text, noise overlay, gradient shift within 2s
2. ✅ **Unique career card** — Clickable flip card with stats (recruitor engagement > 30%)
3. ✅ **Data storytelling** — Sparklines + donut charts reinforce credibility
4. ✅ **Horizontal achievements** — Sideways scroll rail with snap (from Link #8)
5. ✅ **Services section** — "What I Build" cards (Phase 1 ✅)
6. ✅ **Prompt gallery** — 4 design directions with AI prompts (from Link #2)
7. ✅ **Generative art** — Organic canvas responding to mouse (from Links #4, #6, #9)
8. ✅ **Scroll polish** — Gradient progress bar + active nav underline (Phase 1 ✅)

**Performance:** JS bundle < 200 KB (estimated 180 KB)  
**Accessibility:** Zero new axe violations  
**Mobile:** Page height < 10,000 px at 375 px (estimated 9,000 px)  
**Static export:** `next build` succeeds with all `"use client"` components

---

## Part 11: Implementation Log

| Date | Action | Details | By |
|------|--------|---------|-----|
| 2026-11-11 | Plan created & delivered | Full implementation plan with code for all 6 enhancements | Previous agent |
| 2026-11-11 | Codebase reviewed | Confirmed Phase 1 complete, 6 enhancements pending | Previous agent |
| 2026-11-11 | Checkpoint saved | No code changes; plan ready for handoff | Current agent |
