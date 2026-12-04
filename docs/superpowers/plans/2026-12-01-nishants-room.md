# Nishant's Room (web layer v1) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Signal page (on branch `feat/nishants-room` only) with a scroll-scrubbed pre-rendered room, five HTML station overlays, a controller jump device and a plain-text version of all content, running on placeholder frames until the real renders land.

**Architecture:** Pure modules in `lib/` hold all math (content views, scroll track, frames, cover-fit projection). A lazily loaded `app/room/startRoom.ts` (beside the existing `app/motion/startMotion.ts`, same Lenis and GSAP ticker) draws frames on a canvas, positions overlays with `matrix3d` and toggles the active station straight on the DOM, so React never re-renders on scroll. Overlays and the plain version are server-rendered HTML from `content/site.ts`.

**Tech Stack:** Next.js 16 static export, React 19, TypeScript strict, Tailwind 4, GSAP 3 ScrollTrigger, Lenis, Jest 30 (node env), Playwright, `sharp` (placeholder script only).

**Spec:** `docs/superpowers/specs/2026-12-01-nishants-room-design.md`. Also read `AGENTS.md`, `DESIGN.md`, `PRODUCT.md`, `docs/redesign/room-plan.md`. Next.js 16 differs from training data: check `node_modules/next/dist/docs/` before using a Next API.

## Global Constraints

- Every content string comes from `content/site.ts`. No new content file, no invented claims. NetGenie never appears.
- Never publish the phone number or `NishantResume.pdf`. Résumé link is `person.resume.href` (`/resume.pdf`) with `download={person.resume.downloadName}`.
- No server code, no form, no analytics. Contact is `mailto:${person.email}` plus `person.social`.
- GSAP + ScrollTrigger + Lenis only. No new animation or UI library.
- Jest tests live in `__tests__/**/*.test.ts` (node env, no DOM). Behaviour tests are Playwright in `e2e/`.
- Budgets: first view under 3 s on 4G; under 5 MB loaded before the first scroll or tap; streamed frames capped at 10 MB per orientation; Lighthouse mobile performance 85 or more.
- Portrait frame set only when `height > width && width <= 900`.
- Overlay text never projects below 14 px. Overlays outside their hold are `inert`.
- Jumps: Lenis `scrollTo`, about 1.2 s, focus moves into the overlay when the scroll ends. Reduced motion: no Lenis, no scrub, instant jumps, only station frames load.
- Keys `1`–`4` = △ ○ □ ✕, ignored while focus is in `input`, `textarea`, `select` or a `contenteditable` element, and when a modifier key is held.
- Controller: no Sony branding; buttons ≥ 44 px; text labels "Experience", "Projects", "Skills", "Contact", "Download résumé".
- Visible focus ring (2px cyan, 3px offset) on every control. Canvas `aria-hidden`.
- One commit per task, message ends with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Push `feat/nishants-room` after each task from Task 4 on (Vercel preview). Never merge to `main`.
- Stop after each task and wait for Nishant's go (room-plan rule).

## Review Focus

1. **Fast scroll or a jump onto frames not loaded yet:** the canvas shows the nearest loaded frame, never blank. Pinned in Task 2 (`nearestLoaded`) and Task 8 (Playwright jump right after load).
2. **Resize or rotate mid-visit:** the frame set switches at the 900 px rule and overlays re-project onto their quads. Pinned in Task 8 (viewport change test).
3. **Old links from applications (`/#experience`, `/#contact`):** land on the plain-version section with that id. Pinned in Task 8.
4. **Typing with a digit key:** no jump while focus is in a text field. Pinned in Task 5.
5. **A real-render manifest that is wrong** (station frames not rising, quad outside the frame, missing frame files): the build's tests fail before deploy. Pinned in Task 4 (`validateManifest` run against `public/room/manifest.json` and the files on disk).

---

### Task 1: Room content views

**Files:**

- Create: `lib/room-content.ts`
- Test: `__tests__/room-content.test.ts`

**Interfaces:**

- Consumes: `roles`, `projects` from `@/content/site`.
- Produces:
  - `type Episode = { number: number; metric?: string; text: string }`
  - `type Season = { number: number; title: string; period: string; summary: string; episodes: Episode[] }`
  - `function seasons(): Season[]` (oldest role first; `roles` is newest first)
  - `type Message = { offset: number; project: Project }`
  - `type Topic = { name: string; messages: Message[] }`
  - `function topics(): Topic[]` (topic name = slug of the part of `kind` before `·`; topics in first-appearance order; offsets from 0 per topic in content order)

- [ ] **Step 1: Write the failing test**

```ts
import { projects, roles } from '@/content/site'
import { seasons, topics } from '@/lib/room-content'

describe('seasons', () => {
  it('runs oldest role first, numbered from 1', () => {
    expect(seasons().map((s) => [s.number, s.title])).toEqual([
      [1, 'Software Engineer II'],
      [2, 'Associate'],
      [3, 'Technical Team Lead'],
    ])
  })
  it('turns every highlight into one episode, in order', () => {
    for (const s of seasons()) {
      const role = roles.find((r) => r.title === s.title)!
      expect(s.episodes.map((e) => e.text)).toEqual(role.highlights.map((h) => h.text))
      expect(s.episodes.map((e) => e.number)).toEqual(role.highlights.map((_, i) => i + 1))
    }
  })
})

describe('topics', () => {
  it('names topics from the project kind', () => {
    expect(topics().map((t) => t.name)).toEqual(['personal-project', 'jpmorgan-chase-co', 'android-app'])
  })
  it('holds every project exactly once, offsets from 0 per topic', () => {
    const ids = topics().flatMap((t) => t.messages.map((m) => m.project.id))
    expect(ids.sort()).toEqual(projects.map((p) => p.id).sort())
    for (const t of topics()) expect(t.messages.map((m) => m.offset)).toEqual(t.messages.map((_, i) => i))
  })
  it('never mentions NetGenie', () => {
    expect(JSON.stringify(topics())).not.toMatch(/netgenie/i)
  })
})
```

- [ ] **Step 2: Run it, expect FAIL** — `npx jest __tests__/room-content.test.ts` → "Cannot find module '@/lib/room-content'".
- [ ] **Step 3: Implement `seasons()` and `topics()` in `lib/room-content.ts`** — slug: lower-case, non-alphanumerics to `-`, trim dashes.
- [ ] **Step 4: Run it, expect PASS**, then `npm run typecheck && npm run lint`.
- [ ] **Step 5: Commit** — `feat(room): derive seasons and topics from content`.

---

### Task 2: Frames, manifest types and the scroll track

**Files:**

- Create: `lib/frames.ts`, `lib/stations.ts`
- Test: `__tests__/frames.test.ts`, `__tests__/stations.test.ts`

**Interfaces:**

- Produces in `lib/frames.ts`:
  - `type Orientation = 'landscape' | 'portrait'`
  - `type Point = [number, number]`; `type Quad = [Point, Point, Point, Point]` (clockwise from top-left, frame pixels)
  - `type StationId = 'couch' | 'tv' | 'monitor' | 'whiteboard' | 'door'`
  - `type FrameSet = { width: number; height: number; count: number }`
  - `type ManifestStation = { id: StationId; frame: Record<Orientation, number>; quad: Record<Orientation, Quad> }`
  - `type Credit = { title: string; author: string; license: string; url: string }`
  - `type Manifest = Record<Orientation, FrameSet> & { stations: ManifestStation[]; credits: Credit[] }`
  - `function pickOrientation(width: number, height: number): Orientation`
  - `function frameUrl(o: Orientation, index: number): string` → `/room/${o}/${4-digit index}.webp`
  - `function loadOrder(stationFrames: number[], count: number, stationsOnly: boolean): number[]`
  - `function nearestLoaded(index: number, loaded: ReadonlySet<number>): number | null`
  - `function validateManifest(m: Manifest): string[]` (empty = valid)
- Produces in `lib/stations.ts`:
  - `const STATIONS: readonly StationId[] = ['couch', 'tv', 'monitor', 'whiteboard', 'door']`
  - `type Track = { hold: number; transition: number }`; `const TRACK: Track` (builder picks values)
  - `function trackLength(track: Track, n: number): number` → `n * hold + (n - 1) * transition` (in viewport heights)
  - `function frameAt(progress: number, stationFrames: number[], track: Track): { frame: number; station: number | null; fade: number }` (`station` set only inside a hold; `fade` 1 in a hold, 0 mid-transition)
  - `function progressFor(station: number, n: number, track: Track): number` (middle of that hold)
  - `function nearestStation(progress: number, n: number, track: Track): number`

- [ ] **Step 1: Write the failing tests.** Key assertions (`track = { hold: 1, transition: 1 }`, five stations at frames `[0, 24, 48, 72, 96]`, total 9 units):

```ts
expect(pickOrientation(390, 844)).toBe('portrait')
expect(pickOrientation(800, 1000)).toBe('portrait')
expect(pickOrientation(1000, 1200)).toBe('landscape') // narrow desktop window
expect(pickOrientation(1280, 800)).toBe('landscape')
expect(frameUrl('portrait', 7)).toBe('/room/portrait/0007.webp')

expect(loadOrder([0, 2, 4], 6, false)).toEqual([0, 2, 4, 1, 3, 5])
expect(loadOrder([0, 2, 4], 6, true)).toEqual([0, 2, 4])
expect(nearestLoaded(5, new Set([2, 7]))).toBe(7)
expect(nearestLoaded(4, new Set([2, 6]))).toBe(2) // tie goes to the lower frame
expect(nearestLoaded(4, new Set())).toBeNull()

expect(frameAt(0.5 / 9, F, T)).toEqual({ frame: 0, station: 0, fade: 1 })
expect(frameAt(1.5 / 9, F, T)).toEqual({ frame: 12, station: null, fade: 0 })
expect(frameAt(-1, F, T).frame).toBe(0)
expect(frameAt(2, F, T)).toEqual({ frame: 96, station: 4, fade: 1 })
expect(progressFor(2, 5, T)).toBeCloseTo(4.5 / 9)
expect(nearestStation(1.4 / 9, 5, T)).toBe(0)
expect(nearestStation(1.6 / 9, 5, T)).toBe(1)
```

`validateManifest` tests: a valid fixture returns `[]`; each of these returns one error naming the station: frames not strictly rising, a frame `>= count`, a quad corner outside `0..width`/`0..height`, a station id out of `STATIONS` order, wrong number of stations.

- [ ] **Step 2: Run, expect FAIL** — `npx jest __tests__/frames.test.ts __tests__/stations.test.ts`.
- [ ] **Step 3: Implement both modules.** `fade` ramps linearly over the first and last 15% of each transition (0 in the middle 70%); exact ramp is the builder's call as long as the asserted points hold.
- [ ] **Step 4: Run, expect PASS**; typecheck and lint.
- [ ] **Step 5: Commit** — `feat(room): add frame and scroll track math`.

---

### Task 3: Cover-fit overlay projection

**Files:**

- Create: `lib/overlay.ts`
- Test: `__tests__/overlay.test.ts`

**Interfaces:**

- Consumes: `Point`, `Quad` from `lib/frames.ts`.
- Produces:
  - `type Cover = { scale: number; x: number; y: number }`
  - `function coverFit(frameW: number, frameH: number, viewW: number, viewH: number): Cover` (fills the view, centred, crops overflow)
  - `function projectQuad(q: Quad, c: Cover): Quad`
  - `function quadMatrix(boxW: number, boxH: number, q: Quad): number[]` (16 numbers, column-major, CSS `matrix3d` order, maps box corners `(0,0) (w,0) (w,h) (0,h)` onto `q`)
  - `function toMatrix3d(m: number[]): string` → `matrix3d(a, b, …)`
  - `function applyMatrix(m: number[], x: number, y: number): Point` (homogeneous divide; used by tests and Task 8)
  - `function minTextScale(boxW: number, boxH: number, q: Quad): number` (shortest projected edge ÷ matching box edge)

- [ ] **Step 1: Write the failing test.**

```ts
expect(coverFit(1920, 1080, 1920, 1080)).toEqual({ scale: 1, x: 0, y: 0 })
expect(coverFit(1920, 1080, 960, 1080)).toEqual({ scale: 1, x: -480, y: 0 }) // taller view crops sides
expect(coverFit(1080, 1920, 1080, 960)).toEqual({ scale: 1, x: 0, y: -480 }) // wider view crops top/bottom
const q: Quad = [[100, 50], [500, 80], [480, 400], [120, 360]]
const m = quadMatrix(800, 600, q)
const corners: Point[] = [[0, 0], [800, 0], [800, 600], [0, 600]]
corners.forEach((c, i) => {
  const [x, y] = applyMatrix(m, ...c)
  expect(Math.abs(x - q[i][0])).toBeLessThan(0.5)
  expect(Math.abs(y - q[i][1])).toBeLessThan(0.5)
})
expect(toMatrix3d(m)).toMatch(/^matrix3d\((-?[\d.e-]+, ){15}-?[\d.e-]+\)$/)
expect(minTextScale(400, 300, [[0, 0], [200, 0], [200, 150], [0, 150]])).toBeCloseTo(0.5)
```

- [ ] **Step 2: Run, expect FAIL.**
- [ ] **Step 3: Implement.** `quadMatrix`: compute the unit-square-to-quad projective map (Heckbert's closed form), pre-scale by `1/boxW, 1/boxH`, embed the 3×3 in a 4×4 as `[a, b, 0, g, c, d, 0, h, 0, 0, 1, 0, e, f, 0, 1]` (column-major, with `g, h` the perspective terms). Overlay elements use `transform-origin: 0 0`.
- [ ] **Step 4: Run, expect PASS**; typecheck and lint.
- [ ] **Step 5: Commit** — `feat(room): add cover-fit quad projection`.

---

### Task 4: Placeholder frames, manifest check and the scrubbed canvas

**Files:**

- Create: `scripts/placeholder-frames.mjs`, `public/room/manifest.json` (generated), `public/room/{landscape,portrait}/*.webp` (generated), `__tests__/manifest.test.ts`, `app/room/Room.tsx`, `app/room/startRoom.ts`
- Modify: `package.json` (add `"frames:placeholder": "node scripts/placeholder-frames.mjs"`; add `sharp` to `devDependencies` at the installed version), `app/motion/startMotion.ts` (store the Lenis instance), `app/motion/scrollState.ts` (add `lenis: null as Lenis | null`), `app/page.tsx` (mount `<Room />` above the existing sections for now)

**Interfaces:**

- Consumes: everything in Tasks 2 and 3.
- Produces:
  - `<Room />` (client component): a `#room` scroll track whose height is `100vh` in server HTML and `trackLength × 100vh` once `startRoom` runs; inside it a sticky full-viewport stage with `<img class="room-first">` (frame 0 of the orientation picked by a `<picture>` media query matching the 900 px rule, `fetchpriority="high"`), a `<canvas aria-hidden="true">` and a `[data-overlays]` layer. It loads `startRoom` after hydration like `Motion.tsx` does.
  - `startRoom(): () => void` — picks orientation, loads frames in `loadOrder` (stations only when `matchMedia('(prefers-reduced-motion: reduce)')` or `navigator.connection?.saveData`), draws with `coverFit` at DPR ≤ 2, drives `frameAt` from a ScrollTrigger on `#room` (scrub, on the shared GSAP ticker), sets `data-room="live"` on `<html>` after the first canvas draw, and for each `[data-station="<id>"]` element sets `style.transform = toMatrix3d(quadMatrix(box, projectQuad(quad, cover)))`, `inert` outside its hold, `data-active` in its hold, `style.opacity = fade`, and `data-compact` when `16 * minTextScale(...) < 14`. Re-runs layout on resize and when `pickOrientation` changes.
  - `jumpTo(station: number): void` exported from `app/room/startRoom.ts` for Task 5 (uses `scrollState.lenis.scrollTo(target, { duration: 1.2, onComplete })` or `window.scrollTo` with `behavior: 'instant'` under reduced motion, then focuses `[data-station] [data-focus]`).
  - Placeholder script output: 1920×1080 and 1080×1920 WebP, 97 frames each (stations at `0, 24, 48, 72, 96`), each showing its frame number and the nearest station name on a dark gradient, plus a manifest with hand-placed quads (couch lower-left, TV centre, monitor right, whiteboard left wall, door right edge) and `credits: []`.

- [ ] **Step 1: Write the failing manifest test** (`__tests__/manifest.test.ts`): reads `public/room/manifest.json`, expects `validateManifest(m)` to equal `[]`, and for both orientations expects every file `frameUrl(o, i)` for `i < count` to exist under `public/`. Add a size test: sum of station frames plus frames `0..stationFrames[1]` for each orientation under 4.5 MB; all frames of one orientation under 10 MB.
- [ ] **Step 2: Run, expect FAIL** (no manifest).
- [ ] **Step 3: Write `scripts/placeholder-frames.mjs`** (SVG string per frame rendered with `sharp(...).webp({ quality: 60 })`) and run `npm run frames:placeholder`.
- [ ] **Step 4: Run the manifest test, expect PASS.**
- [ ] **Step 5: Build `Room.tsx` and `startRoom.ts`; mount in `app/page.tsx`.** Under reduced motion, the track gets `scroll-snap-type: y proximity` snap points at each `progressFor` position.
- [ ] **Step 6: Verify** — `npm run build && npx serve out`, check in the browser pane at 1280×800 and 390×844: frames scrub with scroll, the placeholder number matches the scroll position, no console errors. Full suite: `npm test && npm run typecheck && npm run lint`.
- [ ] **Step 7: Commit and push** — `feat(room): scrub placeholder frames on scroll`; `git push -u origin feat/nishants-room`; report the branch's Vercel preview URL (Vercel MCP `list_deployments`).

---

### Task 5: Controller

**Files:**

- Create: `app/room/Controller.tsx`, `app/room/keys.ts`
- Test: `__tests__/keys.test.ts`, `e2e/room.spec.ts` (new, controller cases)
- Modify: `app/page.tsx` (mount `<Controller />`)

**Interfaces:**

- Consumes: `jumpTo(station)` from `app/room/startRoom.ts` (loaded lazily), `person.resume`.
- Produces:
  - `function stationForKey(key: string, target: { tagName: string; isContentEditable: boolean } | null, modifier: boolean): number | null` in `app/room/keys.ts` → `'1'→1, '2'→2, '3'→3, '4'→4`, else `null`.
  - `<Controller />`: fixed bottom-right inline SVG controller (generic shape, no brand marks), △ ○ □ ✕ as real `<button type="button" aria-label="Experience">` etc. → stations 1–4, hidden under `html:not([data-room="live"])` (no JS means no jumps; the plain version is the path), Options as `<a href="/resume.pdf" download="Nishant_Sharma_Resume.pdf">` with label "Download résumé". Global `keydown` listener using `stationForKey`.

- [ ] **Step 1: Write the failing Jest test:** `stationForKey('2', {tagName:'BODY',isContentEditable:false}, false)` → `2`; `'2'` with `INPUT`, `TEXTAREA`, `SELECT` or `isContentEditable: true` → `null`; `'2'` with `modifier: true` → `null`; `'5'` → `null`; `'0'` → `null`.
- [ ] **Step 2: Run, expect FAIL.** **Step 3: Implement `keys.ts`.** **Step 4: Run, expect PASS.**
- [ ] **Step 5: Write the failing Playwright cases** in `e2e/room.spec.ts` (phone 390×844 and desktop 1280×800): pressing `3` scrolls until the whiteboard overlay has `data-active` and focus is inside it; clicking the "Projects" button does the same for the monitor; injecting `<input>` and typing `4` keeps `scrollY` unchanged; the "Download résumé" link has `href="/resume.pdf"` and the `download` attribute; every controller button's bounding box is at least 44×44.
- [ ] **Step 6: Build `Controller.tsx`, mount it, `npm run build && npx playwright test e2e/room.spec.ts`, expect PASS.**
- [ ] **Step 7: Commit and push** — `feat(room): add controller jump device`.

---

### Task 6: Station overlays and the plain version

**Files:**

- Create: `app/room/stations/Couch.tsx`, `Tv.tsx`, `Monitor.tsx`, `Whiteboard.tsx`, `Door.tsx` (Door shows a placeholder button until Task 7), `app/room/Overlay.tsx`, `app/components/PlainVersion.tsx`, `app/components/Intro.tsx`
- Modify: `app/room/Room.tsx` (render the five overlays in `[data-overlays]`), `app/page.tsx`, `app/globals.css`

**Interfaces:**

- Consumes: `seasons()`, `topics()` (Task 1), `skillGroups`, `person`; existing `Work`, `Experience`, `Skills`, `Contact` components.
- Produces:
  - `<Overlay station="tv" boxWidth={800} boxHeight={450} label="Seasons">children</Overlay>` — renders `<section data-station="tv" inert aria-labelledby=…>` at the box size with `transform-origin: 0 0`, the first focusable child marked `data-focus`. When `data-compact` is set (Task 4 sets it), it shows only a `label` button that opens the children in a native `<dialog>` full-width panel.
  - Couch: the page's only `h1` (`person.firstName` + `person.lastName`), `person.roleLine`, `person.lede`, résumé button. Without JS (`html:not([data-room="live"])`) the couch overlay shows in normal flow bottom-left over the first frame; the other overlays are hidden.
  - TV: title card, then one `<details>` per season ("Season N · title · period"), episodes as an ordered list ("Ep. N", metric, text). Original styling inside the screen only.
  - Monitor: per topic a heading (`topic.name`), each message a `<details>` whose summary is `offset N · project.title`; open = consumed, showing description, outcome, stack.
  - Whiteboard: `skillGroups` as headed lists.
  - `<PlainVersion />`: `<section id="plain" aria-labelledby="plain-title">` with heading "Plain version", then `<Intro />` (summary, yearsLine, location), `<Work />`, `<Experience />` (with `earlierRoles`), `<Skills />`, `<Contact />`, plus `education`, `languages` and `recognition` wherever the existing components do not already show them — keeping their ids `#work`, `#experience`, `#skills`, `#contact`. Overlay ids are prefixed `room-` so none collide.
  - Skip link text "Skip to plain version", `href="#plain"`.

- [ ] **Step 1: Write the failing Playwright cases** in `e2e/room.spec.ts`: exactly one `h1`, text "Nishant Sharma"; with JavaScript disabled (`test.use({ javaScriptEnabled: false })`) every role title (including `earlierRoles`), every project title, every skill, the education entry, each language and each recognition item appears in `#plain`, the couch `h1` is visible, and no other overlay is visible; at the TV hold, opening "Season 3" shows every highlight of the Technical Team Lead role; at the monitor hold, opening a message shows that project's outcome; overlays not active have the `inert` attribute; no duplicate ids on the page.
- [ ] **Step 2: Run, expect FAIL.**
- [ ] **Step 3: Build the overlays, `PlainVersion`, `Intro`; wire them in.** Styles use `DESIGN.md` tokens; compact panel styles meet the 14 px floor.
- [ ] **Step 4: Run Playwright, Jest, typecheck, lint; expect PASS.**
- [ ] **Step 5: Commit and push** — `feat(room): add station overlays and plain version`. Update `DESIGN.md` if any look decision changed.

---

### Task 7: Shuttle contact

**Files:**

- Modify: `app/room/stations/Door.tsx`, `app/globals.css`
- Test: `e2e/room.spec.ts`

**Interfaces:**

- Consumes: `person.email`, `person.social`.
- Produces: a "Hit the shuttle to email me" link (`href="mailto:${person.email}"`) styled as the shuttle, with a short hit animation on activation only when motion is allowed (CSS, 300 ms, no bounce easing), plus LinkedIn and GitHub links from `person.social` (`rel="noopener"`, `target="_blank"`).

- [ ] **Step 1: Write the failing Playwright case:** at the door hold, the shuttle link's `href` is `mailto:` + the email from `content/site.ts`; LinkedIn and GitHub hrefs match `person.social`; no `<form>` exists on the page.
- [ ] **Step 2: Run, expect FAIL.** **Step 3: Implement.** **Step 4: Run, expect PASS.**
- [ ] **Step 5: Commit and push** — `feat(room): add shuttle contact`.

---

### Task 8: Assemble, clean up and check

**Files:**

- Modify: `app/page.tsx` (skip link, `<Room />`, `<Controller />`, `<PlainVersion />`, `<Footer />` with credits, `<Motion />`), `app/components/Footer.tsx` (list `manifest.credits` when non-empty), `app/motion/startMotion.ts` (remove field tracking, name intro and magnetic buttons; keep Lenis, smooth in-page links and title reveals for the plain version), `app/layout.tsx` + `app/globals.css` (remove the `data-motion` hero-hold flag and `[data-field]` rules; keep the theme part of the inline script), `e2e/smoke.spec.ts` (sections now inside `#plain`), `PRODUCT.md`/`DESIGN.md`/`docs/redesign/room-plan.md` if anything drifted
- Delete: `app/components/Hero.tsx`, `app/components/Header.tsx`. Keep `app/components/Field.tsx` and `app/field/` (unused, for v2) and make sure they are no longer imported.
- Test: `e2e/room.spec.ts`, `e2e/smoke.spec.ts`

- [ ] **Step 1: Write the failing Review Focus cases** in `e2e/room.spec.ts`: (a) load, immediately press `4`, then every canvas pixel sample at three points is non-transparent; (b) at 1280×800 on the TV hold, resize to 390×844, the `<img>`/canvas source switches to `/room/portrait/`, and the TV overlay's corners (via `getBoundingClientRect`) sit within 2 px of the projected quad's bounding box; (c) `goto('/#experience')` and `goto('/#contact')` put those sections in the viewport; (d) with `reducedMotion: 'reduce'`, pressing `2` reaches the monitor hold in under 100 ms and only station frames were requested (check network requests for `/room/`); (e) no horizontal scroll, no console errors at 390 and 1280.
- [ ] **Step 2: Run, expect FAIL where the assembly is missing.**
- [ ] **Step 3: Assemble and clean up** as listed under Files.
- [ ] **Step 4: Full check** — `npm test && npm run typecheck && npm run lint && npm run format:check && npm run build && npm run e2e`, all PASS. `__tests__/build-leaks.test.ts` must pass on the new `out/`.
- [ ] **Step 5: Lighthouse** — `npx lighthouse http://localhost:4320 --preset=perf --form-factor=mobile --only-categories=performance --quiet` on the served `out/`; record the score (must be ≥ 85) and the bytes loaded before interaction (must be < 5 MB) in `docs/redesign/room-plan.md`.
- [ ] **Step 6: Commit and push** — `feat(room): assemble the room page`; report the preview URL, the Lighthouse score and any gaps. Do not open or merge a PR into `main` without Nishant's approval.
