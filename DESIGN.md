# DESIGN.md: Nishant's Room

Written from the Stage 5 mock (`docs/redesign/room-fresh/hero-mock.html`, accepted 2026-12-05). PRODUCT.md owns the content truth; this file owns the look. Tokens stay in `app/globals.css` (`@theme`); fonts load through `next/font/local` in `app/fonts.ts` (OFL files under `app/fonts/`). The Signal field is gone. The room is the world.

## World

You sit behind Nishant on the couch. The camera is at his shoulder. A DualSense is in his hands in the lower right. A TV sits in front of him in the night apartment. Scroll pans the camera into an object in the room, then back to that shoulder. Face buttons restyle the room and swap the TV channel. The name is the brand signal on the left of the home hold. The field of nodes is not this site.

Night Ops Lounge lighting: warm lamp from the left, cool glow from the TV. Each channel tints that mix. Overlays match the object on screen: sitcom slate, Kafka CLI, dry-erase graph, shuttle card. Opaque type on the TV. No glass.

## Colour

Strategy: restrained. Near-black ground, light ink, one accent pair. Cyan is the only filled call-to-action. Violet is hover and selection. DualSense face colours are hardware, not theme tokens.

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0B0B0F` | Page ground and frame clear |
| `--bg-raised` | `#14141B` | Raised surfaces (coach, legend, ghost fill) |
| `--ink` | `#ECEDF3` | Headings and body |
| `--ink-muted` | `#A3A5B8` | Secondary text (about 8:1 on `--bg`) |
| `--line` | `#26262F` | Borders and dividers |
| `--cyan` | `#3FE0FF` | Primary button, DualSense light bar, active face, Kafka on TV |
| `--violet` | `#8B6CFF` | Selection, hover borders, skills-channel wash |
| `--accent` | `#3FE0FF` | Links, episode codes, focus ring |
| `--on-accent` | `#06121A` | Text on a cyan button |

Room looks (washes on the night ground, not new palettes):

| Channel | Lamp wash | Screen wash |
|---|---|---|
| Home / idle | `rgba(255, 176, 96, .22)` | `rgba(63, 224, 255, .16)` |
| △ Experience | warmer `rgba(255, 168, 80, .38)` | sitcom `rgba(255, 210, 140, .18)` |
| ○ Projects | cooler `rgba(40, 70, 90, .15)` | ops `rgba(63, 224, 255, .32)` |
| □ Skills | violet `rgba(139, 108, 255, .22)` | paper `rgba(236, 237, 243, .08)` |
| ✕ Contact | exit `rgba(90, 140, 255, .18)` | door `rgba(63, 224, 255, .12)` |

DualSense Cosmic White (fixed, both themes):

| Part | Value |
|---|---|
| Body | `#E8E6E3` |
| Grips / sticks | `#141414` |
| Light bar | `--cyan` |
| △ | `#2DBA6F` |
| ○ | `#E03030` |
| □ | `#E14B8C` |
| ✕ | `#2E6EE8` |

Rules:
- Cyan-to-violet never as gradient text or gradient buttons.
- One filled cyan button per view on the couch overlay. Extra cyan fills on the TV contact channel are the shuttle, not a second hero CTA.
- Overlay fill is opaque or ≥92% `--bg`. Contrast is measured after compositing.
- TV body text on the bezel uses the dark ink set (`#ECEDF3` / `#A3A5B8`) even in the light theme, because the screen is a dark object.

### Light theme

Follows `prefers-color-scheme: light` unless `data-theme="dark"` is set. `data-theme="light"` forces it. The theme switch saves `theme` in `localStorage`. An inline script applies a saved choice before first paint. Cyan button fill stays. Cyan text on a light ground fails contrast, so `--accent` becomes deep teal. DualSense stays Cosmic White.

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
| Display | Anybody (OFL, self-hosted) | Weight 700, width 125 instance, tracking −0.02em, line height 0.9 |
| Body | Hanken Grotesk | 400 for text, 500–600 for labels and buttons, line height 1.6 |
| Data | JetBrains Mono | Kafka lines, episode codes, DualSense keycaps. Never for the name, lede, or door copy |

Scale:
- Name: `clamp(3rem, 11vw, 5.4rem)`. 6rem remains the ceiling if the overlay has room.
- Role line: `clamp(1.05rem, 2.2vw, 1.35rem)`.
- TV heading: 1.15rem. Body: 1rem. Meta: 0.78–0.8rem mono.
- Measure: 34ch for the role line, 42–46ch for the lede. TV copy stays inside the bezel.
- Projected overlay type under 14px becomes a compact native `<dialog>` (Stage 4). Skill labels ≥12px.

Self-host all three faces (`next/font/local` under `app/fonts/`), `display: swap`.

## Space and layout

- Gutter: `clamp(16px, 4vw, 48px)`.
- Home hold: full viewport. Name anchored bottom-left. DualSense bottom-right, in the hands. TV upper-centre, slightly left of the DualSense so the shoulder shot can see it.
- Pan: transform origin on the TV (~58% 34%). Scroll scales and shifts the room toward the object, then returns.
- Spacing steps: 8, 12, 14, 22, 28, 36, 80 px. Use the nearest step.
- Radius: 999px for buttons and pills, 14px for coach and legend, 10px for the TV chassis, 50% for DualSense faces and the theme switch.
- Elevation: UI chrome is `1px solid --line` only. No glass blur. The DualSense and TV may take one offset shadow so they sit in the room (`0 12px 28px` / `0 18px 48px` black).

## Stage 8 implementation (static)

- **Layout CSS:** `app/room/room.css` — layout **A**: chrome disjoint (`#tv`, `#top`, `#dualsense`) at all widths; monitor/whiteboard/door via `#room-station-dock` + native `<dialog>` at every breakpoint (no floating station cards in Stage 8). Imported from `RoomPage.tsx`.
- **Mobile chrome:** TV pinned small (200px) under the header; `#top` is a fixed band between TV bottom and the dock (`top` + `bottom` + `overflow: auto`) so the name never overlaps DualSense or the TV.
- **Channel behaviour (static):** `data-look` on `<html>` from `app/layout.tsx` (`idle` SSR); `RoomPage` sets `dataset.look` on face keys 1–4 only. TV panels toggle with `hidden`; room wash transitions ≤450ms in CSS. No scroll listener, no Lenis/GSAP in `app/room`.
- **Plain fallback:** `PlainContent.tsx` below the pan track; `#plain` and section ids unchanged.

## Components

- **Primary button:** filled cyan, dark text, 48px tall, pill. Hover lightens to `#7BEBFF` inside `@media (hover: hover)`. Press scales to 0.97.
- **Ghost button:** 1px `--line` on `--bg-raised`. Hover border turns violet.
- **Theme switch:** 40px round outlined button. Sun in dark, moon in light. Label names the theme it switches to.
- **Coach:** one-time live region, top-right, never covering the name. Copy: “△○□✕ changes the TV · scroll pans then returns”. Dismiss writes `room-fresh-coach`.
- **DualSense:** Cosmic White silhouette in the lower-right, no PlayStation wordmark or Sony logo. Face buttons scale inside the pad diamond (no overlap; ≥24px when the body fits); keys 1–4 remain the small-target equivalent. Active face fills cyan. Keys 1–4 match △○□✕. A compact legend lists Experience / Projects / Skills / Contact.
- **TV:** 16:9 bezel. Idle slate is the room title. Channels swap in place. Sitcom episode code in cyan mono. Kafka in JetBrains on cyan. Skills as dry-erase pills. Contact as shuttle + LinkedIn + GitHub.
- **Icons:** inline stroke SVG, stroke width 2. No emoji as icons. DualSense glyphs are triangle, circle, square, cross drawings.
- **Focus:** 2px cyan outline, 3px offset, on every interactive element.

## Motion

- **Authored moment:** channel change. Room wash 450ms, TV swap immediate. DualSense active face 200ms. Ease `cubic-bezier(.16, 1, .3, 1)`.
- **Scroll:** Lenis on the GSAP ticker. ScrollTrigger scrubs the pan into the room and back to the shoulder. No autoplay. DualSense stays in hand (fixed overlay) during the pan.
- **Hover:** colour and border only, 200–220ms, only inside `@media (hover: hover)`. Buttons press to 97% on `:active`.
- **Reduced motion:** no Lenis, no scrub, no pan. Channel changes are instant. DualSense still works. Coach still once.
- **No JavaScript:** `#plain` holds every fact. Couch intro, TV copy, and contact links are real HTML. DualSense and pan do nothing.
- **Code (from Stage 9):** motion loads after hydration in its own chunk. Content is visible by default.

## Heavy visual

- **Tiers:** `high` — landscape, WebGL2, no Save-Data: frames, then idle-load live `room.glb`. `low` — phones and Save-Data: frames only. `off` — no WebGL2: frames only; never fetch live JS or `room.glb`.
- **Frames:** WebP sequence, landscape + portrait, cover-fit, DPR cap 2, nearest loaded frame. Disk ≤ 2.5 MB landscape, ≤ 2.0 MB portrait.
- **Live:** React Three Fiber, baked GLB ≤ 8 MB, no bloom. Live chunk ≤ 350 KB gzip, not on the initial page. ≥ 55 fps at a hold.
- **Page JS** before live ≤ 240 KB gzip. First view on a phone under 3 s on 4G, under 5 MB.
- **Lighthouse** mobile ≥ 85, desktop ≥ 90.
- Frames canvas and any WebGL layer are `aria-hidden` and ignore pointer events. All content stays in HTML.
- Assets: Poly Haven and ambientCG CC0; Sketchfab CC-BY only if needed, credited on the page.

## Content rules

- Every claim comes from `content/site.ts` / the résumé. No invented figures.
- Never publish the phone number or `NishantResume.pdf`. The résumé link is `/resume.pdf`.
- Sitcom look is original. No real show's title cards.
- DualSense is original art. No Sony-supplied assets, no PlayStation wordmark.
- Banned: labels above headings, a row of big hero metrics, gradient text, glass cards, matching icon tiles, custom cursor, scanlines, glitch, emoji icons.
