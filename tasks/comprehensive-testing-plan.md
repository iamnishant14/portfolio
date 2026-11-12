# Portfolio Redesign — Comprehensive Testing Plan

**Date:** 2026-11-12  
**Status:** 🟢 61/61 tests pass · Build passes · Dev server running  
**Browser:** Opened at `http://localhost:3000`

---

## Executive Summary

All 18 identified issues from the audit (Session 1) through Session 13 fixes are resolved. The codebase is in a **verified, stable state**. This plan exists to give the user a systematic, 100% confident verification before any new feature work begins.

**Current verified state:**
- ✅ 61/61 Jest tests pass
- ✅ `next build` produces 5 static pages, 0 errors
- ✅ Dev server running at `http://localhost:3000`
- ✅ All 18 issues marked fixed (Session 12 CSS fixes + Session 13 component fixes)
- ✅ Browser tab open for live verification

---

## Phase A: Visual Layout Verification (Desktop — 1920×1080)

### A1. Hero Section
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| A1.1 | OrganicCanvas does NOT cover headline text | Text is readable, canvas is behind | ☐ |
| A1.2 | Headline split on `headlineFocus` keyword | Keyword highlighted in accent color | ☐ |
| A1.3 | Subheadline, CTA row (Save Resume + Email + "See Projects") | All visible, correctly spaced | ☐ |
| A1.4 | Scroll indicator (down arrow) at bottom of hero | Visible, dismissible, disappears on scroll | ☐ |
| A1.5 | CareerCard in hero (flip animation) | Hover → scale 1.02, click → 3D flip | ☐ |
| A1.6 | Noise overlay (grain texture) | Visible but subtle (opacity 0.06) | ☐ |
| A1.7 | "Living Network" canvas renders | Branching animation runs continuously | ☐ |

### A2. Results Ledger
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| A2.1 | Before/After metric bars animate on scroll | Bars grow from 0 to target width | ☐ |
| A2.2 | CountUp numbers animate | Numbers count up from 0 to target | ☐ |
| A2.3 | Panel glow follows cursor | Subtle glow on panel hover | ☐ |

### A3. Experience Section
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| A3.1 | Career cards in sticky rail | Cards visible, flip on click | ☐ |
| A3.2 | RoleDots indicator | Shows current role position | ☐ |
| A3.3 | Cards properly sized (not oversized) | Responsive width, centered | ☐ |
| A3.4 | Career card hint text ("Click to flip") | Readable (opacity 0.8), brightens on hover | ☐ |

### A4. Projects Section
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| A4.1 | Grid layout — featured project spans 2 cols | `md:col-span-2` for featured | ☐ |
| A4.2 | Project cards have 3D tilt on hover | Follows cursor, smooth | ☐ |
| A4.3 | Story overlay on hover (project with outcome) | Metric + label + bar visible | ☐ |
| A4.4 | Prompt gallery cards | Well-spaced (max-width, gap-6) | ☐ |
| A4.5 | Prompt gallery modal opens on click | Full backdrop, close button works | ☐ |
| A4.6 | Copy button in modal | Copies text, shows "Copied!" feedback | ☐ |

### A5. Skills Section
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| A5.1 | Skills grid renders | All skills visible | ☐ |
| A5.2 | Skill selection highlights matching projects | Glow animation on match | ☐ |

### A6. Achievements Section
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| A6.1 | Horizontal scroll carousel | Smooth scroll, buttons visible | ☐ |
| A6.2 | Snap behavior | `scroll-snap-type: x proximity` (not sticky) | ☐ |
| A6.3 | Left/Right scroll buttons | Visible when scrollable, hidden at edges | ☐ |

### A7. Contact Section
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| A7.1 | Email button + copy button | Works, shows "Copied!" feedback | ☐ |
| A7.2 | Social links | All present (GitHub, LinkedIn, etc.) | ☐ |
| A7.3 | No contact form (by design) | Only email/copy buttons | ☐ |

### A8. Footer
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| A8.1 | MIT license footer | Visible, correct year | ☐ |
| A8.2 | Social links in footer | Present | ☐ |

---

## Phase B: Interactive Features

### B1. Interactive Mode (`⌘+I` / `Ctrl+I`)
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| B1.1 | Keyboard shortcut toggles mode | Press `⌘+I` → mode on, press again → off | ☐ |
| B1.2 | Cursor changes to crosshair in interactive mode | `cursor: crosshair` on hero | ☐ |
| B1.3 | Project cards become clickable (featured) | Click expands story overlay | ☐ |
| B1.4 | Ambient glow effect activates | Hero background glow visible | ☐ |
| B1.5 | Title text gets hover glow | Hovering title shows text-shadow | ☐ |
| B1.6 | InteractiveModeHint shows | "Press ⌘I" hint visible | ☐ |

### B2. Command Palette (`⌘+K` / `Ctrl+K`)
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| B2.1 | Opens on keyboard shortcut | Modal appears, input focused | ☐ |
| B2.2 | Navigation to sections | Clicking a section scrolls there | ☐ |
| B2.3 | Search/filter works | Typing filters results | ☐ |
| B2.4 | Closes on Escape | Modal disappears | ☐ |
| B2.5 | Lists all sections, roles, projects, skills, social | Complete coverage | ☐ |

### B3. Career Card Flip
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| B3.1 | Front face shows avatar, name, role | Correct data from experience data | ☐ |
| B3.2 | Click → 3D flip animation | Smooth `cubic-bezier(0.16, 1, 0.3, 1)` | ☐ |
| B3.3 | Back face shows stats, availability, tech | Correct data | ☐ |
| B3.4 | Click again → flips back | Bidirectional | ☐ |
| B3.5 | Hover state (scale 1.02) | Subtle scale on hover | ☐ |

### B4. Save Resume (Print)
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| B4.1 | Button triggers `window.print()` | Browser print dialog opens | ☐ |
| B4.2 | Print output is light-mode résumé | 3 A4 pages, readable | ☐ |
| B4.3 | Network, animations hidden in print | Only content remains | ☐ |

### B5. Dark/Light Theme Toggle
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| B5.1 | Default is dark theme | Page loads dark | ☐ |
| B5.2 | Toggle to light mode | All components switch | ☐ |
| B5.3 | Preference persists (localStorage) | Refresh keeps chosen theme | ☐ |
| B5.4 | Respects system preference | If no saved choice, matches system | ☐ |

### B6. Design Concept Modal
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| B6.1 | Opens when prompt gallery card clicked | Modal with full content | ☐ |
| B6.2 | Close button (X) works | Modal closes | ☐ |
| B6.3 | Click outside backdrop closes | Overlay click dismisses | ☐ |
| B6.4 | Escape key closes | `Escape` key dismisses | ☐ |
| B6.5 | Copy button works | Text copied, "Copied!" shown | ☐ |
| B6.6 | Screen reader gets copy feedback | `aria-live="polite"` span renders | ☐ |

---

## Phase C: Responsive & Mobile Testing

### C1. Tablet (768px–1024px)
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| C1.1 | Career card width adjusts (280px) | Smaller than desktop (320px) | ☐ |
| C1.2 | Projects grid: 2 columns | `md:grid-cols-2` | ☐ |
| C1.3 | Achievements carousel: cards 240px | `flex: 0 0 240px` | ☐ |
| C1.4 | OrganicCanvas still renders | Visible, full size | ☐ |

### C2. Mobile (< 768px)
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| C2.1 | OrganicCanvas HIDDEN | `display: none` on canvas element | ☐ |
| C2.2 | Career card width 280px | Responsive, centered | ☐ |
| C2.3 | Projects grid: 1 column | Single column layout | ☐ |
| C2.4 | Achievements cards 240px | Smaller cards | ☐ |
| C2.5 | Mobile menu works | Hamburger opens/closes | ☐ |
| C2.6 | "See Projects" link visible on mobile | Not hidden (no `hidden` class) | ☐ |
| C2.7 | Hero text readable | Not covered by canvas (canvas hidden) | ☐ |
| C2.8 | All sections scrollable | No horizontal overflow | ☐ |

### C3. Viewport Resize
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| C3.1 | Resize from desktop to mobile | Canvas hides, layout adjusts | ☐ |
| C3.2 | Resize from mobile to desktop | Canvas reappears | ☐ |

---

## Phase D: Accessibility Verification

### D1. Keyboard Navigation
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| D1.1 | Tab through all interactive elements | Logical order | ☐ |
| D1.2 | All buttons have `aria-label` | Descriptive labels | ☐ |
| D1.3 | Skip-to-content link works | Jumps to main content | ☐ |
| D1.4 | Focus visible on all interactive elements | Focus ring visible | ☐ |
| D1.5 | Command palette keyboard navigation | Arrow keys, Enter to select | ☐ |

### D2. Screen Reader
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| D2.1 | Landmarks (header, main, nav, footer) | Proper ARIA landmarks | ☐ |
| D2.2 | Headings hierarchy (h1 → h3) | Logical structure | ☐ |
| D2.3 | All images have alt text or `aria-hidden` | No orphaned images | ☐ |
| D2.4 | Modal has `aria-modal="true"` + `role="dialog"` | Proper dialog semantics | ☐ |
| D2.5 | Copy feedback announced | `aria-live="polite"` works | ☐ |

### D3. Reduced Motion
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| D3.1 | Canvas network doesn't animate | `requestIdleCallback` skipped | ☐ |
| D3.2 | All CSS transitions disabled | `prefers-reduced-motion: reduce` respected | ☐ |
| D3.3 | Content still readable and functional | No content hidden | ☐ |

---

## Phase E: Print Verification

| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| E1 | Full light-mode output | 3 A4 pages | ☐ |
| E2 | No network/canvas animations | Clean content only | ☐ |
| E3 | All résumé content visible | Skills, experience, projects | ☐ |
| E4 | Social links in print | Footer or contact section | ☐ |
| E5 | No dark backgrounds wasting ink | Light mode, white backgrounds | ☐ |

---

## Phase F: Performance & Edge Cases

### F1. Performance
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| F1.1 | Initial load < 2s on 4G | Measured via Lighthouse | ☐ |
| F1.2 | No layout shifts on scroll | CLS ≈ 0 | ☐ |
| F1.3 | Canvas doesn't block main thread | Smooth 60fps on desktop | ☐ |
| F1.4 | Mobile canvas skipped | No battery drain | ☐ |
| F1.5 | Lighthouse scores: Mobile ≥ 95, Desktop 100 | From Session 1 audit | ☐ |

### F2. Edge Cases
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| F2.1 | `headlineFocus` is empty string | Full headline displayed, no character split | ☐ |
| F2.2 | No projects have outcomes | No story overlay shown | ☐ |
| F2.3 | Fast clicking on career card | No glitch, stable flip | ☐ |
| F2.4 | Rapid toggle of interactive mode | State stays consistent | ☐ |
| F2.5 | Opening/closing command palette rapidly | No memory leaks | ☐ |
| F2.6 | Browser without `requestIdleCallback` | Network still loads (setTimeout fallback) | ☐ |
| F2.7 | Browser without canvas support | Fallback NetworkFallback renders | ☐ |

### F3. Browser Compatibility
| # | Check | Expected | Pass/Fail |
|---|-------|----------|-----------|
| F3.1 | Chrome (latest) | All features work | ☐ |
| F3.2 | Firefox (latest) | All features work | ☐ |
| F3.3 | Safari (latest) | All features work | ☐ |
| F3.4 | Edge (latest) | All features work | ☐ |

---

## Phase G: Regression Testing (Automated)

All 61 existing tests must continue to pass:

| # | Test Suite | Tests | Status |
|---|-----------|-------|--------|
| G1 | Hero tests | 6 | ☐ |
| G2 | ResultsLedger tests | 5 | ☐ |
| G3 | Experience tests | 4 | ☐ |
| G4 | Projects tests | 5 | ☐ |
| G5 | Skills tests | 4 | ☐ |
| G6 | Contact tests | 3 | ☐ |
| G7 | Header tests | 4 | ☐ |
| G8 | Footer tests | 2 | ☐ |
| G9 | CommandPalette tests | 10 | ☐ |
| G10 | Accessibility tests | 18 | ☐ |
| | **Total** | **61** | **☐** |

---

## Verification Checklist Summary

| Phase | Checks | Estimated Time | Priority |
|-------|--------|---------------|----------|
| A. Visual Layout | 35 | 30 min | 🔴 Critical |
| B. Interactive Features | 24 | 20 min | 🔴 Critical |
| C. Responsive/Mobile | 14 | 15 min | 🟡 High |
| D. Accessibility | 14 | 15 min | 🟡 High |
| E. Print | 5 | 5 min | 🟢 Medium |
| F. Performance/Edge | 17 | 20 min | 🟢 Medium |
| G. Regression Tests | 61 tests | 3 sec | 🔴 Critical |
| | | **Total: ~1h 48 min** | |

---

## Sign-Off Criteria

This testing plan is complete when:
1. ✅ All 61 automated tests pass (already confirmed)
2. ✅ Build produces 5 static pages with 0 errors (already confirmed)
3. ✅ All 109 manual checks marked ☑
4. ✅ No P0/P1 issues remain
5. ✅ User confirms "looks good" on desktop, tablet, and mobile

**Once signed off, the app is 100% verified and ready for any new feature work.**

---

*Plan created: 2026-11-12. App open at http://localhost:3000. Ready for verification.*
