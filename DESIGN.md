# DESIGN.md: Signal

Written from the hero mock (`docs/redesign/signal/hero-mock.html`, 2026-11-12). PRODUCT.md owns the content truth; this file owns the look. Tokens live in `app/globals.css` (`@theme`); fonts load through `next/font/google` in `app/fonts.ts`.

## World

A dark field of network nodes joined by faint links, with bright pulses moving along them. It shows the path from network engineering to full-stack AI tools without words. The field is the only decoration. Everything else is type, space and two accent colours.

## Colour

Strategy: restrained. Near-black ground, light ink, and one accent pair that lives mostly in the 3D field.

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0B0B0F` | Page ground and canvas clear colour |
| `--bg-raised` | `#14141B` | Raised surfaces (cards, menus) |
| `--ink` | `#ECEDF3` | Headings and body text |
| `--ink-muted` | `#A3A5B8` | Secondary text, nav links (about 8:1 on `--bg`) |
| `--line` | `#26262F` | Borders and dividers |
| `--cyan` | `#3FE0FF` | Primary button fill, top of the field |
| `--violet` | `#8B6CFF` | Selection, hover borders, bottom of the field |
| `--accent` | `#3FE0FF` | Accent used as text: links, metrics, timeline dots, focus ring |
| `--on-accent` | `#06121A` | Text on a cyan button |

Rules:
- The cyan-to-violet blend appears only in the field (vertex colours by height). Never as gradient text or gradient buttons.
- Cyan is the single call-to-action colour. One filled cyan button per view.

### Light theme

The light theme follows `prefers-color-scheme: light` unless `data-theme="dark"` is set on `<html>`. `data-theme="light"` forces it. The theme switch in the header sets `data-theme` and saves the choice in `localStorage` (`theme`); an inline script applies a saved choice before first paint, so the page never flashes the other theme. The cyan button fill stays the same. Cyan text on a light ground fails contrast, so `--accent` switches to a deep teal.

| Token | Light value | Contrast on `--bg` |
|---|---|---|
| `--bg` | `#F5F5F8` | |
| `--bg-raised` | `#FFFFFF` | |
| `--ink` | `#101018` | about 17:1 |
| `--ink-muted` | `#4B4D60` | about 7.6:1 |
| `--line` | `#DCDCE5` | |
| `--violet` | `#6A4BF0` | |
| `--accent` | `#006B85` | about 5.6:1 |

## Type

| Role | Face | Settings |
|---|---|---|
| Display | Anybody (Google Fonts, OFL) | Weight 700, width axis 125 (115 for section titles), tracking −0.02em, line height 0.9 |
| Body | Hanken Grotesk | 400 for text, 500–600 for labels and buttons, line height 1.6 |
| Data | JetBrains Mono | Dates, years and counts only. Never for headings or prose |

Scale:
- Name: `clamp(3.4rem, 13vw, 6rem)`. 6rem is the ceiling.
- Section title: `clamp(2rem, 6vw, 3.6rem)`.
- Role line: `clamp(1.05rem, 2.2vw, 1.35rem)`.
- Body: 1rem. Meta: 0.8rem mono.
- Measure: 34ch for the role line, 46–52ch for prose.

Self-host all three faces in the build (`next/font/google`), with `display: swap`.

## Space and layout

- Gutter: `clamp(16px, 4vw, 48px)`.
- Hero: full viewport height, text anchored bottom-left. The field sits right on screens 900px and wider, above the text on tablets and phones.
- Spacing steps: 8, 12, 14, 22, 28, 36, 80 px. Use the nearest step.
- Radius: 999px for buttons and pills, 14px for cards.
- Elevation: border only (`1px solid --line`). No drop shadows, no glass blur.

## Components

- **Primary button:** filled cyan, dark text, 48px tall, pill. Hover lightens to `#7BEBFF`. Press scales to 0.97.
- **Ghost button:** 1px `--line` border on a 60% `--bg` fill so it reads over the field. Hover border turns violet.
- **Nav:** muted links, the résumé link as an outlined pill, then the theme switch. Phones show only the mark, the résumé pill and the theme switch.
- **Theme switch:** a 40px round outlined button. It shows a sun in the dark theme and a moon in the light theme, and its label names the theme it switches to. Hover border turns violet.
- **Icons:** inline 24px stroke SVG at stroke width 2 (lucide style). No emoji or unicode symbols as icons.
- **Focus:** 2px cyan outline, 3px offset, on every interactive element.

## Motion

- **Authored moment:** the name. Letters rise from below their line while the width axis opens from 50 to 125. 750ms each, 30ms stagger, `cubic-bezier(.16,1,.3,1)`. Plays once on load.
- **Follow-on:** role, buttons and meta fade up 12px, 550ms, starting at 400ms, 70ms apart. The whole load sequence ends by 1.2s. The lede shows at once: it is the largest text on a phone, so holding it would delay the page's largest paint.
- **Hover:** colour and border changes only, 200 to 220ms, and only on devices that hover (`@media (hover: hover)`), so a tap never leaves a hover state stuck. Buttons press to 97% on `:active`.
- **Field:** spin (0.3 rad/s) and a slow idle breathing sway in the hero, nodes twinkle, pulses travel the links. Nodes near the cursor are pulled toward it and brighten. On touch, dragging leans the field; on every device, scroll speed tilts it. On scroll the field drifts up out of the hero, then morphs into each section's shape (see 3D field).
- **Section titles:** each `h2` rises line by line from a mask as it enters (800ms, 80ms per line). No other section reveals; body text never fades in.
- **Selected work:** from 900px each project's title column sticks while its description scrolls past. This is CSS `position: sticky`, so it works without JavaScript.
- **Scroll:** Lenis smooth scroll on the GSAP ticker, so ScrollTrigger and the field share one clock. In-page links scroll smoothly and then move focus to the target, as a native jump does.
- **Pointer (desktop only):** with a fine pointer at 900px and wider, buttons drift up to 8px toward the cursor (400ms ease-out). The native cursor is never replaced or followed.
- **Interaction:** 200–250ms colour and border transitions. No bounce.
- **Reduced motion:** no Lenis, no letter split, no fades, no magnetic buttons. The field holds the sphere and renders a new frame only when the page scrolls, so it still drifts with the hero.
- **No JavaScript:** all content shows. An inline script hides the name and intro lines only when motion is allowed, and it shows them again after 2.5s if the motion code never runs.
- **Code:** `app/components/Motion.tsx` loads `app/motion/startMotion.ts` after hydration, in its own chunk. Scroll progress, the active section and the active project shape go to `app/motion/scrollState.ts` for the field.

## 3D field

- **Tiers** (`app/field/tier.ts`): `high` on desktops has 4,000 nodes, 200 pulses and bloom. `low` on phones (720px and narrower) has 1,500 nodes, 80 pulses and no bloom. `off` (no WebGL2, Save-Data, or a phone that reports 2 GB of memory or less; browsers that hide memory, such as Safari on iPhone, get `low`) keeps the hero's still radial glow and never downloads the 3D code.
- **Network:** nodes on a bumpy sphere of radius 2.6, about 12% on an inner shell. About 1.5% are larger hub nodes. Each node links to its two nearest neighbours. Links at 16% opacity. Colour runs cyan at the top to violet at the bottom.
- **Morph states** (`app/field/shapes.ts`): every node has a point in each state and eases to the active one at its own speed, so a morph reads as a flow, not a jump. Hero: the sphere. Selected work: each project's shape (planes, rings, bars, rack, keys), set by the project in view. Experience: a timeline with three role nodes. Skills: a loose cloud behind the cards. Contact: a tight halo behind the email button. Links and pulses show only on the sphere.
- **Placement:** right of the text from 900px, above it on tablets and phones. Shapes sit to the right from 900px and fade to 35% behind text on narrow screens.
- **Cursor:** fine pointers pull nearby nodes toward the cursor in screen space and lean the field slightly. Touch does nothing.
- **Light theme:** light-theme colours with normal blending and no bloom, since additive glow vanishes on a light ground.
- **Budget:** the 3D chunk loads after hydration, when the browser is idle, and stays under 260 KB gzip. The canvas starts with its loop stopped and compiles its shaders with `compileAsync` before the first frame, so shader setup never blocks the page in one long task. Device pixel ratio capped at 1.5. The render loop stops while the tab is hidden.
- **Reduced motion:** the field still draws, but holds the sphere: no spin, morphs, twinkle, pulses, cursor pull or pointer lean. It renders on demand and redraws only on scroll.
- **Fallback:** the still glow sits under the canvas and fades out once the first frame draws (`data-field="live"` on `<html>`). If the 3D code fails to load or throws, the canvas goes and the glow stays; the page is unaffected.
- The canvas is `aria-hidden` and ignores pointer events. All content is real HTML above it.
- **Code:** `app/components/Field.tsx` picks the tier and loads `app/field/Scene.tsx` (React Three Fiber, postprocessing for bloom; no drei). The scene reads `app/motion/scrollState.ts` each frame.

## Content rules

- Every claim comes from the résumé. No invented figures, no fake testimonials.
- Never publish the phone number or `NishantResume.pdf`. The résumé link is `/resume.pdf`.
- Banned patterns: labels above headings, a row of big hero metrics, gradient text, glass cards, matching icon tiles.
