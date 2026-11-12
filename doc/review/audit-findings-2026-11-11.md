# Portfolio Audit Findings — 2026-11-11

> **Status, 2026-11-12:** superseded. All 16 findings below are closed on branch `redesign/personal-portfolio`: the P0 and P1 bugs were fixed in `5b64d93` and `38d8805`, and the rest were fixed or removed with the personal-portfolio redesign (see `CHANGELOG.md`). The "do not implement" constraint no longer applies. Interactive mode, the first-visit hint, the Mission Complete banner, the Design Directions gallery, and the achievements carousel were removed. The Instagram enhancement plan is closed: the flip card, periodic table, and horizontal reel shipped in the new look, and the rest were dropped.

**Reviewer:** AG (Agent)  
**Scope:** Full codebase review — all components, data files, CSS, tests, and plans  
**Purpose:** Identify bugs, UX issues, missing features, and polish opportunities before Phase 3 implementation  
**Status:** 📋 Documentation Only — No code changes yet

---

## Executive Summary

The portfolio is **exceptionally well-built** — small focused components, data-driven architecture, TypeScript throughout, CSS-only animations, proper accessibility, print-ready. It's already ahead of most portfolios in code quality.

However, there are **3 critical bugs** that prevent key features from working, plus several UX gaps and polish items that should be addressed before Phase 3 implementation.

| Category | Count | Severity |
|----------|-------|----------|
| Critical bugs (features broken) | 3 | 🔴 P0 |
| UX issues (features work but wrong) | 4 | 🟡 P1 |
| Polish / discoverability | 5 | 🟢 P2 |
| Nice-to-have / resilience | 4 | 🔵 P3 |

---

## 🔴 Critical Bugs (P0 — Must Fix Before Phase 3)

### Bug 1: MissionComplete Double-Render (Never Shows Correctly)

**File:** `app/page.tsx` (lines 54–55)  
**Impact:** The MissionComplete banner appears twice or never — broken user experience

```tsx
<MissionComplete onMissionComplete={() => setShowMission(true)} />
{showMission && <MissionComplete />}
```

**Problem:**
- The first render passes `onMissionComplete` — but `MissionComplete` doesn't accept this prop, so it's silently ignored
- The second render only shows when `showMission` is `true`, but nothing ever sets it to `true`
- `MissionComplete` also manages its own visibility via an internal scroll listener
- Result: either two banners appear, or the banner never appears (because `showMission` starts as `false` and the callback is ignored)

**Fix:** Remove the first unconditional render. Keep just `{showMission && <MissionComplete />}` and set `showMission` to `true` initially, or render `<MissionComplete />` unconditionally (it handles its own visibility).

---

### Bug 2: Projects Section Ignores `interactiveMode` Prop

**File:** `app/page.tsx` → `app/components/Projects.tsx`  
**Impact:** Interactive mode (click-to-expand featured projects, skill-match micro-interactions) **does nothing for the Projects section**

```tsx
// In page.tsx:
<Projects interactiveMode={interactiveMode} />

// In Projects.tsx:
// Does not accept or forward 'interactiveMode' prop
```

**Problem:**
- `page.tsx` passes `interactiveMode` to `<Projects />`
- `Projects.tsx` doesn't accept or forward this prop
- `ProjectCard.tsx` has `interactiveMode` and `expanded` props wired, but they're never used because the prop chain is broken
- CSS `.interactive-mode .project-card--featured` is defined in `globals.css` but never applied because the class is never added
- The entire interactive mode feature (one of the core Instagram-inspired features) is **dead code for the Projects section**

**Fix:** Wire `interactiveMode` from `page.tsx` → `Projects.tsx` → `ProjectCard.tsx`. Add the `interactive-mode` class to the root `<div>` in `page.tsx`.

---

### Bug 3: ScrollProgressBar Ignores `width` Prop (Dead Code + Duplicate Calculation)

**File:** `app/page.tsx` → `app/components/ScrollProgressBar.tsx`  
**Impact:** Two independent scroll calculations running simultaneously; CSS `width` transition never triggered

```tsx
// In page.tsx:
<ScrollProgressBar width={scrollWidth} />  // width prop passed but ignored

// In ScrollProgressBar.tsx:
// Calculates its own 'progress' state from scroll position
// Uses transform: scaleX() instead of width
```

**Problem:**
- `page.tsx` computes `scrollWidth` and passes it as `width` prop
- `ScrollProgressBar` doesn't accept a `width` prop at all (TypeScript warning)
- The component calculates its own `progress` state and uses `transform: scaleX()`
- The CSS defines `transition: width 100ms linear` but the component uses `transform` — the CSS is dead code
- Two independent scroll calculations run simultaneously (page.tsx's + component's)

**Fix:** Either accept the `width` prop in the component and use it (matching the CSS), or remove the `width` prop from `page.tsx` since the component already works correctly.

---

## 🟡 UX Issues (P1 — Should Fix)

### Issue 4: Double SocialProof — Badge Appears Twice on Desktop

**Files:** `app/page.tsx` (unconditional render) + `app/components/Header.tsx` (responsive `hidden lg:inline-flex`)  
**Impact:** On desktop, the social proof badge appears twice — once in the page body and once in the header

**Problem:**
- `page.tsx` renders `<SocialProof />` unconditionally (visible on all screen sizes)
- `Header.tsx` renders `<SocialProof />` inside `hidden lg:inline-flex` (visible on lg+ only)
- On mobile: badge appears twice (page body + hidden header version)
- On desktop: badge appears twice (page body + header)

**Fix:** Remove the `<SocialProof />` from `page.tsx`. Keep only the Header version (properly responsive).

---

### Issue 5: "See Projects" Link Hidden on Mobile

**File:** `app/page.tsx` (CTA row)  
**Impact:** Mobile users who land on the hero can't jump to projects

```tsx
<a href="#projects" className="hidden px-2 py-3 text-sm font-medium ...">
```

**Problem:**
- The "See projects" link has `hidden` class — invisible on mobile
- Mobile CTA row shows SaveResumeButton + Email, but no "See projects" link
- First-time mobile users have no way to jump to projects

**Fix:** Remove `hidden` from the "See projects" link. Show it on mobile too (smaller text or stacked layout).

---

### Issue 6: FirstVisitHint and MissionComplete Could Overlap

**Files:** `app/components/FirstVisitHint.tsx` (positioned `bottom-20`) + `app/components/MissionComplete.tsx` (positioned `bottom-1.5rem`)  
**Impact:** If the page is short enough that the user scrolls to bottom quickly, the MissionComplete banner could overlap the FirstVisitHint

**Problem:**
- FirstVisitHint is at `bottom-20` (fixed, ~80px from bottom)
- MissionComplete is at `bottom-1.5rem` (fixed, ~24px from bottom)
- On short pages, these two fixed elements would overlap visually

**Fix:** Add logic to hide FirstVisitHint when MissionComplete is visible (or vice versa). Or position MissionComplete higher when the hint is showing.

---

### Issue 7: ScrollProgressBar Uses `transform` but CSS Defines `width` Transition

**File:** `app/components/ScrollProgressBar.tsx` + `app/globals.css`  
**Impact:** CSS `width` transition is dead code; visual inconsistency between CSS intent and implementation

**Problem:**
- CSS: `transition: width 100ms linear` — expects width changes
- Component: `style={{ transform: `scaleX(${progress})` }}` — uses transform
- The bar animates via `transform: scaleX()` which works, but the CSS `width` property is dead code
- This creates confusion for future maintainers

**Fix:** Either wire `width` in the component to match the CSS, or remove the CSS `width` transition.

---

## 🟢 Polish / Discoverability (P2)

### Polish 8: PanelGlow Runs a Global `pointermove` Listener Constantly

**File:** `app/components/PanelGlow.tsx`  
**Impact:** Minor performance waste on long pages with many panels

**Problem:**
- PanelGlow attaches a `pointermove` listener to `document` that fires on **every mouse movement** across the entire page
- It checks `target.closest('.panel')` or `target.closest('.magnet')` but the listener fires regardless
- On a long portfolio page with many panels, this fires hundreds of times per second unnecessarily

**Fix (Phase 3 item #1):** Use `pointerenter`/`pointerleave` on each `.panel` to start/stop listening. Or use IntersectionObserver to only listen when panels are visible.

---

### Polish 9: Interactive Mode Discovery — ⌘I Hidden from Users

**File:** No component currently surfaces the ⌘I shortcut  
**Impact:** Power users will never discover interactive mode

**Problem:**
- The ⌘I keyboard shortcut is completely hidden
- FirstVisitHint shows ⌘K but not ⌘I
- There's no footer hint, no settings option, no contextual tooltip

**Fix (Phase 3 item #3):** Add a subtle "Press ⌘I for interactive mode" hint in the footer or as a toggleable settings option. Show it briefly after the FirstVisitHint is dismissed.

---

### Polish 10: Mobile Menu Lacks Full Focus Trapping

**File:** `app/components/Header.tsx`  
**Impact:** Accessibility issue — Tab can escape to page content behind the menu

**Problem:**
- When the mobile menu opens, pressing Tab cycles through menu items but can escape to the page content behind
- Escape key closes the menu (already implemented)
- Shift+Tab doesn't wrap to the first menu item
- Focus isn't confined to menu items

**Fix (Phase 3 item #2):** Trap focus within the mobile menu when open. Tab cycles through menu items, Shift+Tab wraps to first item.

---

### Polish 11: No `interactive-mode` Class on Root Element

**File:** `app/globals.css` defines `.interactive-mode .project-card--featured` but no `.interactive-mode` on root `<div>` in `page.tsx`  
**Impact:** CSS rules for interactive mode can never apply to the root level

**Problem:**
- `globals.css` defines `.interactive-mode` scoped rules (`.interactive-mode .project-card--featured`, `.interactive-mode .project-card.expanded`)
- `page.tsx`'s root `<div>` never receives the `interactive-mode` class
- The Hero component sets `interactive-mode--hero` but this class may not be defined in CSS

**Fix (Phase 3 item #4):** Add `interactive-mode` class to the root `<div>` in `page.tsx` when `interactiveMode` is true. Ensure `.interactive-mode` and `.interactive-mode--hero` CSS rules exist in `globals.css`.

---

### Polish 12: Footer Hidden in Print — Social Links Unavailable

**File:** `app/components/Footer.tsx` has `no-print` class  
**Impact:** In print mode, users can't see social links

**Problem:**
- Footer has `no-print` class — hidden in print
- The Contact section has email but no social links
- A printed résumé has no way to reference social profiles

**Fix:** Add social links to the Contact section that show in print mode, or add a print-only footer with social links.

---

## 🔵 Nice-to-Have / Resilience (P3)

### Enhancement 13: No Error Boundary

**Impact:** If any component crashes, the entire portfolio is blank

**Problem:** No error boundary exists. A single null reference in a component would show a white page.

**Fix:** Add a simple error boundary that shows "Something went wrong" with a retry button.

---

### Enhancement 14: HeroNetwork Uses `requestIdleCallback` Without Fallback

**File:** `app/components/HeroNetwork.tsx`  
**Impact:** Network never loads on older browsers

**Problem:**
```tsx
if (window.requestIdleCallback) {
  const id = window.requestIdleCallback(start, { timeout: 2000 })
```
If `requestIdleCallback` is not available (older browsers), the network never loads.

**Fix:** Add a `setTimeout` fallback.

---

### Enhancement 15: No Custom 404 Page Matching Control Room Aesthetic

**Impact:** Next.js shows a default "404 | This page could not be found"

**Problem:** `app/not-found.tsx` exists but likely uses a basic design, not matching the Control Room aesthetic.

**Fix:** Create a custom 404 page matching the Control Room aesthetic with navigation links.

---

### Enhancement 16: `headlineFocus` Split Edge Case

**File:** `app/components/Hero.tsx`  
**Impact:** If `headlineFocus` is an empty string, split returns individual characters

**Problem:**
```tsx
config.headline.split(config.headlineFocus)
```
If `headlineFocus` is empty string, `split('')` returns an array of individual characters, and `[0]` is the first character.

**Fix:** Add validation for empty `headlineFocus` — use the full headline as fallback.

---

## ✅ What's Working Great (Keep As-Is)

These are the portfolio's strongest features — no changes needed:

1. **Living Network hero** — Canvas-based node network with BFS fault tracing
2. **Skills Matrix (periodic table)** — Interactive skill selection with matching highlights
3. **CommandPalette (⌘K)** — Full navigation covering all sections, roles, projects, skills, social links
4. **Results panels with animated bars** — Before/after metrics with CountUp animation
5. **Accessibility** — Skip-to-content, aria-labels, aria-pressed, `<dialog>`, proper landmarks
6. **Print styles** — Full light-mode résumé output, 3 A4 pages
7. **CSS-only animations** — No heavy animation libraries (~38KB saved)
8. **Data-driven architecture** — All content in `app/data/`, no hardcoded JSX
9. **Respects `prefers-reduced-motion`** — Every animation component checks this
10. **Progressive enhancement** — Static HTML holds all content, animations are enhancements

---

## Recommended Fix Priority

| Priority | Issue | Files | Effort | Impact |
|----------|-------|-------|--------|--------|
| **P0** | MissionComplete double-render | `app/page.tsx` | 5 min | Critical — banner never shows |
| **P0** | Projects ignores interactiveMode | `app/page.tsx`, `Projects.tsx`, `ProjectCard.tsx` | 15 min | Critical — interactive mode broken |
| **P0** | ScrollProgressBar unused width prop | `app/page.tsx`, `ScrollProgressBar.tsx` | 5 min | Minor — dead code |
| **P1** | Double SocialProof | `app/page.tsx`, `Header.tsx` | 5 min | UX — badge appears twice on desktop |
| **P1** | "See projects" hidden on mobile | `app/page.tsx` | 5 min | UX — mobile users can't navigate |
| **P1** | FirstVisitHint / MissionComplete overlap | `FirstVisitHint.tsx`, `MissionComplete.tsx` | 10 min | UX — visual clash |
| **P2** | PanelGlow performance | `PanelGlow.tsx` | 20 min | Performance — constant listener |
| **P2** | Interactive mode hint | `Footer.tsx` or new component | 10 min | Discoverability |
| **P2** | Mobile menu focus trapping | `Header.tsx` | 15 min | Accessibility |
| **P2** | Interactive mode CSS missing | `page.tsx`, `globals.css` | 10 min | Feature completeness |
| **P3** | Error boundary | New component | 10 min | Resilience |
| **P3** | HeroNetwork fallback | `HeroNetwork.tsx` | 5 min | Browser compatibility |
| **P3** | Custom 404 page | `app/not-found.tsx` | 15 min | Professionalism |
| **P3** | `headlineFocus` validation | `Hero.tsx` | 5 min | Edge case |
| **P3** | Print social links | `Footer.tsx`, `Contact.tsx` | 10 min | Print usability |

**Total P0 + P1 effort: ~50 minutes** — These should be fixed before any Phase 3 work.

---

## Pre-existing Test Status

From the most recent test run:

- **9 of 10 test suites pass** (60 of 61 tests)
- **FAIL: `CommandPalette.test.tsx`** — 1 test fails: `window.print` is "not implemented" in jsdom. This is fixable by mocking `window.print` as a no-op.
- **PASS: `accessibility.test.tsx`** — Previously failing, now passing (after layout fix). The `console.error` about HeroNetwork updates in tests is a warning, not a failure.

---

## Cross-Reference with Existing Plans

| Finding | Related Plan Doc | Status |
|---------|-----------------|--------|
| MissionComplete double-render | Handoff doc — "Phase 3 — NOT YET IMPLEMENTED" | Unaddressed |
| Projects ignores interactiveMode | Handoff doc — Bug #2 | Unaddressed |
| SocialProof double-render | Handoff doc — Bug #3 | Unaddressed |
| PanelGlow performance | Handoff doc — Phase 3 item #1 | Planned but not started |
| Mobile menu focus trapping | Handoff doc — Phase 3 item #2 | Planned but not started |
| Interactive mode hint | Handoff doc — Phase 3 item #3 | Planned but not started |
| Instagram enhancements (6 pending) | `doc/implementation/instagram-implementation-plan.md` | Not started |

---

## Summary

The portfolio is already **production-quality** in architecture, accessibility, and code quality. The 3 critical bugs prevent key features from working, and the P1 UX issues reduce the experience on mobile. Fixing P0 + P1 (~50 minutes) would bring the portfolio from "great but broken in places" to "production-ready."

**Recommendation:** Fix all P0 bugs first, then P1 UX issues, then proceed with Phase 3 polish. Phase 3 polish and Instagram enhancements can be interleaved once the foundation is solid.

---

*Document created: 2026-11-11*  
*Last reviewed: 2026-11-11*  
*Next action: Awaiting user decision on which priorities to implement*
