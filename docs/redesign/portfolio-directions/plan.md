# Alternate Portfolio Design Plan: four 3D directions, mock first

Drafted 2026-11-13. Refine or rebuild: **rebuild the look** (keep content, product rules, stack, hosting). Owner decisions: each version may bring its own palette and fonts; the winner replaces Signal on `main`.

## Context

The live site ("Signal", `DESIGN.md`) is a dark page with a 3D node field. The owner wants an alternate design with stronger 3D and animation, built as real interactive mockups before any app code, with 3–4 versions to choose from. Every version must obey `PRODUCT.md` and the playbook (`docs/design-playbook.md`): résumé-only facts, who/where/what on the first screen, readable without JS, the 3D has a job, WCAG 2.2 AA, reduced motion, GSAP as the only animation library, no custom cursor, no portrait, no phone number or `NishantResume.pdf`, and the banned patterns (labels above headings, hero metric rows, gradient text, glass cards, matching icon tiles).

## Research (web, 2026-11-13)

What the strongest 2026 portfolios share: one strong 3D idea with a story, DOM text over a fixed canvas, scroll-driven chapters per project, kinetic type with GSAP, restraint and reduced-motion support.

- Awwwards 3D portfolios: Bruno Simon (SOTM Jan 2026), Léo Parpeix 2026, Adcker (Three.js), Shed — https://www.awwwards.com/inspiration_search/winner_category_portfolio/
- Codrops, scroll-driven 3D world (Three.js + GSAP + shaders) — https://tympanus.net/codrops/2026/04/28/more-than-a-portfolio-building-a-scroll-driven-3d-world-with-something-to-say/
- Codrops, cinematic portfolio and render pipeline — https://tympanus.net/codrops/2026/04/14/they-call-me-giulio-the-making-of-a-cinematic-cyberpunk-portfolio/
- Codrops, Swiss layout + WebGL geometry (Corentin Bernadou) — https://tympanus.net/codrops/2026/03/05/inside-corentin-bernadous-portfolio-swiss-inspired-layouts-webgl-geometry-and-thoughtful-motion/
- Codrops, DOM and WebGL sharing one stage (HAOQI.DESIGN) — https://tympanus.net/codrops/2026/08/15/inside-haoqi-design-letting-dom-and-webgl-share-a-retro-futurist-stage/
- 3D portfolio trends 2026 — https://www.svilenkovic.com/3d/3d-portfolio-trends-2026

These are read for ideas only. No version copies a specific site's scene, art or layout.

## The four versions (owner picks one at Gate B)

Each has a job tied to the résumé story: network engineering → full-stack AI tools → team lead.

### A. Stack — "the career is the OSI model"
- **3D:** seven thin stacked plates (Layer 1 Physical → Layer 7 Application) floating in space. Scroll moves the camera up the stack; each section lights its layer. Early network roles sit low, AI tools sit at Application. Projects slide out as a lit tray from their layer.
- **Look:** warm dark. Ground `#120F0D`, ink `#F2EADF`, accent signal orange `#FF6A2B`, second accent sand. Type: Archivo Expanded (display) + Inter Tight (body) + IBM Plex Mono (data).
- **Motion:** camera rise on scroll (ScrollTrigger scrub), plate separation on hover/focus of a project, layer numbers count in mono.
- **Risk:** plates must stay opaque materials in 3D only; no glass cards in the DOM.

### B. Packet — "one packet, every hop"
- **3D:** a low-poly network topology (routers, links) seen from above. A single bright packet travels a spline; the camera follows it hop to hop. Each hop is a section: hero → work (each project a router that opens) → experience (three role routers in sequence) → contact (the packet arrives at an inbox node).
- **Look:** deep navy `#07111F`, ink `#E8F0FF`, accent lime `#C6FF3D`. Type: Space Grotesk (display) + Hanken Grotesk + JetBrains Mono.
- **Motion:** camera flight along a CatmullRom curve tied to scroll, packet trail shader, route labels typed in mono.
- **Risk:** camera flight can cause motion sickness; reduced motion swaps to fixed camera per section with cross-fades.

### C. Blueprint — Swiss grid, one wireframe solid
- **3D:** one wireframe object (light ink lines) that rebuilds itself per section: a globe of links (hero), each project's shape, a timeline extrusion (experience), a lattice (skills). Lines draw on with a dash-offset shader.
- **Look:** light-first. Paper `#F3F1EA`, ink `#141414`, accent international orange `#FF4F00`; dark theme = graphite `#151515` with the same orange. Type: Inter Display tight 800 + Inter + JetBrains Mono, on a strict 12-column grid with hairline rules.
- **Motion:** large kinetic headline set in the grid (GSAP SplitText line masks), sticky project columns, line-draw morphs.
- **Risk:** least spectacular; lightest bundle; best Lighthouse odds.

### D. Workbench — a desk in a dark studio
- **3D:** a small, stylized low-poly desk scene built from primitives (no imported model): monitor, switch with blinking port LEDs, notebook, rack shelf. Scroll orbits the camera; each object is a section (monitor = selected work, rack = experience, notebook = skills, switch port lights = contact). Objects are focusable via the DOM list, not by clicking the canvas.
- **Look:** dark teal `#0C1517`, ink `#EAF4F2`, accent mint `#5CF2C7`, second accent warm lamp `#FFC46B`. Type: Bricolage Grotesque + Hanken Grotesk + JetBrains Mono.
- **Motion:** camera orbit stops at each object (GSAP timeline per section), lamp light warms on contact, monitor screen shows the project title as a render texture.
- **Risk:** heaviest scene; must hold the 260 KB 3D budget with primitives only; the "room" genre is common, so keep it original and minimal.

## Rules every version follows (checked in every mock)

- First screen: "Nishant Sharma", "Technical Team Lead", employer, and the résumé + email buttons, all real HTML from `content/site.ts`.
- One filled accent button per view; no gradient text; no glass/blur cards; no hero metric row; no labels above headings; no icon tiles.
- Canvas `aria-hidden`, pointer-events none; all actions in DOM. Visible 2px focus ring.
- Contrast ≥ 4.5:1 body, ≥ 3:1 large text, in both themes (light + dark each).
- Reduced motion: no camera flight/scrub; still frame per section. No JS: full content, still image or CSS glow.
- Tiers kept from `app/field/tier.ts`: high / low (phones) / off (never loads 3D).
- Budgets kept: 3D chunk < 260 KB gzip, phone LCP < 2.5 s, 60 fps desktop / 30+ fps phone, DPR ≤ 1.5.
- Stack kept: Next.js 16 static export, R3F, GSAP + ScrollTrigger + Lenis. No Motion, Spline or second kit (choosing-ui-resources: Spline and Motion-based kits skipped; GSAP SplitText picked; Haikei SVG for any still fallback).

## Steps (one owner gate each)

**Gate A — research and concepts (this plan).** Owner approves the four directions or swaps one.

**Stage M — four real mockups (no app code).**
- Create `docs/redesign/alt/` with `a-stack/mock.html`, `b-packet/mock.html`, `c-blueprint/mock.html`, `d-workbench/mock.html`, plus `index.html` that links all four side by side.
- Each mock is a self-contained HTML file: three.js + GSAP + ScrollTrigger from cdnjs (pinned versions matching `package.json`: three 0.187, gsap 3.15), real copy pasted from `content/site.ts` (never the phone number), live 3D hero, one scroll section (selected work) and the contact block, theme switch, a "reduced motion" toggle, and every optional extra shown so it can be refused.
- Pattern to follow: `docs/redesign/signal/hero-mock.html` (the Signal mock that got approved).
- Check each mock with the built-in browser at 390, 768, 1280 px, both themes, reduced motion; screenshot each; record contrast numbers.
- Publish `index.html` + mocks as one private Artifact so the owner can open them on a phone.

**Gate B — owner picks one version** (or asks for a mix). Record the choice under Decisions.

**Stages 4–5 — budgets and sign-off.** Write `docs/redesign/<name>-plan.md` from the playbook template; rewrite `DESIGN.md` for the winner; update `PRODUCT.md` brand commitments (palette line). Gate: owner approves.

**Stages 6–12 — build on branch `feat/<name>-redesign`, following `docs/design-playbook.md`:**
- 7 Content: reuse `content/site.ts` and its tests as-is; add a field to `projects` only if the new 3D needs it (e.g. layer number or hop id).
- 8 Static page: restyle `app/components/*` (Hero, Work, Experience, Skills, Contact, Header, Footer, ThemeToggle) and tokens in `app/globals.css`, fonts in `app/fonts.ts`. No motion.
- 9 Motion: adapt `app/motion/startMotion.ts` and `app/motion/scrollState.ts` (reuse the one clock, Lenis, focus handling).
- 10 3D: replace `app/field/Scene.tsx` and `app/field/shapes.ts` with the winner's scene; keep `app/field/tier.ts`, `app/components/Field.tsx` loading, `Glow.tsx` fallback, `compileAsync`, hidden-tab pause.
- 11 Checks and 12 Ship as in the playbook. One commit per stage; gate after each.

## Verification

- Mocks: built-in browser at 390/768/1280, both themes, reduced motion on; console clean; FPS spot check via `performance.now()` frame sampling.
- Build: `npm run lint`, `npm run build`, `npm run typecheck`, `npm test` (content + private-data test), `npm run e2e`.
- Bundle: 3D chunk gzip size against 260 KB; Lighthouse mobile and desktop; report any missed budget as a known gap.
- Live: after merge, confirm `iamnishant14.vercel.app` serves the new build.

## Decisions (2026-11-13)

- Each version may use its own palette and fonts; product rules unchanged.
- The winner replaces Signal on `main`; Signal stays in git history.

## Stage M status (2026-11-13)

Mocks are in `docs/redesign/alt/`, and `index.html` compares them.

Contrast (WCAG, against the page background):

| Version | Theme | Ink | Muted | Accent text | Button label |
|---|---|---|---|---|---|
| A Stack | dark | 16.0 | 8.6 | 6.7 | 6.8 |
| A Stack | light | 16.2 | 7.3 | 5.7 | 6.8 |
| B Packet | dark | 16.5 | 8.9 | 16.0 | 15.9 |
| B Packet | light | 17.0 | 7.1 | 6.3 | 15.9 |
| C Blueprint | light | 16.3 | 6.9 | 5.2 | 5.6 |
| C Blueprint | dark | 15.3 | 7.3 | 6.4 | 5.6 |
| D Workbench | dark | 16.5 | 8.4 | 13.2 | 13.2 |
| D Workbench | light | 15.5 | 6.2 | 4.7 | 13.2 |

- In the light themes of B and D, the lime and mint button fills sit at 1.1:1 and 1.3:1 against the page. Both mocks add a 1px ink outline to those buttons so the button shape still reads.
- Mock links to `/resume.pdf` and `../index.html` do not resolve when a mock is opened as a single file.

## Round 2 (2026-11-13)

The owner kept A Stack, B Packet and D Workbench and asked for five more. C Blueprint is off the index; its file stays in `docs/redesign/alt/c-blueprint/` in case it is wanted later.

The new mocks share one template. `docs/redesign/alt/_src/build.py` joins `content.html`, `base.css`, `pre.js` and `post.js` with each version's own CSS and scene script, and writes `<slug>/mock.html`. Run `python3 docs/redesign/alt/_src/build.py [slug]` after any edit.

| Version | Idea | 3D | Type | First theme |
|---|---|---|---|---|
| E Terrain | a contour map that reshapes itself | One shader plane drawn as contour lines; each stop blends to a new landform (crater ring, terraces, a row of keys) | Fraunces, Instrument Sans, IBM Plex Mono | light |
| F Fiber | light pulses through a cable bundle | 40 instanced tube strands (22 on phones); stops spread, pinch or wave the bundle | Syne, DM Sans, DM Mono | dark |
| G Terminal | an amber CRT that types the résumé | A monitor built from boxes; its curved screen is a canvas texture that types one command per stop | IBM Plex Mono, IBM Plex Sans | dark |
| H Blocks | an isometric city | 81 instanced boxes under an orthographic camera; each stop rebuilds the skyline; shadows off on phones | Gabarito, Figtree, JetBrains Mono | light |
| I Monument | one glyph, lit in red | One extruded glyph per stop (NS, 01–05, 8+, { }, @) that flips between stops | Anton, Manrope, JetBrains Mono | dark |

Contrast (WCAG, against the page background; button label against its fill):

| Version | Theme | Ink | Muted | Accent text | Button label |
|---|---|---|---|---|---|
| E Terrain | light | 14.5 | 6.3 | 5.7 | 6.9 |
| E Terrain | dark | 15.2 | 7.0 | 7.6 | 7.6 |
| F Fiber | dark | 17.1 | 8.5 | 8.5 | 8.3 |
| F Fiber | light | 15.8 | 6.7 | 5.3 | 8.3 |
| G Terminal | dark | 16.6 | 9.0 | 10.7 | 10.1 |
| G Terminal | light | 15.0 | 6.5 | 5.1 | 10.1 |
| H Blocks | light | 14.4 | 6.2 | 6.1 | 7.1 |
| H Blocks | dark | 15.7 | 7.9 | 8.0 | 8.0 |
| I Monument | dark | 17.3 | 7.9 | 5.7 | 5.7 |
| I Monument | light | 16.0 | 6.7 | 5.1 | 5.7 |

- F, G and I use a bright button fill in the light theme, so those buttons get a 1px ink outline.
- G's screen text and I's glyphs are decoration on an `aria-hidden` canvas. Every fact they show is also in the page.
- I loads `helvetiker_bold.typeface.json` (62 KB) from the three.js r187 tag on jsdelivr; the npm package does not ship the fonts folder. A real build would bundle a subset of the needed glyphs.
- `pre.js` now declares `camera` with `let`, so H can swap in an orthographic camera.

Sources for round 2 (ideas only, nothing copied):

- Codrops, scroll-driven 3D world — https://tympanus.net/codrops/2026/04/28/more-than-a-portfolio-building-a-scroll-driven-3d-world-with-something-to-say/
- Codrops, DOM and WebGL on one retro stage — https://tympanus.net/codrops/2026/08/15/inside-haoqi-design-letting-dom-and-webgl-share-a-retro-futurist-stage/
- Codrops, Swiss layout + WebGL geometry — https://tympanus.net/codrops/2026/03/05/inside-corentin-bernadous-portfolio-swiss-inspired-layouts-webgl-geometry-and-thoughtful-motion/
- Awwwards portfolio winners — https://www.awwwards.com/inspiration_search/winner_category_portfolio/
