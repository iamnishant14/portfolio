'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  LineSegments,
  NormalBlending,
  Points,
  ShaderMaterial,
} from 'three'
import { scrollState } from '../motion/scrollState'
import { buildNetwork, buildTargets, RADIUS, seeded, stateFor, type FieldState } from './shapes'
import { TIERS } from './tier'

// Bloom pulls in postprocessing, so it loads only when the tier and theme use it.
const Glow = lazy(() => import('./Glow'))

/**
 * The 3D field (DESIGN.md, "3D field"). Loaded by app/components/Field.tsx
 * after hydration, in its own chunk, and only on devices that pass
 * app/field/tier.ts.
 *
 * One network of nodes, links and pulses. Scroll picks a state (sphere in
 * the hero, one shape per project, a timeline, a cloud, a halo behind the
 * email button) and each node eases toward its point in that state.
 */

type Tier = 'low' | 'high'

const PALETTE = {
  dark: { top: '#3FE0FF', bottom: '#8B6CFF', pulse: '#E6FBFF', clear: '#0B0B0F' },
  light: { top: '#0096B8', bottom: '#6A4BF0', pulse: '#006B85', clear: '#F5F5F8' },
}

// Pulls a point toward the cursor in view space. uPointer is in NDC; the
// projection matrix turns it into a view-space point at the node's depth.
const PULL = /* glsl */ `
  uniform vec2 uPointer;
  uniform float uPull;
  float pullAmount;
  vec4 pulled(vec3 p) {
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vec2 target = vec2(uPointer.x / projectionMatrix[0][0], uPointer.y / projectionMatrix[1][1]) * -mv.z;
    vec2 d = target - mv.xy;
    pullAmount = uPull * exp(-dot(d, d) / 0.8);
    mv.xy += d * pullAmount * 0.3;
    return mv;
  }
`

// Colour by height in the field's own space: cyan at the top, violet below.
const HEIGHT_COLOUR = /* glsl */ `
  uniform vec3 uTop;
  uniform vec3 uBottom;
  vec3 heightColour(float y) {
    return mix(uTop, uBottom, clamp((1.0 - y / ${RADIUS.toFixed(1)}) * 0.5, 0.0, 1.0));
  }
`

const SPRITE = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor, a * a * vAlpha);
  }
`

function makeMaterials() {
  const shared = {
    uPointer: { value: [0, 0] },
    uPull: { value: 0 },
    uTop: { value: new Color() },
    uBottom: { value: new Color() },
  }

  const u = {
    time: { value: 0 },
    pointSize: { value: 40 },
    pointAlpha: { value: 1 },
    pointFloor: { value: 0.18 },
    linkOpacity: { value: 0.16 },
    pulseColor: { value: new Color() },
    pulseSize: { value: 30 },
    pulseAlpha: { value: 0.95 },
  }

  const points = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      ...shared,
      uTime: u.time,
      uSize: u.pointSize,
      uAlpha: u.pointAlpha,
      uFloor: u.pointFloor,
    },
    vertexShader: /* glsl */ `
      attribute float seed;
      uniform float uTime;
      uniform float uSize;
      uniform float uAlpha;
      uniform float uFloor;
      varying vec3 vColor;
      varying float vAlpha;
      ${PULL}
      ${HEIGHT_COLOUR}
      void main() {
        vec4 mv = pulled(position);
        float depth = smoothstep(-12.0, -6.0, mv.z);
        float twinkle = 0.65 + 0.35 * sin(uTime * (0.6 + seed) + seed * 40.0);
        float hub = step(0.985, seed);
        vColor = heightColour(position.y);
        vAlpha = mix(mix(uFloor, 1.0, depth) * twinkle, 1.0, hub);
        vAlpha = min(1.0, vAlpha + pullAmount * 0.6) * uAlpha;
        gl_PointSize = uSize * (0.35 + seed * 0.25 + hub * 0.9) / -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: SPRITE,
  })

  const links = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { ...shared, uOpacity: u.linkOpacity },
    vertexShader: /* glsl */ `
      varying vec3 vColor;
      ${PULL}
      ${HEIGHT_COLOUR}
      void main() {
        vColor = heightColour(position.y);
        gl_Position = projectionMatrix * pulled(position);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      varying vec3 vColor;
      void main() { gl_FragColor = vec4(vColor, uOpacity); }
    `,
  })

  const pulses = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { ...shared, uColor: u.pulseColor, uSize: u.pulseSize, uAlpha: u.pulseAlpha },
    vertexShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uSize;
      uniform float uAlpha;
      varying vec3 vColor;
      varying float vAlpha;
      ${PULL}
      void main() {
        vec4 mv = pulled(position);
        vColor = uColor;
        vAlpha = uAlpha;
        gl_PointSize = uSize / -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: SPRITE,
  })

  return { points, links, pulses, shared, u }
}

type Materials = ReturnType<typeof makeMaterials>

function applyTheme(materials: Materials, light: boolean) {
  const palette = light ? PALETTE.light : PALETTE.dark
  materials.shared.uTop.value.set(palette.top)
  materials.shared.uBottom.value.set(palette.bottom)
  materials.u.pulseColor.value.set(palette.pulse)
  for (const material of [materials.points, materials.links, materials.pulses]) {
    // Additive light vanishes on a light ground, so the light theme blends normally.
    material.blending = light ? NormalBlending : AdditiveBlending
    material.needsUpdate = true
  }
}

function isLight() {
  const theme = document.documentElement.dataset.theme
  if (theme) return theme === 'light'
  return matchMedia('(prefers-color-scheme: light)').matches
}

/** Follows the colour scheme and the data-theme attribute on <html>. */
function useLightTheme() {
  const [light, setLight] = useState(isLight)
  useEffect(() => {
    const update = () => setLight(isLight())
    const query = matchMedia('(prefers-color-scheme: light)')
    const observer = new MutationObserver(update)
    query.addEventListener('change', update)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    return () => {
      query.removeEventListener('change', update)
      observer.disconnect()
    }
  }, [])
  return light
}

interface Placement {
  x: number
  y: number
  scale: number
  alpha: number
}

/** Where the field sits for each state. The hero values match the mock. */
function placementFor(state: FieldState, width: number): Placement {
  const wide = width >= 900
  const tablet = width >= 600
  if (state === 'sphere') {
    if (wide) return { x: 2.9, y: 0.15, scale: 0.88, alpha: 1 }
    if (tablet) return { x: 0.9, y: 1.25, scale: 0.7, alpha: 1 }
    return { x: 0.35, y: 1.95, scale: 0.68, alpha: 1 }
  }
  if (state === 'cloud') return { x: 0, y: 0, scale: wide ? 1 : 0.7, alpha: wide ? 0.45 : 0.5 }
  if (state === 'gather') return { x: 0, y: 0, scale: wide ? 1 : 0.8, alpha: 1 }
  // Project shapes and the timeline sit to the right of the text on wide
  // screens and behind it, faint, on narrow ones.
  if (wide) return { x: 3.3, y: 0, scale: 0.62, alpha: state === 'timeline' ? 0.6 : 0.75 }
  return { x: 0.6, y: 0.4, scale: tablet ? 0.55 : 0.5, alpha: 0.55 }
}

const HALF_HEIGHT = 9 * Math.tan((20 * Math.PI) / 180) // visible half height at z = 0

/** World point at z = 0 behind the centre of the contact email button. */
function behindEmailButton(aspect: number): [number, number] | null {
  const button = document.querySelector('#contact .btn-primary')
  if (!button) return null
  const box = button.getBoundingClientRect()
  const nx = ((box.left + box.width / 2) / innerWidth) * 2 - 1
  const ny = 1 - ((box.top + box.height / 2) / innerHeight) * 2
  return [nx * HALF_HEIGHT * aspect, ny * HALF_HEIGHT]
}

const ease = (rate: number, dt: number) => 1 - Math.exp(-rate * dt)

function Network({ tier, reduced, light }: { tier: Tier; reduced: boolean; light: boolean }) {
  const { gl, camera, size, invalidate, setFrameloop } = useThree()
  const settings = TIERS[tier]

  const field = useMemo(() => {
    const network = buildNetwork(settings.nodes)
    const targets = buildTargets(network)
    const materials = makeMaterials()
    const count = network.count
    const current = network.sphere.slice()

    const pointGeometry = new BufferGeometry()
    pointGeometry.setAttribute('position', new BufferAttribute(current, 3))
    pointGeometry.setAttribute('seed', new BufferAttribute(network.seeds, 1))

    const edges = network.edges
    const linePositions = new Float32Array(edges.length * 3)
    const lineGeometry = new BufferGeometry()
    lineGeometry.setAttribute('position', new BufferAttribute(linePositions, 3))

    const pulseCount = settings.pulses
    const pulsePositions = new Float32Array(pulseCount * 3)
    const pulseGeometry = new BufferGeometry()
    pulseGeometry.setAttribute('position', new BufferAttribute(pulsePositions, 3))
    // Each pulse: the link it travels (index of its first node in edges),
    // how far along it is, and its speed in links per second.
    const random = seeded(29)
    const pulses = {
      random,
      edge: new Uint32Array(pulseCount),
      t: new Float32Array(pulseCount),
      speed: new Float32Array(pulseCount),
    }
    for (let p = 0; p < pulseCount; p++) {
      pulses.edge[p] = Math.floor(random() * (edges.length / 2)) * 2
      pulses.t[p] = random()
      pulses.speed[p] = 0.6 + random() * 1.2
    }

    const group = new Group()
    const points = new Points(pointGeometry, materials.points)
    const lines = new LineSegments(lineGeometry, materials.links)
    const pulsePoints = new Points(pulseGeometry, materials.pulses)
    // Positions move every frame, so skip bounding-sphere culling.
    for (const object of [points, lines, pulsePoints]) object.frustumCulled = false
    group.add(lines, points, pulsePoints)

    return {
      count,
      seeds: network.seeds,
      edges,
      targets,
      materials,
      current,
      linePositions,
      pulsePositions,
      pulses,
      group,
      points,
      lines,
      pulsePoints,
      linesReady: false,
      geometries: [pointGeometry, lineGeometry, pulseGeometry],
    }
  }, [settings.nodes, settings.pulses])

  useEffect(() => {
    const { materials, geometries } = field
    return () => {
      geometries.forEach((geometry) => geometry.dispose())
      materials.points.dispose()
      materials.links.dispose()
      materials.pulses.dispose()
    }
  }, [field])

  useEffect(() => {
    applyTheme(field.materials, light)
    gl.setClearColor(light ? PALETTE.light.clear : PALETTE.dark.clear, 1)
    invalidate()
  }, [field, light, gl, invalidate])

  // The frame loop mutates the scene objects, so it reaches them through a ref.
  const live = useRef(field)
  useEffect(() => {
    live.current = field
  }, [field])

  // Live state that changes every frame, kept out of React.
  const motion = useRef({
    first: true,
    state: 'sphere' as FieldState,
    moving: true,
    rotY: 0,
    lean: { x: 0, y: 0 },
    pointer: { x: 0, y: 0, active: false },
    lastScroll: 0,
    scrollLean: 0,
    sphereWeight: 1,
    place: null as Placement | null,
  })

  // Cursor: lean the whole field and pull nearby nodes toward the pointer.
  // Touch: a finger dragging (or scrolling) the page leans the field the same
  // way, without the pull, and it settles back when the finger lifts.
  useEffect(() => {
    const state = motion.current
    const aim = (x: number, y: number) => {
      state.pointer.x = (x / innerWidth) * 2 - 1
      state.pointer.y = 1 - (y / innerHeight) * 2
    }
    const onMove = (event: PointerEvent) => {
      aim(event.clientX, event.clientY)
      state.pointer.active = event.pointerType !== 'touch'
    }
    const onTouch = (event: TouchEvent) => {
      const touch = event.touches[0]
      if (touch) aim(touch.clientX, touch.clientY)
    }
    const onTouchEnd = () => {
      state.pointer.x = 0
      state.pointer.y = 0
    }
    const onLeave = () => {
      state.pointer.active = false
    }
    addEventListener('pointermove', onMove, { passive: true })
    addEventListener('touchmove', onTouch, { passive: true })
    addEventListener('touchend', onTouchEnd, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      removeEventListener('pointermove', onMove)
      removeEventListener('touchmove', onTouch)
      removeEventListener('touchend', onTouchEnd)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  // The canvas starts with its loop stopped. Shaders compile first through
  // compileAsync, which links them off the main thread where the browser
  // supports it, so the first frame does not block the page for a long task.
  // Then the loop starts. It stops while the tab is hidden; reduced motion
  // renders on demand.
  useEffect(() => {
    const running = reduced ? 'demand' : 'always'
    let ready = false
    let alive = true
    const start = () => {
      if (!alive || !ready || document.hidden) return
      setFrameloop(running)
      invalidate()
    }
    gl.compileAsync(field.group, camera)
      .catch(() => undefined)
      .then(() => {
        ready = true
        start()
      })
    const onVisibility = () => {
      if (document.hidden) setFrameloop('never')
      else start()
    }
    const onScroll = () => invalidate()
    document.addEventListener('visibilitychange', onVisibility)
    if (reduced) addEventListener('scroll', onScroll, { passive: true })
    return () => {
      alive = false
      document.removeEventListener('visibilitychange', onVisibility)
      removeEventListener('scroll', onScroll)
    }
  }, [reduced, setFrameloop, invalidate, gl, camera, field])

  useFrame((frame, delta) => {
    const m = motion.current
    const f = live.current
    const dt = Math.min(delta, 0.05)
    const aspect = size.width / size.height

    if (m.first) {
      m.first = false
      requestAnimationFrame(() => document.documentElement.setAttribute('data-field', 'live'))
    }

    // With reduced motion the field holds the sphere and only follows the page.
    const state = reduced ? 'sphere' : stateFor(scrollState.section, scrollState.shape)
    if (state !== m.state) {
      m.state = state
      m.moving = true
    }

    // Placement, with the hero's drift: the field rises and its links dim as
    // the hero leaves.
    const heroOut = state === 'sphere' ? Math.min(1, scrollY / innerHeight) : 0
    const place = { ...placementFor(state, size.width) }
    place.y += heroOut * 2.2
    if (state === 'gather') {
      const spot = behindEmailButton(aspect)
      if (spot) [place.x, place.y] = spot
    }
    const k = reduced || !m.place ? 1 : ease(3, dt)
    const now = m.place ?? place
    m.place = {
      x: now.x + (place.x - now.x) * k,
      y: now.y + (place.y - now.y) * k,
      scale: now.scale + (place.scale - now.scale) * k,
      alpha: now.alpha + (place.alpha - now.alpha) * k,
    }
    // Idle breathing, so the field is alive even with no cursor or scroll.
    const t = frame.clock.elapsedTime
    const breathe = reduced
      ? { x: 0, y: 0, scale: 1 }
      : {
          x: Math.sin(t * 0.27) * 0.08,
          y: Math.sin(t * 0.35) * 0.18,
          scale: 1 + Math.sin(t * 0.6) * 0.025,
        }

    f.group.position.set(m.place.x, m.place.y, 0)
    f.group.scale.setScalar(m.place.scale * breathe.scale)

    // Scroll speed tilts the field forward or back, on every device.
    const scrolled = (scrollY - m.lastScroll) / Math.max(dt, 1e-3)
    m.lastScroll = scrollY
    const scrollTarget = reduced ? 0 : Math.max(-1, Math.min(1, scrolled / 2500))
    m.scrollLean += (scrollTarget - m.scrollLean) * ease(3, dt)

    // Rotation: a slow spin as a sphere, a gentle sway as a shape. The sway
    // target is taken to the nearest turn so leaving the sphere never spins
    // the shape round.
    m.lean.x += (m.pointer.x - m.lean.x) * ease(2.4, dt)
    m.lean.y += (-m.pointer.y - m.lean.y) * ease(2.4, dt)
    if (state === 'sphere') {
      if (!reduced) m.rotY += dt * 0.3
    } else {
      const sway =
        Math.sin(frame.clock.elapsedTime * 0.25) * 0.35 + (scrollState.shapeProgress - 0.5) * 0.6
      const turn = Math.PI * 2
      const target = sway + turn * Math.round((m.rotY - sway) / turn)
      m.rotY += (target - m.rotY) * ease(2, dt)
    }
    f.group.rotation.y = m.rotY + m.lean.x * 0.35 + breathe.y
    f.group.rotation.x =
      (state === 'sphere' ? 0.25 : 0.12) + m.lean.y * 0.25 + breathe.x + m.scrollLean * 0.3

    // Morph: each node eases toward its point in the target state, some
    // faster than others, so the change flows instead of shrinking as one.
    const target = f.targets[state]
    if (m.moving) {
      let largest = 0
      for (let i = 0; i < f.count; i++) {
        const rate = reduced ? 1 : ease(1.6 + (f.seeds[i] ?? 0) * 1.8, dt)
        for (let axis = 0; axis < 3; axis++) {
          const j = i * 3 + axis
          const d = (target[j] ?? 0) - (f.current[j] ?? 0)
          f.current[j] = (f.current[j] ?? 0) + d * rate
          if (Math.abs(d) > largest) largest = Math.abs(d)
        }
      }
      m.moving = largest > 0.0005
      f.points.geometry.getAttribute('position').needsUpdate = true
    }

    // Links and pulses belong to the sphere. They fade out for the shapes.
    m.sphereWeight += ((state === 'sphere' ? 1 : 0) - m.sphereWeight) * (reduced ? 1 : ease(3, dt))
    const linkAlpha = m.sphereWeight * (1 - heroOut * 0.7) * m.place.alpha
    f.materials.u.linkOpacity.value = Math.min(
      0.6,
      (light ? 0.22 : 0.16) * settings.links * linkAlpha,
    )
    f.materials.u.pulseAlpha.value = 0.95 * linkAlpha
    f.lines.visible = linkAlpha > 0.01
    f.pulsePoints.visible = linkAlpha > 0.01

    if (f.lines.visible && (m.moving || m.sphereWeight < 0.999 || !f.linesReady)) {
      const { edges, linePositions, current } = f
      for (let e = 0; e < edges.length; e++) {
        const n = (edges[e] ?? 0) * 3
        linePositions.set(current.subarray(n, n + 3), e * 3)
      }
      f.lines.geometry.getAttribute('position').needsUpdate = true
      f.linesReady = true
    }

    if (f.pulsePoints.visible) {
      const { edge, t, speed, random } = f.pulses
      for (let p = 0; p < edge.length; p++) {
        let along = (t[p] ?? 0) + (reduced ? 0 : dt * (speed[p] ?? 1))
        if (along >= 1) {
          along = 0
          edge[p] = Math.floor(random() * (f.edges.length / 2)) * 2
          speed[p] = 0.6 + random() * 1.2
        }
        t[p] = along
        const a = (f.edges[edge[p] ?? 0] ?? 0) * 3
        const b = (f.edges[(edge[p] ?? 0) + 1] ?? 0) * 3
        for (let axis = 0; axis < 3; axis++) {
          const from = f.current[a + axis] ?? 0
          f.pulsePositions[p * 3 + axis] = from + ((f.current[b + axis] ?? 0) - from) * along
        }
      }
      f.pulsePoints.geometry.getAttribute('position').needsUpdate = true
    }

    // Uniforms.
    const ratio = gl.getPixelRatio()
    const shared = f.materials.shared
    shared.uPointer.value = [m.pointer.x, m.pointer.y]
    shared.uPull.value +=
      ((m.pointer.active && !reduced ? 1 : 0) - shared.uPull.value) * ease(4, dt)
    f.materials.u.time.value = reduced ? 0 : frame.clock.elapsedTime
    f.materials.u.pointSize.value = settings.pointSize * ratio
    f.materials.u.pointFloor.value = settings.floor
    f.materials.u.pointAlpha.value = m.place.alpha
    // Same attenuation as THREE.PointsMaterial at size 0.06.
    f.materials.u.pulseSize.value = (0.08 * size.height * ratio) / 2
  })

  return <primitive object={field.group} />
}

export default function Scene({ tier }: { tier: Tier }) {
  const light = useLightTheme()
  const [reduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const bloom = TIERS[tier].bloom && !light

  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop="never"
      camera={{ fov: 40, position: [0, 0, 9], near: 0.1, far: 100 }}
      gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
      events={undefined}
    >
      <Network tier={tier} reduced={reduced} light={light} />
      {bloom && (
        <Suspense fallback={null}>
          <Glow />
        </Suspense>
      )}
    </Canvas>
  )
}
