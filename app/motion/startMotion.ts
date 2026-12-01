import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'
import { scrollState } from './scrollState'

gsap.registerPlugin(ScrollTrigger, SplitText)

// DESIGN.md: cubic-bezier(.16,1,.3,1), which expo.out matches.
const EASE = 'expo.out'

/**
 * The DOM motion layer, only when motion is allowed: Lenis smooth scroll and the
 * plain version's title reveals. Returns a function that undoes all of it.
 * Content is visible by default; nothing waits on this file to show.
 */
export function startMotion() {
  const mm = gsap.matchMedia()

  mm.add('(prefers-reduced-motion: no-preference)', (context) => {
    const stopLenis = smoothScroll()
    let live = true

    // Split only once the display face is in, so the lines measure right.
    // context.add records the tweens and splits so revert() undoes them.
    document.fonts.ready.then(() => {
      if (!live) return
      context.add(() => {
        revealTitles()
        ScrollTrigger.refresh()
      })
    })

    return () => {
      live = false
      stopLenis()
    }
  })

  return () => mm.revert()
}

/**
 * Lenis on the GSAP ticker so ScrollTrigger and the room share one clock.
 * In-page links scroll smoothly, then move focus to the target as a native
 * jump would, so the skip link keeps working for keyboard users.
 */
function smoothScroll() {
  const lenis = new Lenis({ autoRaf: false })
  scrollState.lenis = lenis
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
    scrollState.lenis = null
    lenis.destroy()
  }
}

/** Section titles rise line by line from a mask as they enter. */
function revealTitles() {
  for (const title of document.querySelectorAll<HTMLElement>('#plain h2')) {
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
