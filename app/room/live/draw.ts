import { person } from '@/content/site'
import { episodeAt, type HitRect } from '@/lib/live'
import { seasons, topics } from '@/lib/room-content'
import { buildSkillGraph, layoutGraph, neighbours } from '@/lib/skill-graph'
import type { STATIONS } from '@/lib/stations'
import type { Fonts, Tokens } from './textures'

export type StationId = (typeof STATIONS)[number]

export type DrawState = {
  hover: string | null
  /** Whiteboard: the tapped skill. */
  picked: string | null
  /** Ms of animation time; only advances during the station's hold. */
  t: number
  reduced: boolean
  fonts: Fonts
  tokens: Tokens
}

/** Draws the station onto a w x h canvas and returns its hit rects in UV (origin top-left). */
export type Draw = (
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  state: DrawState,
) => HitRect[]

/** The overlay box each station is drawn in; same units as the Overlay boxWidth/boxHeight. */
const BOX: Record<StationId, [number, number]> = {
  couch: [510, 272],
  tv: [400, 225],
  monitor: [360, 222],
  whiteboard: [380, 324],
  door: [240, 780],
}

type Body = (c: CanvasRenderingContext2D, s: DrawState) => HitRect[]

function station(id: StationId, body: Body): Draw {
  const [bw, bh] = BOX[id]
  return (ctx, w, h, s) => {
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.fillStyle = s.tokens.bg
    ctx.fillRect(0, 0, w, h)
    ctx.scale(w / bw, h / bh)
    const rects = body(ctx, s)
    const hot = rects.find((r) => r.id === s.hover)
    if (hot) {
      ctx.save()
      ctx.shadowColor = s.tokens.cyan
      ctx.shadowBlur = 12 * (w / bw)
      ctx.strokeStyle = s.tokens.cyan
      ctx.lineWidth = 2
      ctx.strokeRect(hot.x, hot.y, hot.w, hot.h)
      ctx.restore()
    }
    return rects.map((r) => ({ id: r.id, x: r.x / bw, y: r.y / bh, w: r.w / bw, h: r.h / bh }))
  }
}

function text(
  c: CanvasRenderingContext2D,
  str: string,
  x: number,
  y: number,
  font: string,
  color: string,
  align: CanvasTextAlign = 'left',
) {
  c.font = font
  c.fillStyle = color
  c.textAlign = align
  c.textBaseline = 'alphabetic'
  c.fillText(str, x, y)
}

/** Wraps str inside maxW, returns the y below the last line. */
function wrap(
  c: CanvasRenderingContext2D,
  str: string,
  x: number,
  y: number,
  maxW: number,
  lh: number,
  maxLines = 6,
): number {
  let line = ''
  let n = 1
  for (const word of str.split(' ')) {
    const next = line ? `${line} ${word}` : word
    if (line && c.measureText(next).width > maxW) {
      c.fillText(line, x, y)
      y += lh
      line = word
      if (++n > maxLines) return y
    } else line = next
  }
  c.fillText(line, x, y)
  return y + lh
}

function pill(
  c: CanvasRenderingContext2D,
  s: DrawState,
  id: string,
  label: string,
  x: number,
  y: number,
  w: number,
  h: number,
): HitRect {
  c.beginPath()
  c.roundRect(x, y, w, h, h / 2)
  c.fillStyle = s.tokens.cyan
  c.fill()
  text(c, label, x + w / 2, y + h / 2 + 5, `600 15px ${s.fonts.sans}`, s.tokens.bg, 'center')
  return { id, x, y, w, h }
}

const FLAT = seasons().flatMap((se) => se.episodes.map((e) => ({ se, e })))

/** Global episode index the TV shows now. */
export const tvIndex = (s: DrawState) => episodeAt(s.t, FLAT.length, s.reduced)

const GRAPH = buildSkillGraph()
const POS = layoutGraph(GRAPH)

const couch = station('couch', (c, s) => {
  const { fonts: f, tokens: k } = s
  text(c, `${person.firstName} ${person.lastName}`, 24, 64, `700 36px ${f.display}`, k.ink)
  c.font = `600 16px ${f.sans}`
  c.fillStyle = k.ink
  const y = wrap(c, person.roleLine, 24, 100, 462, 22)
  c.font = `400 15px ${f.sans}`
  c.fillStyle = k.inkMuted
  wrap(c, person.lede, 24, y + 4, 462, 21)
  return [pill(c, s, 'resume', 'Download résumé', 24, 206, 190, 42)]
})

const tv = station('tv', (c, s) => {
  const { fonts: f, tokens: k } = s
  const { se, e } = FLAT[tvIndex(s)]!
  c.strokeStyle = k.line
  c.lineWidth = 1
  c.strokeRect(2, 2, 396, 221)
  text(c, `Season ${se.number}`, 20, 38, `600 12px ${f.mono}`, k.cyan)
  text(c, se.title, 20, 68, `700 22px ${f.display}`, k.ink)
  text(c, se.period, 20, 90, `400 13px ${f.sans}`, k.inkMuted)
  text(c, `Episode ${e.number}`, 20, 126, `600 12px ${f.mono}`, k.violet)
  c.font = `400 15px ${f.sans}`
  c.fillStyle = k.ink
  wrap(c, e.text, 20, 150, 360, 20, 3)
  return [{ id: 'card', x: 2, y: 2, w: 396, h: 221 }]
})

const monitor = station('monitor', (c, s) => {
  const { fonts: f, tokens: k } = s
  const list = topics()
  const total = list.reduce((n, t) => n + t.messages.length, 0)
  const row = 222 / list.length
  const rects: HitRect[] = []
  let m = 0
  list.forEach((t, i) => {
    const y = row * i + row * 0.62
    c.strokeStyle = k.line
    c.lineWidth = 1
    c.beginPath()
    c.moveTo(12, y)
    c.lineTo(348, y)
    c.stroke()
    text(c, t.name, 12, y + 15, `600 11px ${f.mono}`, k.cyan)
    t.messages.forEach((msg, j) => {
      const phase = s.reduced ? (j + 1) / (t.messages.length + 1) : (s.t / 6000 + m / total) % 1
      const x = 12 + phase * 336
      c.beginPath()
      c.arc(x, y, s.hover === msg.project.id ? 6 : 4, 0, Math.PI * 2)
      c.fillStyle = k.cyan
      c.fill()
      const right = phase > 0.5
      text(
        c,
        `offset ${msg.offset} · ${msg.project.title}`,
        right ? x + 8 : x - 8,
        y - 9 - (j % 3) * 11,
        `400 10px ${f.mono}`,
        k.ink,
        right ? 'right' : 'left',
      )
      rects.push({ id: msg.project.id, x: x - 18, y: y - 10, w: 36, h: 20 })
      m++
    })
  })
  return rects
})

const whiteboard = station('whiteboard', (c, s) => {
  const { fonts: f, tokens: k } = s
  const lit = s.picked ? new Set([s.picked, ...neighbours(s.picked, GRAPH)]) : null
  const at = (n: string): [number, number] => [POS[n]![0] * 380, POS[n]![1] * 324]
  c.lineWidth = 1
  GRAPH.edges.forEach((e, i) => {
    if (!e.weight) return
    const [ax, ay] = at(e.a)
    const [bx, by] = at(e.b)
    const hot = !!lit && (e.a === s.picked || e.b === s.picked) && lit.has(e.a) && lit.has(e.b)
    c.strokeStyle = hot ? k.cyan : k.line
    c.beginPath()
    c.moveTo(ax, ay)
    c.lineTo(bx, by)
    c.stroke()
    const p = s.reduced ? 0.5 : (s.t / 3000 + i * 0.37) % 1
    c.beginPath()
    c.arc(ax + (bx - ax) * p, ay + (by - ay) * p, 2, 0, Math.PI * 2)
    c.fillStyle = hot ? k.cyan : k.inkMuted
    c.fill()
  })
  return GRAPH.nodes.map((n) => {
    const [x, y] = at(n)
    const on = lit ? lit.has(n) : null
    const color = on === null ? k.ink : on ? k.cyan : k.violet
    c.globalAlpha = on === false ? 0.55 : 1
    c.beginPath()
    c.arc(x, y, s.hover === n ? 5 : 3.5, 0, Math.PI * 2)
    c.fillStyle = color
    c.fill()
    text(c, n, x + 7, y + 3, `400 10px ${f.sans}`, color)
    c.globalAlpha = 1
    return { id: n, x: x - 10, y: y - 10, w: 20, h: 20 }
  })
})

const door = station('door', (c, s) => {
  const { fonts: f, tokens: k } = s
  c.save()
  c.translate(60, 70)
  c.scale(5, 5)
  c.strokeStyle = k.ink
  c.lineWidth = 2 / 5
  c.lineCap = 'round'
  c.lineJoin = 'round'
  c.beginPath()
  c.arc(12, 19, 3, 0, Math.PI * 2)
  c.stroke()
  c.stroke(new Path2D('M9.5 17.5 5 3h14l-4.5 14.5M12 16V3M8.5 10h7'))
  c.restore()
  c.font = `600 16px ${f.sans}`
  c.fillStyle = k.ink
  c.textAlign = 'center'
  wrap(c, 'Hit the shuttle to email me', 120, 240, 190, 22)
  return [
    { id: 'mailto', x: 20, y: 60, w: 200, h: 220 },
    pill(c, s, 'linkedin', 'LinkedIn', 30, 330, 180, 44),
    pill(c, s, 'github', 'GitHub', 30, 394, 180, 44),
  ]
})

export const draws: Record<StationId, Draw> = { couch, tv, monitor, whiteboard, door }

const q = (sel: string) => document.querySelector<HTMLElement>(sel)

function open(st: StationId) {
  q(`[data-station="${st}"] [data-overlay-label]`)?.click()
}

function openDetails(sel: string) {
  const d = q(sel) as HTMLDetailsElement | null
  if (!d) return
  d.open = true
  d.querySelector('summary')?.focus()
}

/** What a tap on a hit rect does: the same click the real overlay control would get. */
export function tap(st: StationId, id: string, s: DrawState) {
  if (st === 'couch') q('[data-station="couch"] a[download]')?.click()
  else if (st === 'door') {
    if (id === 'mailto') q('[data-station="door"] a[href^="mailto:"]')?.click()
    else {
      const href = person.social.find((x) => x.label.toLowerCase() === id)?.href
      q(`[data-station="door"] a[href="${href}"]`)?.click()
    }
  } else if (st === 'tv') {
    open('tv')
    openDetails(`details[data-season="${FLAT[tvIndex(s)]!.se.number}"]`)
  } else if (st === 'monitor') {
    open('monitor')
    openDetails(`details[data-project="${id}"]`)
  } else {
    s.picked = id
    open('whiteboard')
    const node = q(`[data-station="whiteboard"] [data-skill="${CSS.escape(id)}"]`)
    if (node?.getAttribute('aria-pressed') !== 'true') node?.click()
  }
}
