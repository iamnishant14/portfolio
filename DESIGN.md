# DESIGN.md: Mix N — Orbital Radius Desk

Written from the hero mock (`docs/redesign/onestop/hero-mock.html`, Mix N). Approved 2026-11-28 (owner: go ahead → Stage 6). PRODUCT.md owns content truth.

Mix N = **D Orbital Desk** + **A Radius Field** + light **E Case Stage** morphs (rings / bars / rack). Hybrid D IA unchanged. Mix M desk (amber, systems, skill lens) kept as the HTML surface.

## World

A dark ops desk sits in front of a clipped 3D blast-radius field. The field expands with ledger severity and eases toward system shapes (rings, bars, rack) — never under the type. Recruiters skim amber metrics and system codes; skills light in the lens. The 3D’s job is Blast Radius / capacity narrative without Signal’s cyan–violet full-bleed sphere.

## Colour

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0A0C10` | Page ground / canvas clear when live |
| `--bg-panel` | `#12161D` | Desk band |
| `--ink` | `#E8EEF5` | Type |
| `--ink-muted` | `#8B949E` | Secondary |
| `--line` | `#2A313C` | Rules |
| `--amber` | `#F0A202` | CTA fill, field accent |
| `--amber-ink` | `#FFC857` | Small amber text / metrics / eyebrows (AA on dark) |
| `--copper` | `#E07A3D` | Field depth lerp |
| `--on-accent` | `#1A1200` | Text on amber CTA |

No cyan↔violet pair. Light theme: darker amber fills (`#805400`) with white on-accent, and `--amber-ink` `#6B4500` for AA on panels.

## Type

IBM Plex Sans Condensed (display), IBM Plex Sans (body), IBM Plex Mono (metrics / systems). Scales as Mix M mock. `next/font`, `display: swap`.

## Space and layout

- Hero type max-width ~58% from 900px so the field slot owns the right half.
- Field slot: fixed right (desktop) or top band (phone) with mask; `pointer-events: none`.
- Desk: ledger + sticky skill lens. Radius 6px. Border-only elevation.

## Components

Same desk language as Mix M: amber primary, ghost border, quiet résumé, ledger rows with system codes, skill lens `.on` state.

## Motion

- Letter settle on (extras: magnetic/cursor/sound off).
- Field: slow spin; radius eases to active row; shape eases rings ↔ bars ↔ rack.
- Lede visible immediately. Reduced motion: hold field or still wash; no letter settle.

## Heavy visual (3D)

- R3F/three points + faint wire shell in own chunk after interactive.
- Budget ≤ 260 KB gzip. DPR ≤ 1.5. Pause when hidden.
- Tiers: full / light / off (see plan Stage 4 Mix N).
- Still amber wash under canvas until first frame (`data-field` / `.live`).
- Canvas `aria-hidden`. **Never draw over HTML type** — clipped slot only.

## Content rules

Résumé-backed only. No phone / `NishantResume.pdf`. Outcomes CTA primary. Banned: full-bleed field under copy, cyan–violet glow identity, generic teal SaaS light mock, inventing screenshots.
