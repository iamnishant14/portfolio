import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projectById } from './motionData'

gsap.registerPlugin(ScrollTrigger)

const FAILSAFE_MS = 2500

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Split a text node row into character spans for letter settle. */
function splitRow(row: HTMLElement) {
  const text = row.textContent ?? ''
  row.setAttribute('aria-hidden', 'true')
  row.textContent = ''
  const chars: HTMLElement[] = []
  for (const c of text) {
    const span = document.createElement('span')
    span.className = 'ch'
    span.textContent = c === ' ' ? '\u00a0' : c
    row.appendChild(span)
    chars.push(span)
  }
  return chars
}

function letterSettle(name: HTMLElement) {
  const rows = [...name.querySelectorAll<HTMLElement>('.name-row')]
  if (rows.length === 0) return () => undefined

  const allChars: HTMLElement[] = []
  for (const row of rows) {
    row.classList.add('name-row--split')
    allChars.push(...splitRow(row))
  }
  name.setAttribute('aria-label', name.textContent?.replace(/\s+/g, ' ').trim() || 'Name')

  gsap.set(allChars, { yPercent: 110, opacity: 0 })
  const tween = gsap.to(allChars, {
    yPercent: 0,
    opacity: 1,
    duration: 0.7,
    stagger: 0.026,
    ease: 'power3.out',
    delay: 0.05,
  })

  return () => {
    tween.kill()
    gsap.set(allChars, { clearProps: 'all' })
  }
}

function setLensSkills(skills: string[]) {
  const set = new Set(skills)
  document.querySelectorAll<HTMLElement>('#skill-lens [data-skill]').forEach((el) => {
    el.classList.toggle('on', set.has(el.dataset.skill ?? ''))
  })
}

function wireLedgerLens() {
  const activators = document.querySelectorAll<HTMLElement>('[data-skills]')
  if (activators.length === 0) return () => undefined

  const activate = (el: HTMLElement) => {
    const skills = (el.getAttribute('data-skills') || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    setLensSkills(skills)

    const projectId = el.getAttribute('data-project') || ''
    const project = projectById(projectId)
    const detail = {
      radius: parseFloat(el.getAttribute('data-radius') || '1.2'),
      shape: el.getAttribute('data-shape') || project?.shape || 'rings',
      projectId,
      skills,
    }
    window.dispatchEvent(new CustomEvent('mixn:outcome', { detail }))
  }

  const onEnter = (event: Event) => {
    const el = event.currentTarget as HTMLElement
    activate(el)
  }

  activators.forEach((el) => {
    el.addEventListener('mouseenter', onEnter)
    el.addEventListener('focusin', onEnter)
  })

  const first = activators[0]
  if (first) activate(first)

  return () => {
    activators.forEach((el) => {
      el.removeEventListener('mouseenter', onEnter)
      el.removeEventListener('focusin', onEnter)
    })
  }
}

function sectionReveals() {
  const sections = document.querySelectorAll<HTMLElement>('[data-reveal]')
  if (sections.length === 0) return () => undefined

  const triggers: ScrollTrigger[] = []
  sections.forEach((el) => {
    gsap.set(el, { opacity: 0.35, y: 16 })
    const tween = gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.55,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      },
    })
    if (tween.scrollTrigger) triggers.push(tween.scrollTrigger)
  })

  return () => {
    triggers.forEach((t) => t.kill())
    gsap.set(sections, { clearProps: 'all' })
  }
}

/**
 * Mix N desk motion. Content stays visible without this module.
 * Reduced motion: skip letter settle and reveals; still wire the skill lens.
 */
export function startMotion() {
  const cleanups: Array<() => void> = []
  const reduce = prefersReducedMotion()

  document.documentElement.dataset.motion = reduce ? 'reduce' : 'full'

  cleanups.push(wireLedgerLens())

  if (!reduce) {
    const name = document.getElementById('hero-name')
    if (name) cleanups.push(letterSettle(name))
    cleanups.push(sectionReveals())
  }

  const failsafe = window.setTimeout(() => {
    document.querySelectorAll<HTMLElement>('.ch').forEach((el) => {
      el.style.opacity = '1'
      el.style.transform = 'none'
    })
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      el.style.opacity = '1'
      el.style.transform = 'none'
    })
  }, FAILSAFE_MS)
  cleanups.push(() => window.clearTimeout(failsafe))

  return () => {
    cleanups.forEach((fn) => fn())
    ScrollTrigger.getAll().forEach((t) => t.kill())
    delete document.documentElement.dataset.motion
  }
}
