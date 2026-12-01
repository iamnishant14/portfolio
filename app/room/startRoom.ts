import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  frameUrl,
  loadOrder,
  nearestLoaded,
  pickOrientation,
  type Manifest,
  type Orientation,
} from '@/lib/frames'
import {
  coverFit,
  minTextScale,
  projectQuad,
  quadMatrix,
  toMatrix3d,
  type Cover,
} from '@/lib/overlay'
import { TRACK, frameAt, nearestStation, progressFor, trackLength } from '@/lib/stations'
import { scrollState } from '../motion/scrollState'

gsap.registerPlugin(ScrollTrigger)

/** Parallel frame requests; enough to fill a connection without starving the page. */
const CONCURRENCY = 6
/** Base overlay text size and the smallest readable size, in CSS px. */
const BASE_TEXT = 16
const MIN_TEXT = 14

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Set while the room runs, so jumpTo can find the track. */
let running: { root: HTMLElement; manifest: Manifest } | null = null

/**
 * The room: scrubs the frame sequence on a canvas as #room scrolls past, and keeps
 * each [data-station] overlay pinned onto its object. Returns a function that undoes it.
 */
export function startRoom(): () => void {
  const root = document.getElementById('room')
  const canvas = root?.querySelector('canvas')
  const ctx = canvas?.getContext('2d')
  if (!root || !canvas || !ctx) return () => {}

  const reduced = reducedMotion()
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  const stationsOnly = reduced || connection?.saveData === true

  const state = { progress: 0 }
  let manifest: Manifest | null = null
  let orientation: Orientation | null = null
  let cover: Cover = { scale: 1, x: 0, y: 0 }
  let images = new Map<number, HTMLImageElement>()
  let loaded = new Set<number>()
  let drawn = -1
  let generation = 0
  let tween: gsap.core.Tween | null = null
  let markers: HTMLElement[] = []
  let stopped = false
  let laidOut = { w: 0, h: 0 }
  let resizeFrame = 0

  const stationFrames = () => manifest!.stations.map((s) => s.frame[orientation!])
  const n = () => manifest!.stations.length

  function load() {
    const gen = ++generation
    const o = orientation!
    const queue = loadOrder(stationFrames(), manifest![o].count, stationsOnly)
    const next = () => {
      const i = queue.shift()
      if (i === undefined || gen !== generation) return
      const img = new Image()
      img.decoding = 'async'
      img.onload = () => {
        if (gen !== generation) return
        images.set(i, img)
        loaded.add(i)
        draw()
        next()
      }
      img.onerror = next
      img.src = frameUrl(o, i)
    }
    for (let k = 0; k < CONCURRENCY; k++) next()
  }

  function draw(force = false) {
    if (!manifest || !orientation) return
    const pos = frameAt(state.progress, stationFrames(), TRACK)
    const i = nearestLoaded(pos.frame, loaded)
    if (i !== null && (force || i !== drawn)) {
      const { width, height } = manifest[orientation]
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height)
      const dpr = canvas!.width / canvas!.clientWidth
      ctx!.drawImage(
        images.get(i)!,
        cover.x * dpr,
        cover.y * dpr,
        width * cover.scale * dpr,
        height * cover.scale * dpr,
      )
      drawn = i
      document.documentElement.dataset.room = 'live'
    }
    const shown = pos.station ?? nearestStation(state.progress, n(), TRACK)
    manifest.stations.forEach((s, k) => {
      const el = root!.querySelector<HTMLElement>(`[data-station="${s.id}"]`)
      if (!el) return
      const active = pos.station === k
      el.inert = !active
      el.toggleAttribute('data-active', active)
      el.style.opacity = String(k === shown ? pos.fade : 0)
    })
  }

  function layout() {
    if (!manifest || stopped) return
    const o = pickOrientation(innerWidth, innerHeight)
    if (o !== orientation) {
      orientation = o
      images = new Map()
      loaded = new Set()
      drawn = -1
      load()
    }
    const vw = canvas!.clientWidth
    const vh = canvas!.clientHeight
    laidOut = { w: vw, h: vh }
    const dpr = Math.min(devicePixelRatio || 1, 2)
    canvas!.width = Math.round(vw * dpr)
    canvas!.height = Math.round(vh * dpr)
    const { width, height } = manifest[o]
    cover = coverFit(width, height, vw, vh)

    for (const s of manifest.stations) {
      const el = root!.querySelector<HTMLElement>(`[data-station="${s.id}"]`)
      if (!el) continue
      // The declared box (Overlay's inline size), not offsetWidth: overlays are
      // display:none until the room is live, and the couch flows at its own size.
      const w = parseFloat(el.style.width)
      const h = parseFloat(el.style.height)
      const q = projectQuad(s.quad[o], cover)
      el.style.transform = toMatrix3d(quadMatrix(w, h, q))
      el.toggleAttribute('data-compact', BASE_TEXT * minTextScale(w, h, q) < MIN_TEXT)
    }

    root!.style.height = `${trackLength(TRACK, n()) * 100}vh`
    // Lenis can keep the page length it measured before the track grew, which caps jumps.
    scrollState.lenis?.resize()
    if (reduced) placeSnapMarkers()
    ScrollTrigger.refresh()
    draw(true)
  }

  // At most once per frame, and only when the canvas changed size: on phones the
  // room is 100vh, so the address bar showing or hiding leaves it as it is.
  function onResize() {
    cancelAnimationFrame(resizeFrame)
    resizeFrame = requestAnimationFrame(() => {
      if (canvas!.clientWidth === laidOut.w && canvas!.clientHeight === laidOut.h) return
      layout()
    })
  }

  // Under reduced motion there is no scrub; scroll snaps to each station's hold instead.
  function placeSnapMarkers() {
    markers.forEach((m) => m.remove())
    const range = root!.offsetHeight - innerHeight
    markers = Array.from({ length: n() }, (_, i) => {
      const m = document.createElement('div')
      m.setAttribute('aria-hidden', 'true')
      m.style.cssText = `position:absolute;left:0;width:1px;height:1px;scroll-snap-align:start;top:${progressFor(i, n(), TRACK) * range}px`
      root!.append(m)
      return m
    })
    document.documentElement.style.scrollSnapType = 'y proximity'
  }

  fetch('/room/manifest.json')
    .then((r) => r.json() as Promise<Manifest>)
    .then((m) => {
      if (stopped) return
      manifest = m
      running = { root, manifest: m }
      tween = gsap.to(state, {
        progress: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom bottom',
          // a short catch-up on the shared ticker; none under reduced motion
          scrub: reduced ? true : 0.4,
        },
        onUpdate: () => draw(),
      })
      layout()
      addEventListener('resize', onResize)
    })
    .catch(() => {
      // No manifest: the static first frame and the plain version still work.
    })

  return () => {
    stopped = true
    generation++
    running = null
    tween?.scrollTrigger?.kill()
    tween?.kill()
    cancelAnimationFrame(resizeFrame)
    removeEventListener('resize', onResize)
    markers.forEach((m) => m.remove())
    document.documentElement.style.scrollSnapType = ''
    delete document.documentElement.dataset.room
    root.style.height = ''
  }
}

/** Scrolls to the middle of station i's hold, then moves focus into its overlay. */
export function jumpTo(station: number): void {
  if (!running) return
  const { root, manifest } = running
  const n = manifest.stations.length
  const top = root.getBoundingClientRect().top + scrollY
  const target = top + progressFor(station, n, TRACK) * (root.offsetHeight - innerHeight)
  // The first data-focus that is shown: the label button while compact, else the content.
  const focus = () =>
    [
      ...root.querySelectorAll<HTMLElement>(
        `[data-station="${manifest.stations[station]?.id}"] [data-focus]`,
      ),
    ]
      .find((el) => el.checkVisibility())
      ?.focus({ preventScroll: true })

  if (scrollState.lenis && !reducedMotion()) {
    scrollState.lenis.scrollTo(target, { duration: 1.2, onComplete: focus })
  } else {
    window.scrollTo({ top: target, behavior: 'instant' })
    // The overlay stays inert until the next draw marks it active.
    requestAnimationFrame(() => requestAnimationFrame(focus))
  }
}
