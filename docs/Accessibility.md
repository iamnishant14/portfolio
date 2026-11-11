# Accessibility Guide

The Control Room redesign incorporates accessibility into its core design:

1. **Semantic HTML:** Landmarks (`header`, `main`, `section`, `footer`), single `h1` heading, sticky rail headings with `aria-labelledby`, and semantic lists.
2. **Labeled controls:** Icon buttons have descriptive `aria-label` names, and copying the email is announced politely to screen readers.
3. **Keyboard access & Command Palette:**
   - Skip link at the top of the page.
   - Command palette (`Ctrl+K` / `Cmd+K`) implemented with a native modal `<dialog>` that traps focus, handles arrow key navigation, closes on `Escape`, and restores focus to the opener.
4. **Interactive Skill Explorer:**
   - Skill chips use `aria-pressed` to indicate selection state.
   - Usage changes are announced politely through an always-mounted `role="status"` element.
5. **Reduced motion:**
   - With `prefers-reduced-motion: reduce`, all reveal animations and transform shifts are disabled.
   - The canvas network is replaced with a still SVG fallback (`NetworkFallback.tsx`).
   - Theme wipes and button pulls are instant.
6. **Network Animation (WCAG 2.2.2 Note):**
   - The hero network canvas runs continuously without a visible Pause button by design.
   - It pauses drawing when scrolled out of view (via `IntersectionObserver`) and when the browser tab is hidden (via `visibilitychange`).
   - With reduced motion turned on, the canvas does not render and shows a still SVG.
7. **Safe loading:** All content is visible in the server-rendered HTML. No `opacity-0` is present in static markup, ensuring full visibility even if JavaScript is disabled.

## Automated checks

`npm test` includes `__tests__/accessibility.test.tsx`, which runs [axe](https://github.com/dequelabs/axe-core) on the home and 404 pages using `jest-axe`, and `__tests__/CommandPalette.test.tsx` which tests axe violations on the open palette.

`npm run check:site` runs in CI using Playwright. It checks:
- Closed menu links cannot be focused.
- Escape returns focus to the opener.
- Touch controls are at least 24 px at 375 px and 1440 px.
- Focus is never hidden under the sticky header when tabbing forwards or backwards.
- Every role and company is visible in print.
- Results and roles maintain opacity 1 with reduced motion.

## Browser checks

Results for the Control Room redesign:

| Check | Date | Result |
|-------|------|--------|
| Lighthouse accessibility, mobile and desktop | 2026-11-04, three runs each | 100 |
| axe in Chrome, both themes at 1440, 1024, 768, and 375 px, with a skill selected and palette open | 2026-11-04 | No violations |
| axe in Playwright's WebKit 27.2, both themes at 1440 px | 2026-11-04 | No violations |
| Calculated contrast of text colors on the lowest-contrast surface (`raised`) | 2026-11-04 | Dark theme: `ink` 13.8:1, `muted` 6.3:1, `accent` 8.6:1. Light theme: `ink` 15.1:1, `muted` 5.5:1, `accent` 5.2:1. All exceed WCAG AA 4.5:1. |
| A4 and Letter print | 2026-11-04 | Formats cleanly into exactly 3 pages with all roles and text visible |

The hero network runs continuously with no Pause button, by Nishant's choice, so the page doesn't meet WCAG 2.2.2. It stops off screen, and reduced motion replaces it with a still picture, including on a page that's already open (tested with Chrome's emulation).

Not tested: a physical phone, a screen reader, real Safari, Firefox, the real system reduced-motion setting, or a full keyboard walkthrough.
