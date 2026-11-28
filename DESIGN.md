# DESIGN.md: Ledger → Proof (One-Stop)

**Draft — look under revision.** Structure from the hero mock is approved (2026-11-28); the visual world was flagged as too generic. Do not treat tokens below as final until a sharper world is chosen and the mock is revised. PRODUCT.md owns the content truth.

Tokens will live in `app/globals.css` (`@theme`); fonts load through `next/font/google` in `app/fonts.ts`.

## World

A light, recruiter-first page. Headline résumé results sit in an outcomes ledger right under the hero; each row opens a proof case where stack and skills stay visible while the story scrolls. Atmosphere is a soft graphite mesh and faint grid — not a 3D field. Type, rules, and one teal accent do the rest.

## Colour

Strategy: restrained. Cool light ground, near-black ink, **one** accent (deep teal). Dark theme second.

| Token | Value | Use |
|---|---|---|
| `--bg` | `#EEF0F3` | Page ground |
| `--bg-deep` | `#E2E5EB` | Atmosphere gradient end, subtle depth |
| `--bg-raised` | `#FFFFFF` | Raised surfaces if needed (menus); prefer border-only |
| `--ink` | `#12141A` | Headings and body |
| `--ink-muted` | `#4A5060` | Secondary text, quiet links (~7:1 on `--bg`) |
| `--line` | `#C8CDD8` | Borders and ledger rules |
| `--teal` | `#0B6E6A` | Primary button, metrics, focus, active ledger emphasis |
| `--teal-hover` | `#095A57` | Primary button hover |
| `--accent` | `#0B6E6A` | Accent as text: links, metrics, focus ring |
| `--on-accent` | `#F4FFFE` | Text on a teal button |

Rules:
- One filled teal button per view.
- No cyan–violet pair, no gradient text, no glow bloom, no glass blur.
- Ledger metrics use `--teal` in mono; do not colour the whole row fill.

### Dark theme

Follow `prefers-color-scheme: dark` unless `data-theme` is set. Theme switch persists in `localStorage` (`theme`); inline script before first paint. Teal button fill stays; ink/ground invert. Recheck `--accent` contrast on dark `--bg` (target ≥ 4.5:1).

| Token | Dark value |
|---|---|
| `--bg` | `#12141A` |
| `--bg-deep` | `#0C0E12` |
| `--bg-raised` | `#1A1D26` |
| `--ink` | `#EEF0F3` |
| `--ink-muted` | `#9AA1B2` |
| `--line` | `#2A2F3A` |
| `--teal` | `#2BB5AE` |
| `--teal-hover` | `#3FCFC8` |
| `--accent` | `#2BB5AE` |
| `--on-accent` | `#06201F` |

## Type

| Role | Face | Settings |
|---|---|---|
| Display | Syne (Google Fonts, OFL) | Weight 700–800, tracking −0.04em (name) / −0.03em (section titles), line height ~0.92 |
| Body | Manrope | 400 text, 500–600 labels and buttons, line height 1.6 |
| Data | JetBrains Mono | Ledger metrics, dates, years. Never for headings or prose |

Scale:
- Name: `clamp(3.2rem, 12vw, 5.75rem)`.
- Section title: `clamp(2rem, 5vw, 3.2rem)`.
- Role line: `clamp(1.05rem, 2.2vw, 1.35rem)`.
- Ledger metric: `clamp(1.35rem, 3vw, 1.85rem)` mono.
- Body: 1rem. Meta / eyebrow: 0.8rem mono.
- Measure: ~36ch role line, 46–52ch prose.

Self-host all three via `next/font/google`, `display: swap`.

## Space and layout

- Gutter: `clamp(16px, 4vw, 48px)`. Max content width ~1280px.
- Hero: full viewport height minus header; text anchored bottom-left. One composition: name, role, lede, CTA group, meta. No cards, no multi-metric strip.
- Atmosphere: fixed full-bleed soft mesh + faint grid (CSS only), behind content, `pointer-events: none`, `aria-hidden`.
- Spacing steps: 8, 12, 14, 18, 22, 28, 36, 48, 80 px.
- Radius: **10px** for buttons and controls (not pill-full). Ledger rows: no radius.
- Elevation: border only (`1px solid --line`). No drop shadows.

## Components

- **Primary button:** filled teal, `--on-accent` text, 48px tall, 10px radius. Hover → `--teal-hover`. Press scale 0.97.
- **Ghost button:** 1px `--line` border, light translucent fill. Hover border/text → teal.
- **Quiet résumé link:** underlined muted text, not a filled button. In nav and beside CTAs.
- **Nav:** muted section links + quiet résumé. Phones: mark + résumé (+ theme switch when present).
- **Ledger row:** grid of metric | label | case name; whole row is a link to the case. Hover emphasizes the label in teal.
- **Skill rail / chips:** stack skills beside or under the case title; sticky with the title from 900px up (CSS `position: sticky`).
- **Icons:** inline 18–24px stroke SVG, stroke width 2. No emoji icons.
- **Focus:** 2px teal outline, 3px offset, on every interactive element.

## Motion

Approved extras from the mock: **letter settle on**. Refused / not shipping: magnetic buttons, custom cursor ring, UI sound.

- **Authored moment:** name letters rise into place once on load. 750ms, ~30ms stagger, `cubic-bezier(.16,1,.3,1)`. Plays only when motion is allowed.
- **Follow-on:** role, actions, meta fade up 12px, 550ms, from ~400ms, 70ms apart. Load sequence ends by ~1.2s. **Lede is visible immediately** (LCP on phones).
- **Ledger:** scroll-linked row emphasis (active metric) on full tier only.
- **Cases:** CSS sticky title + skill rail (works without JS). Optional GSAP highlight of the active case’s skills.
- **Hover:** colour/border only, 200–220ms, inside `@media (hover: hover)`.
- **Scroll:** Lenis only on full tier if pinning needs a shared clock with GSAP; otherwise native scroll. Off for reduced motion and light tier.
- **Reduced motion / Save-Data / motion off:** no letter split, no fades, no Lenis, no scroll emphasis. Content visible by default.
- **No JavaScript:** full page readable. Never hide intro copy in CSS for animation; if a script hides name lines for the settle, a 2.5s timer restores them.
- **Code:** one library — GSAP (+ ScrollTrigger). Load motion after hydration in its own chunk.

## Heavy visual

None. No WebGL, no R3F, no Signal field. Atmosphere is CSS only. If a still SVG/texture is added later, keep it ≤ 80 KB compressed and decorative (`aria-hidden`).

## Content rules

- Every claim comes from the résumé. No invented figures, testimonials, or fake UI screenshots.
- Never publish the phone number or `NishantResume.pdf`. Résumé link is `/resume.pdf`.
- Primary CTA is in-page outcomes/work, not résumé download.
- Banned patterns: hero metrics strip of many numbers, labels above headings as chrome, glass cards, matching icon tiles, gradient text, glow bloom, custom cursor, sound, second animation library.
