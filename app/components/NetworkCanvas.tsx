"use client"

// network-canvas
import { useEffect, useRef } from 'react'

export type NetworkState = 'idle' | 'found' | 'trace' | 'heal'

interface Node {
  x: number
  y: number
  phase: number
  speed: number
  radius: number
  offsetX: number
  offsetY: number
}

interface Pulse {
  from: number
  to: number
  progress: number
  velocity: number
}

const FIRST_FAULT_MS = 600
const BETWEEN_FAULTS_MS = 6500
const FOUND_MS = 1300
const TRACE_MS = 1900
const HEAL_MS = 1500
const TRACE_DRAW_MS = 1500
const RING_MS = 1500

function hash(n: number) {
  const x = Math.sin(n * 127.1) * 43758.5453
  return x - Math.floor(x)
}

// An illustration, not real data. It never shows readings or status figures.
export default function NetworkCanvas({ onState }: { onState: (state: NetworkState) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const hero = canvas?.parentElement
    const ctx = canvas?.getContext('2d')
    if (!canvas || !hero || !ctx) return

    let width = 0
    let height = 0
    let nodes: Node[] = []
    let neighbors: number[][] = []
    let edges: [number, number][] = []
    let pulses: Pulse[] = []
    let rings: { node: number; progress: number }[] = []
    let colors = { accent: '', alert: '', line: '', dim: '' }
    let state: NetworkState = 'idle'
    let stateTime = 0
    let target = -1
    let path: number[] = []
    let nextFault = FIRST_FAULT_MS
    let pointer: { x: number; y: number } | null = null
    let inView = true
    let frameId = 0
    let lastFrame = 0
    let lastTime = 0

    const setState = (next: NetworkState) => {
      state = next
      stateTime = 0
      onState(next)
    }

    const readColors = () => {
      const styles = getComputedStyle(document.documentElement)
      const color = (name: string) => `rgb(${styles.getPropertyValue(`--${name}`).trim()})`
      colors = { accent: color('accent'), alert: color('alert'), line: color('line'), dim: color('dim') }
    }

    const build = () => {
      const box = hero.getBoundingClientRect()
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = box.width
      height = box.height
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)

      const columns = width < 600 ? 5 : 11
      const rows = width < 600 ? 7 : 6
      nodes = []
      for (let column = 0; column < columns; column++) {
        for (let row = 0; row < rows; row++) {
          const i = column * rows + row
          if (hash(i + 3) < 0.18) continue
          nodes.push({
            x: ((column + 0.5 + (hash(i) - 0.5) * 0.8) / columns) * width,
            y: ((row + 0.5 + (hash(i + 99) - 0.5) * 0.8) / rows) * height,
            phase: hash(i + 7) * 6.28,
            speed: 0.4 + hash(i + 11) * 0.5,
            radius: 1.6 + hash(i + 13) * 1.8,
            offsetX: 0,
            offsetY: 0,
          })
        }
      }

      neighbors = nodes.map(() => [])
      edges = []
      nodes.forEach((node, i) => {
        nodes
          .map((other, j) => ({ j, distance: Math.hypot(other.x - node.x, other.y - node.y) }))
          .filter(({ j }) => j !== i)
          .sort((a, b) => a.distance - b.distance)
          .slice(0, 3)
          .forEach(({ j }) => {
            if (neighbors[i].includes(j)) return
            neighbors[i].push(j)
            neighbors[j].push(i)
            edges.push([i, j])
          })
      })

      pulses = []
      rings = []
      path = []
      target = -1
      setState('idle')
    }

    const findPath = (from: number, to: number) => {
      const previous = new Map([[from, -1]])
      const queue = [from]
      while (queue.length) {
        const current = queue.shift() as number
        if (current === to) break
        neighbors[current].forEach((next) => {
          if (previous.has(next)) return
          previous.set(next, current)
          queue.push(next)
        })
      }
      if (!previous.has(to)) return []
      const route: number[] = []
      for (let current = to; current !== -1; current = previous.get(current) as number) route.unshift(current)
      return route
    }

    const pickFault = () => {
      const hub = nodes.reduce(
        (best, node, i) => (node.x > nodes[best].x * 0.98 && Math.abs(node.y - height / 2) < Math.abs(nodes[best].y - height / 2) ? i : best),
        0
      )
      for (let tries = 0; tries < 30; tries++) {
        const candidate = Math.floor(Math.random() * nodes.length)
        const route = findPath(hub, candidate)
        if (route.length >= 4 && nodes[candidate].x > width * 0.35) {
          target = candidate
          path = route
          return true
        }
      }
      return false
    }

    const position = (node: Node, time: number) => ({
      x: node.x + Math.sin(time * node.speed + node.phase) * 4 + node.offsetX,
      y: node.y + Math.cos(time * node.speed * 0.8 + node.phase) * 4 + node.offsetY,
    })

    const step = (delta: number) => {
      stateTime += delta
      if (state === 'idle' && stateTime > nextFault && pickFault()) {
        rings.push({ node: target, progress: 0 })
        setState('found')
        nextFault = BETWEEN_FAULTS_MS
      } else if (state === 'found' && stateTime > FOUND_MS) {
        setState('trace')
      } else if (state === 'trace' && stateTime > TRACE_MS) {
        setState('heal')
      } else if (state === 'heal' && stateTime > HEAL_MS) {
        target = -1
        path = []
        setState('idle')
      }

      if (pulses.length < (width < 600 ? 8 : 20) && Math.random() < delta * 0.012 && edges.length) {
        const [a, b] = edges[Math.floor(Math.random() * edges.length)]
        const velocity = 0.0005 + Math.random() * 0.0005
        pulses.push(Math.random() < 0.5 ? { from: a, to: b, progress: 0, velocity } : { from: b, to: a, progress: 0, velocity })
      }
      pulses = pulses.filter((pulse) => (pulse.progress += pulse.velocity * delta) < 1)
      rings = rings.filter((ring) => (ring.progress += delta / RING_MS) < 1)

      nodes.forEach((node) => {
        let towardX = 0
        let towardY = 0
        if (pointer) {
          const dx = pointer.x - node.x
          const dy = pointer.y - node.y
          const distance = Math.hypot(dx, dy)
          if (distance < 170 && distance > 0) {
            const force = (1 - distance / 170) * 16
            towardX = (dx / distance) * force
            towardY = (dy / distance) * force
          }
        }
        node.offsetX += (towardX - node.offsetX) * 0.06
        node.offsetY += (towardY - node.offsetY) * 0.06
      })
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height)
      ctx.lineWidth = 1
      ctx.strokeStyle = colors.line
      ctx.beginPath()
      edges.forEach(([a, b]) => {
        const start = position(nodes[a], time)
        const end = position(nodes[b], time)
        ctx.moveTo(start.x, start.y)
        ctx.lineTo(end.x, end.y)
      })
      ctx.stroke()

      if (path.length > 1 && state !== 'found') {
        const drawn = state === 'trace' ? Math.min(1, stateTime / TRACE_DRAW_MS) : 1
        const fade = state === 'heal' ? 1 - stateTime / HEAL_MS : 1
        const segments = (path.length - 1) * drawn
        ctx.lineWidth = 2
        ctx.strokeStyle = state === 'heal' ? colors.accent : colors.alert
        ctx.globalAlpha = Math.max(0, fade)
        ctx.beginPath()
        for (let i = 0; i < Math.ceil(segments); i++) {
          const start = position(nodes[path[i]], time)
          const end = position(nodes[path[i + 1]], time)
          const part = Math.min(1, segments - i)
          ctx.moveTo(start.x, start.y)
          ctx.lineTo(start.x + (end.x - start.x) * part, start.y + (end.y - start.y) * part)
        }
        ctx.stroke()
        ctx.globalAlpha = 1
      }

      pulses.forEach((pulse) => {
        const start = position(nodes[pulse.from], time)
        const end = position(nodes[pulse.to], time)
        const x = start.x + (end.x - start.x) * pulse.progress
        const y = start.y + (end.y - start.y) * pulse.progress
        ctx.fillStyle = colors.accent
        ctx.globalAlpha = 0.18
        ctx.beginPath()
        ctx.arc(x, y, 5, 0, 6.28)
        ctx.fill()
        ctx.globalAlpha = 1
        ctx.beginPath()
        ctx.arc(x, y, 1.6, 0, 6.28)
        ctx.fill()
      })

      rings.forEach((ring) => {
        const center = position(nodes[ring.node], time)
        ctx.strokeStyle = colors.alert
        ctx.lineWidth = 1.5
        ctx.globalAlpha = 1 - ring.progress
        ctx.beginPath()
        ctx.arc(center.x, center.y, 6 + ring.progress * 54, 0, 6.28)
        ctx.stroke()
        ctx.globalAlpha = 1
      })

      nodes.forEach((node, i) => {
        const center = position(node, time)
        const isTarget = i === target
        const onPath = state === 'heal' && path.includes(i)
        ctx.fillStyle = isTarget && state !== 'heal' ? colors.alert : isTarget || onPath ? colors.accent : colors.dim
        ctx.beginPath()
        ctx.arc(center.x, center.y, isTarget ? node.radius + 2.2 : node.radius, 0, 6.28)
        ctx.fill()
      })
    }

    const frame = (now: number) => {
      const delta = Math.min(50, now - (lastFrame || now))
      lastFrame = now
      lastTime = now / 1000
      step(delta)
      draw(lastTime)
      frameId = inView && !document.hidden ? requestAnimationFrame(frame) : 0
    }

    const resume = () => {
      if (!inView || document.hidden || frameId) return
      lastFrame = 0
      frameId = requestAnimationFrame(frame)
    }

    const onPointerMove = (event: PointerEvent) => {
      const box = hero.getBoundingClientRect()
      pointer = { x: event.clientX - box.left, y: event.clientY - box.top }
    }
    const onPointerLeave = () => {
      pointer = null
    }

    readColors()
    build()
    draw(0)

    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      resume()
    })
    visibility.observe(hero)
    document.addEventListener('visibilitychange', resume)

    const themeWatcher = new MutationObserver(() => {
      readColors()
      if (!frameId) draw(lastTime)
    })
    themeWatcher.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    let resizeTimer = 0
    const resizeWatcher = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        const box = hero.getBoundingClientRect()
        if (box.width === width && box.height === height) return
        build()
        draw(lastTime)
      }, 150)
    })
    resizeWatcher.observe(hero)

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (finePointer) {
      hero.addEventListener('pointermove', onPointerMove, { passive: true })
      hero.addEventListener('pointerleave', onPointerLeave)
    }

    resume()

    return () => {
      cancelAnimationFrame(frameId)
      frameId = 0
      window.clearTimeout(resizeTimer)
      visibility.disconnect()
      themeWatcher.disconnect()
      resizeWatcher.disconnect()
      document.removeEventListener('visibilitychange', resume)
      hero.removeEventListener('pointermove', onPointerMove)
      hero.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [onState])

  return <canvas id="network-canvas" ref={canvasRef} className="network no-print" aria-hidden="true" />
}
