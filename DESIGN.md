# DESIGN.md: Nishant's Room

Colour, type, space and components were written from the Signal hero mock (`docs/redesign/signal/hero-mock.html`, 2026-11-12) and carry over. World, Motion and Room were rewritten for the room concept on 2026-12-01; the plan is `docs/redesign/room-plan.md`. PRODUCT.md owns the content truth; this file owns the look. Tokens live in `app/globals.css` (`@theme`); fonts load through `next/font/google` in `app/fonts.ts`.

## World

Nishant's room, rendered realistically in Blender and seen through one fixed camera path. Each object holds one part of his story: the couch and controller (intro), the TV (experience as sitcom seasons), the desk monitor (projects as Kafka messages), the whiteboard (skills) and the badminton racket by the door (contact). The room is the only decoration. Overlays on its screens use the site's type, space and two accent colours.

## Colour

Strategy: restrained. Near-black ground, light ink, and one accent pair that lives mostly in the room's screen overlays.

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0B0B0F` | Page ground and canvas clear colour |
| `--bg-raised` | `#14141B` | Raised surfaces (cards, menus) |
| `--ink` | `#ECEDF3` | Headings and body text |
| `--ink-muted` | `#A3A5B8` | Secondary text, nav links (about 8:1 on `--bg`) |
| `--line` | `#26262F` | Borders and dividers |
| `--cyan` | `#3FE0FF` | Primary button fill, overlay accents |
| `--violet` | `#8B6CFF` | Selection, hover borders |
| `--accent` | `#3FE0FF` | Accent used as text: links, metrics, timeline dots, focus ring |
| `--on-accent` | `#06121A` | Text on a cyan button |

Rules:
- Never use the cyan-to-violet blend as gradient text or gradient buttons.
- Cyan is the single call-to-action colour. One filled cyan button per view.

### Light theme

The light theme follows `prefers-color-scheme: light` unless `data-theme="dark"` is set on `<html>`. `data-theme="light"` forces it. The theme switch, fixed at the top right over the room, sets `data-theme` and saves the choice in `localStorage` (`theme`); an inline script applies a saved choice before first paint, so the page never flashes the other theme. The cyan button fill stays the same. Cyan text on a light ground fails contrast, so `--accent` switches to a deep teal.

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
- Room: the frames fill the viewport with cover fit (landscape set, portrait set on phones). Overlays are positioned by projecting each object's quad from frame pixels to viewport pixels, so they stay pixel-aligned at every size.
- Spacing steps: 8, 12, 14, 22, 28, 36, 80 px. Use the nearest step.
- Radius: 999px for buttons and pills, 14px for cards.
- Elevation: border only (`1px solid --line`). No drop shadows, no glass blur.

## Components

- **Primary button:** filled cyan, dark text, 48px tall, pill. Hover lightens to `#7BEBFF`. Press scales to 0.97.
- **Ghost button:** 1px `--line` border on a 60% `--bg` fill so it reads over the room. Hover border turns violet.
- **Controller (jump device, replaces the nav):** a generic game controller with no console maker's branding, docked in a corner. △ Experience, ○ Projects, □ Skills, ✕ Contact; Options downloads `/resume.pdf`. Keys 1 to 4 mirror the four buttons, except while focus is in a text input. Each button has a text label for screen readers.
- **Theme switch:** a 40px round outlined button, fixed at the top right on a 60% `--bg` backing so it reads over the frames. It is the only control besides the controller. It shows a sun in the dark theme and a moon in the light theme, and its label names the theme it switches to. Hover border turns violet.
- **Icons:** inline 24px stroke SVG at stroke width 2 (lucide style). No emoji or unicode symbols as icons.
- **Focus:** 2px cyan outline, 3px offset, on every interactive element.

## Motion

- **Scroll:** Lenis smooth scroll on the GSAP ticker. ScrollTrigger maps scroll progress to a frame index and the canvas draws that frame. Scroll scrubs; it never autoplays.
- **Jumps:** a controller button or key scrolls to its station's frame, then moves focus to the station's overlay.
- **Overlays:** show when their station's frame range is in view and follow the projected quad. Colour and border transitions 200 to 250ms. No bounce.
- **Hover:** only on devices that hover (`@media (hover: hover)`). Buttons press to 97% on `:active`.
- **Reduced motion:** no Lenis, no scrub. Each station shows its still frame, and jumps are instant.
- **No JavaScript:** all content shows as plain HTML text.

## Room

- **Frames:** pre-rendered stills on one fixed camera path, a landscape set and a portrait set for phones. Frames near the first station load first; the rest stream in. Frames come from `scripts/room` (README there); `npm run frames:placeholder` restores numbered placeholders for work without renders.
- **Assets:** free only. Poly Haven and ambientCG (CC0); Sketchfab CC-BY only if needed, credited in the footer from `manifest.credits`.
- **Stations:** 0 couch, 1 TV, 2 desk monitor, 3 whiteboard, 4 door with racket. Each has a frame range and one quad per orientation for its overlay.
- **TV:** an original sitcom feel (title card, season and episode numbers), not any real show's look. Seasons are the roles; episodes are their highlights.
- **Monitor:** a Kafka-style consumer. Topics hold the projects as messages; consuming one opens its details.
- **Whiteboard:** the skills graph. Skills are linked by shared projects and each keeps its top 3 neighbours. In frames mode it is an inline SVG with one button per skill: picking a skill turns it and its neighbours cyan, the rest violet at 55%, and names them in a line above the graph; picking it again clears. Colour changes take 200ms, none under reduced motion. The grouped list stays as screen-reader text.
- **Door:** hitting the shuttle opens `mailto:`; LinkedIn and GitHub sit beside it. The shuttle is a link card: a 56px stroke shuttlecock over "Hit the shuttle to email me", 1px cyan border, 14px radius, violet on hover. On activation, and only when motion is allowed, the shuttle flies up and tilts for 300ms (ease-out, no bounce). The socials are full-width ghost buttons that open in a new tab. The page has no `<form>`; the panel's Close is a plain button.
- **Overlay box:** each station declares a box about 0.85× its landscape quad (couch 510×272, TV 400×225, monitor 360×222, whiteboard 380×324, door 240×780). The box text sits on a semi-transparent `--bg` fill and scrolls inside the box.
- **Compact overlay:** when 16px text would project below 14px, the box shows only a label button instead: display font at 3rem, cyan border, filling the box. The button opens the content in a native `<dialog>` panel, `min(100vw - 2rem, 44rem)` wide, at most 85vh tall, on `--bg-raised` with 1rem text and a dimmed backdrop. The content exists once and shows in place or in the panel.
- **Couch:** never compact. On phones, and before the room is live (including without JavaScript), it sits in normal flow at the bottom left, at most 34rem wide. The other overlays stay hidden until the room is live.
- **Plain version:** below the room, `#plain` repeats every fact as plain sections. The skip link "Skip to plain version" goes there.
- The canvas is `aria-hidden`. All content is real HTML.

## Live room (v2)

An upgrade over the frames, never a replacement. Code is in `app/room/live`.

- **Gate:** the `high` tier (`lib/tier.ts`) and landscape only. Phones and the `low` and `off` tiers keep frames and never download 3D code or `room.glb`. `?live=1` forces live mode when the tier is not `off`; `?live=0` blocks it.
- **Load:** after hydration, on idle. GLTFLoader with KTX2 (transcoder at `/basis/`) and meshopt. `public/room/room.glb` comes from `scripts/room/export.py` plus `npm run room:glb`: baked Cycles lighting, unlit materials, capped at 8 MB. `npm run room:placeholder-glb` makes a placeholder that stands in until the real export.
- **Swap:** at the next station hold (the couch included), `html[data-room-mode='3d']` is set and the canvas crossfades in over 250 ms. Frames keep running underneath. Portrait drops back to frames.
- **Camera:** scroll drives the exported `RoomCam` animation along the same path as the frames. No free look. Reduced motion cuts instead of easing.
- **Stations:** each `quad.*` plane becomes a canvas-texture screen drawn with the page fonts and colour tokens.
  - Couch: name, role, lede and the résumé pill.
  - TV: title card; episodes cycle every 4 s during its hold.
  - Monitor: topic lines, one pulse per project, 6 s.
  - Whiteboard: skills graph. Skills are linked by shared projects, each keeps its top 3 neighbours, the tapped node and its neighbours turn cyan, the rest stay violet. A tap also picks the skill in the overlay graph.
  - Door: the shuttle for email, plus LinkedIn and GitHub pills.
  - Animations freeze under reduced motion.
- **Taps:** the raycast hits only the active station's plane. Every item's hit area is at least 24x24 CSS px. Hover devices get a pointer cursor and a cyan glow. A tap opens the existing dialog with that item open and focused; couch and door taps click the real links.
- **Accessibility:** overlays stay in the DOM as screen-reader text and the WebGL layer is `aria-hidden`. TV, monitor and whiteboard show "Open Experience", "Open Projects" and "Open Skills" buttons at the bottom left during their hold, and controller jumps focus them. Couch and door links show at the bottom left when keyboard-focused. Closing a dialog returns focus to its open button.
- **Failure:** one console warning, `Live room unavailable, staying on frames:`, and the page stays on frames. No retry.
- **Budgets:** live JS chunk at most 350 KB gzip and no 3D chunk on the initial page (`npm run budget:live`, run in CI); `room.glb` at most 8 MB; Lighthouse mobile 85 or more, desktop 90 or more; 55 fps at a hold (checked by hand).

## Content rules

- Every claim comes from the résumé. No invented figures, no fake testimonials.
- Never publish the phone number or `NishantResume.pdf`. The résumé link is `/resume.pdf`.
- No console maker's branding, and no real TV show's look, logo or theme.
- Banned patterns: labels above headings, a row of big hero metrics, gradient text, glass cards, matching icon tiles.
