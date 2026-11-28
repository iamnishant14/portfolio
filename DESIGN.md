# DESIGN.md: Mix M — Blast Desk (One-Stop)

Written from the revised hero mock (`docs/redesign/onestop/hero-mock.html`, Mix M). **Pending owner approve of Mix M mock.** PRODUCT.md owns content truth; this file owns the look.

Mix M = Blast Desk world + Named Systems on the ledger + Skill Transmission lens + Capacity before→after metric rows. Hybrid D IA unchanged.

## World

A dark ops desk for a network/AI tooling lead. After identity, an incident-style outcomes queue hooks the hiring manager; each row names a system (Blast Radius, CMT, NIS). A skill lens lights the tools that produced the active result. Atmosphere is 2D blast rings (SVG) — Blast Radius without WebGL. Type, amber severity, and mono metrics do the rest.

## Colour

Strategy: dark-first charcoal desk, one amber signal. Light theme second (invert panels; keep amber for metrics if contrast holds, else deepen).

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0E1116` | Page ground |
| `--bg-panel` | `#161B22` | Desk / ledger band |
| `--ink` | `#E6EDF3` | Headings and body |
| `--ink-muted` | `#8B949E` | Secondary text (~4.6:1+ on `--bg`) |
| `--line` | `#30363D` | Rules, lens border |
| `--amber` | `#F0A202` | Primary CTA, metrics, path arrows, active skills, focus |
| `--amber-dim` | `rgba(240, 162, 2, 0.14)` | Lens highlight, blast wash |
| `--on-accent` | `#1A1200` | Text on amber button |
| `--accent` | `#F0A202` | Accent as text |

Rules:
- One filled amber button per view.
- No cyan↔violet, no glow bloom, no glass cards, no teal SaaS.
- Metrics always mono + amber; never gradient text.

### Light theme (secondary)

Cool gray ground (`#E8ECF1`), iron ink (`#1B1F24`), amber stays for metrics/CTA if ≥ 4.5:1 on ground; otherwise use `#B77900` for accent text. Theme switch + `localStorage` as before.

## Type

| Role | Face | Settings |
|---|---|---|
| Display | IBM Plex Sans Condensed | 600–700, tracking −0.03em, line height ~0.92 |
| Body | IBM Plex Sans | 400 body, 500–600 UI, line height 1.55 |
| Data | IBM Plex Mono | Metrics, path line, system codes, eyebrows |

Scale: name `clamp(3rem, 11vw, 5.5rem)`; section `clamp(1.75rem, 4vw, 2.6rem)`; metric `clamp(1.2rem, 2.5vw, 1.65rem)`; body 1rem; meta 0.75–0.8rem mono.

Self-host via `next/font/google`, `display: swap`.

## Space and layout

- Gutter `clamp(16px, 4vw, 48px)`; max ~1280px.
- Hero: full viewport minus header; bottom-left composition: path line, name, role, lede, CTAs. No cards. No multi-metric strip in the hero.
- Desk band: ledger + sticky skill lens (from 900px).
- Radius **6px** (desk controls, not pills).
- Elevation: border only. No shadows.

## Components

- **Primary:** amber fill, dark text, 48px, 6px radius.
- **Ghost:** line border, transparent fill; hover amber border/text.
- **Quiet résumé:** underlined muted link.
- **Ledger row:** metric | label (+ optional before→after note) | system code. Whole row links to case.
- **Skill lens:** list of key résumé skills; `.on` state for active case.
- **System code:** mono uppercase (Blast Radius, CMT, NIS).
- **Focus:** 2px amber, 3px offset.
- **Icons:** stroke SVG only.

## Motion

Approved: letter settle on. Off: magnetic, custom cursor, sound.

- Name letter settle once (750ms class, ~28–30ms stagger).
- Lede visible immediately (LCP).
- Skill lens updates with active case (scroll in app; hover ok in mock).
- Reduced motion / Save-Data: no letter settle; lens can still switch without animation.
- No JS: full HTML; lens shows a static default skill set under cases.
- GSAP only when motion ships; no second library; no WebGL.

## Heavy visual

None. Blast rings are inline SVG/CSS. Asset budget if extracted: ≤ 80 KB.

## Content rules

- Résumé-backed claims only. Named systems from content. No invented screenshots.
- Never phone or `NishantResume.pdf`. Primary CTA is outcomes, not résumé download.
- Banned: hero metrics strip of many numbers, cyan/violet glow field, glass bento, generic teal SaaS light mock, custom cursor/sound.
