# Mock Gate — Pre-Flight Checklist

**Rule: Do not create any mock until every item below is checked.**
If you skip this gate, your mock will be rejected.

---

## Stage 0: Read Before You Build

Before writing a single line of mock code, you MUST read:

- [ ] `docs/redesign/plan.md` — 12-stage playbook, gates, constraints
- [ ] `docs/redesign/portfolio-directions/index.html` — existing 8 directions (what exists)
- [ ] At least ONE full mock (e.g. `a-stack/mock.html`) — quality bar
- [ ] `content/site.ts` — real content (never hardcode in HTML/JS)
- [ ] `PRODUCT.md` — product constraints (no phone, no portrait, no resume link, no analytics)
- [ ] `DESIGN.md` — design spec (contrast, motion, accessibility)
- [ ] `docs/design-playbook.md` — 12-stage framework

**If you have not read all of the above, stop. Do not create mocks.**

---

## Stage 1: Use the Build System

- [ ] Check for `docs/redesign/alt/_src/build.py` (or similar). **Use it.**
- [ ] Do NOT create standalone HTML files with inline CSS/JS.
- [ ] Scene scripts must be standalone `.js` files that plug into the template.
- [ ] CSS must be standalone `.css` files that plug into the template.
- [ ] The build script joins: `content.html` + `base.css` + `pre.js` + `post.js` + version-specific CSS + version-specific scene script.

---

## Stage 2: Full Page Structure (Not a Hero Snippet)

Every mock must contain the complete page:

- [ ] `<!doctype html>` (no exceptions)
- [ ] Skip-to-content link
- [ ] Semantic HTML: `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`
- [ ] Full scroll-through: hero → Work → Experience → Skills → Contact
- [ ] Footer present
- [ ] Content comes from `content/site.ts` — never duplicated in HTML

---

## Stage 3: Accessibility (Non-Negotiable)

- [ ] Measured contrast ratios for EVERY text pair (both dark and light themes) — documented in a table
- [ ] `:focus-visible` outlines on all interactive elements
- [ ] Canvas elements have `aria-hidden="true"` and `pointer-events: none`
- [ ] Reduced motion: "still frame per section" for camera flight (not CSS-only)
- [ ] `<meta name="color-scheme" content="dark light">` (or just `dark`)

---

## Stage 4: Mobile Responsiveness

- [ ] `100svh` viewport (not `100%`)
- [ ] Safe area insets: `env(safe-area-inset-*)`
- [ ] `prefers-color-scheme` detection (dark and light)
- [ ] Mobile breakpoints (nav hiding, element reduction)
- [ ] Phone tiers: fewer 3D instances, shadows off
- [ ] DPR capping (≤ 1.5 on mobile)
- [ ] Hidden tab: pausing the renderer

---

## Stage 5: Design System Quality

- [ ] 3 carefully chosen fonts per mock (display + body + mono) — different from other directions
- [ ] 8+ CSS custom properties per mock, documented
- [ ] Each direction has its own palette — NOT the same base with color swaps
- [ ] Button variants with hover, active, and light-theme states
- [ ] `clamp()` type scales
- [ ] `display=swap` on all fonts
- [ ] `preconnect` for font CDNs

---

## Stage 6: Documentation

- [ ] Risk assessment per mock ("Watch for" — performance, accessibility, edge cases)
- [ ] Source references (Codrops, Awwwards, or similar)
- [ ] Contrast table in `plan.md` or per-mock file
- [ ] Content verified against `content/site.ts` — nothing missing, nothing extra

---

## Stage 7: Verification Before Showing to User

Before presenting a mock, verify with Playwright (or equivalent):

- [ ] Rendered correctly at 390px, 768px, 1280px widths
- [ ] Both dark and light themes work
- [ ] Reduced motion mode works (still frame shown)
- [ ] Console errors: 0 (no warnings about deprecated APIs either)
- [ ] 3D scene renders (not blank/gray/black screen)
- [ ] All content from `content/site.ts` present and correct
- [ ] No banned patterns: no phone number, no portrait, no testimonials, no awards, no `NishantResume.pdf`

---

## Process Rule

> **If you have not read the existing mocks before creating new ones, your work will be rejected.**
> The existing mocks are the quality bar. If you haven't read them, you don't know what "good" looks like in this project.

## What Happens If I Skip This Gate

Your mocks will be:
- Single-view hero snippets (not full pages)
- Standalone HTML (no build system)
- No accessibility documentation
- No mobile handling
- Same palette across all directions
- No contrast ratios
- No risk assessment
- No source references
- Unverified (not tested at multiple breakpoints)

**This is exactly what happened in the previous round.** Do not repeat it.
