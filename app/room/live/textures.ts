export type Fonts = { display: string; sans: string; mono: string }
export type Tokens = {
  bg: string
  ink: string
  inkMuted: string
  cyan: string
  violet: string
  line: string
}

const FALLBACK = 'system-ui, sans-serif'

/** Computed font stacks of the real DOM, read once the web fonts have loaded. */
export async function fonts(): Promise<Fonts> {
  await document.fonts.ready
  const of = (sel: string) => {
    const el = document.querySelector(sel)
    return el ? getComputedStyle(el).fontFamily || FALLBACK : FALLBACK
  }
  return { display: of('#room-couch-title'), sans: of('body'), mono: of('.monitor') }
}

/** Colour tokens for the current theme (the real names carry a `color-` prefix). */
export function tokens(): Tokens {
  const s = getComputedStyle(document.documentElement)
  const v = (n: string) => s.getPropertyValue(`--color-${n}`).trim()
  return {
    bg: v('bg'),
    ink: v('ink'),
    inkMuted: v('ink-muted'),
    cyan: v('cyan'),
    violet: v('violet'),
    line: v('line'),
  }
}

/** Calls cb when `data-theme` on <html> or the system colour scheme changes. Returns the unsubscribe. */
export function onTheme(cb: () => void): () => void {
  const mo = new MutationObserver(cb)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  const mq = matchMedia('(prefers-color-scheme: light)')
  mq.addEventListener('change', cb)
  return () => {
    mo.disconnect()
    mq.removeEventListener('change', cb)
  }
}
