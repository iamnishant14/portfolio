import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'
import type { ProjectShape } from '@/content/types'
import { scrollState } from './scrollState'

gsap.registerPlugin(ScrollTrigger, SplitText)

// DESIGN.md: cubic-bezier(.16,1,.3,1), which expo.out matches.
const EASE = 'expo.out'

const QUERIES = {
  motion: '(prefers-reduced-motion: no-preference)',
  fine: '(hover: hover) and (pointer: fine) and (min-width: 56.25rem)',
}

/**
 * The DOM motion layer. Returns a function that undoes all of it.
 *
 * Always: scroll triggers that keep `scrollState` current for the 3D field.
 * With motion allowed: Lenis, the name intro, title reveals.
 * With a fine pointer on a wide screen as well: magnetic buttons and a cursor ring.
 *
 * Content is visible by default. The inline script in layout.tsx hides only the
 * hero name and intro lines, and only when motion is allowed (see globals.css).
 */
export function startMotion() {
  const mm = gsap.matchMedia()

  mm.add(QUERIES, (context) => {
    const { motion, fine } = context.conditions as Record<keyof typeof QUERIES, boolean>

    trackScroll()

    if (!motion) {
      reveal()
      return
    }

    const stopLenis = smoothScroll()
    let stopPointer: (() => void) | undefined
    let live = true

    // Split only once the display face is in, so the letters measure right.
    // context.add records the tweens and splits so revert() undoes them.
    document.fonts.ready.then(() => {
      if (!live) return
      context.add(() => {
        introName()
        revealTitles()
        if (fine) stopPointer = pointerEffects()
        ScrollTrigger.refresh()
      })
    })

    return () => {
      live = false
      stopLenis()
      stopPointer?.()
    }
  })

  return () => mm.revert()
}

function reveal() {
  document.documentElement.removeAttribute('data-motion')
}

/** Master progress, active section and active project shape. */
function trackScroll() {
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      scrollState.progress = self.progress
    },
  })

  for (const section of document.querySelectorAll<HTMLElement>('main section[id]')) {
    ScrollTrigger.create({
      trigger: section,
      start: 'top 50%',
      end: 'bottom 50%',
      onToggle: (self) => {
        if (self.isActive) scrollState.section = section.id
      },
    })
  }

  for (const project of document.querySelectorAll<HTMLElement>('[data-shape]')) {
    ScrollTrigger.create({
      trigger: project,
      start: 'top 60%',
      end: 'bottom 60%',
      onToggle: (self) => {
        if (self.isActive) scrollState.shape = project.dataset.shape as ProjectShape
        else if (scrollState.shape === project.dataset.shape) scrollState.shape = null
      },
      onUpdate: (self) => {
        if (self.isActive) scrollState.shapeProgress = self.progress
      },
    })
  }
}

/**
 * Lenis on the GSAP ticker so ScrollTrigger and the field share one clock.
 * In-page links scroll smoothly, then move focus to the target as a native
 * jump would, so the skip link and nav keep working for keyboard users.
 */
function smoothScroll() {
  const lenis = new Lenis({ autoRaf: false })
  const raf = (time: number) => lenis.raf(time * 1000)

  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)

  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
    const id = link?.hash.slice(1)
    const target = id ? document.getElementById(id) : null
    if (!link || !target) return

    event.preventDefault()
    lenis.scrollTo(id === 'top' ? 0 : target, {
      // Lenis applies scroll-padding-top itself, so no offset here.
      onComplete: () => {
        if (!target.hasAttribute('tabindex') && !target.matches('a,button,input,textarea,select')) {
          target.setAttribute('tabindex', '-1')
        }
        target.focus({ preventScroll: true })
      },
    })
    history.pushState(null, '', `#${id}`)
  }
  document.addEventListener('click', onClick)

  return () => {
    document.removeEventListener('click', onClick)
    gsap.ticker.remove(raf)
    lenis.destroy()
  }
}

/**
 * The authored moment: letters rise from below their line while the width
 * axis opens from 50 to 125. Then role, lede, buttons and meta fade up.
 * Skipped if the inline script's failsafe already showed the name.
 */
function introName() {
  const root = document.documentElement
  const name = document.getElementById('hero-name')
  if (!name || !root.hasAttribute('data-motion')) return reveal()

  // Split each name row on its own so each gets its own mask. The heading keeps
  // its accessible name through aria-label while the letters are separate.
  const rows = gsap.utils.toArray<HTMLElement>(name.children)
  const label = rows.map((row) => row.textContent?.trim()).join(' ')
  const splits = rows.map((row) =>
    SplitText.create(row, { type: 'lines,chars', mask: 'lines', aria: 'none' }),
  )
  const chars = splits.flatMap((split) => split.chars)
  const lines = gsap.utils.toArray<HTMLElement>('[data-intro]')
  name.setAttribute('aria-label', label)
  const done = () => {
    splits.forEach((split) => split.revert())
    name.removeAttribute('aria-label')
  }

  // Write the start state now, before the flag clears, so the finished name
  // never shows for a frame ahead of the first tick.
  gsap.set(chars, { yPercent: 110, fontVariationSettings: '"wdth" 50' })
  gsap.set(lines, { autoAlpha: 0, y: 12 })
  reveal()

  gsap
    .timeline({ defaults: { ease: EASE }, onComplete: done })
    .to(chars, {
      yPercent: 0,
      fontVariationSettings: '"wdth" 125',
      duration: 0.75,
      stagger: 0.03,
      clearProps: 'fontVariationSettings',
    })
    // The whole sequence ends by 1.2s: 13 letters finish at 1.11s, the last
    // of the four lines at 0.4 + 3 × 0.07 + 0.55 = 1.16s.
    .to(lines, { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.07, clearProps: 'transform' }, 0.4)
}

/** Section titles rise line by line from a mask as they enter. */
function revealTitles() {
  for (const title of document.querySelectorAll<HTMLElement>('main h2')) {
    SplitText.create(title, {
      type: 'lines',
      mask: 'lines',
      aria: 'auto',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 105,
          duration: 0.8,
          stagger: 0.08,
          ease: EASE,
          scrollTrigger: { trigger: title, start: 'top 88%', once: true },
        }),
    })
  }
}

/** Magnetic buttons and a cursor ring. Desktop with a fine pointer only. */
function pointerEffects() {
  const cleanups: Array<() => void> = []

  for (const button of document.querySelectorAll<HTMLElement>('.btn')) {
    const toX = gsap.quickTo(button, 'x', { duration: 0.4, ease: 'power3.out' })
    const toY = gsap.quickTo(button, 'y', { duration: 0.4, ease: 'power3.out' })
    const move = (event: PointerEvent) => {
      const box = button.getBoundingClientRect()
      toX(gsap.utils.clamp(-8, 8, (event.clientX - box.left - box.width / 2) * 0.25))
      toY(gsap.utils.clamp(-6, 6, (event.clientY - box.top - box.height / 2) * 0.25))
    }
    const leave = () => {
      toX(0)
      toY(0)
    }
    button.addEventListener('pointermove', move)
    button.addEventListener('pointerleave', leave)
    cleanups.push(() => {
      button.removeEventListener('pointermove', move)
      button.removeEventListener('pointerleave', leave)
    })
  }

  const ring = document.createElement('div')
  ring.className = 'cursor-ring'
  ring.setAttribute('aria-hidden', 'true')
  document.body.append(ring)

  const ringX = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3.out' })
  const ringY = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3.out' })
  let shown = false

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    if (!shown) {
      gsap.set(ring, { x: event.clientX, y: event.clientY })
      gsap.to(ring, { autoAlpha: 1, duration: 0.2 })
      shown = true
    }
    ringX(event.clientX)
    ringY(event.clientY)
    const active = (event.target as Element).closest('a, button, [role="button"]')
    ring.classList.toggle('is-active', Boolean(active))
  }
  const onLeave = () => {
    gsap.to(ring, { autoAlpha: 0, duration: 0.2 })
    shown = false
  }

  window.addEventListener('pointermove', onMove)
  document.documentElement.addEventListener('pointerleave', onLeave)
  cleanups.push(() => {
    window.removeEventListener('pointermove', onMove)
    document.documentElement.removeEventListener('pointerleave', onLeave)
    ring.remove()
  })

  return () => cleanups.forEach((cleanup) => cleanup())
}
