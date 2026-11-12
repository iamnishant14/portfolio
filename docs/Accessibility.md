# Accessibility Guide

The target is WCAG 2.2 AA. This guide covers the Signal design.

1. **Semantic HTML:** landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1`, and every section labelled by its heading with `aria-labelledby`.
2. **Labelled controls:** the home mark and the theme switch have `aria-label` names. The theme switch names the theme it switches to.
3. **Focus:** every interactive element shows a 2px accent outline with a 3px offset. In-page links scroll smoothly and then move focus to the target.
4. **The 3D field:** the canvas is `aria-hidden` and ignores pointer events. All content is real HTML above it.
5. **Reduced motion:** with `prefers-reduced-motion: reduce`, there is no smooth scroll, no name intro, no title reveals and no magnetic buttons. The field holds still and redraws only when the page scrolls.
6. **Continuous motion (WCAG 2.2.2):** the field spins in the hero with no Pause button. It stops when the tab is hidden, and reduced motion holds it still.
7. **Without JavaScript:** all content shows. A script hides the name for its intro only when motion is allowed, and shows it again after 2.5 s if the motion code never runs.
8. **Contrast:** `DESIGN.md` lists each text colour with its contrast in both themes. The accent switches to a deep teal on the light theme, because cyan text fails there.

## Automated checks

`npm run e2e` runs Playwright against the built site at 390, 768 and 1280 px in both themes. It checks:

- Every section renders with no console errors and no sideways scroll.
- The theme switch flips the theme and remembers it.
- With reduced motion, the name shows at once and the field holds still.

## Browser checks

| Check | Date | Result |
|-------|------|--------|
| Lighthouse accessibility, mobile and desktop | 2026-11-12 | 100 |
| Lighthouse performance | 2026-11-12 | Mobile 96–97, desktop 94 |

## Known gaps

- There is no skip link. The header has only a few links, but a skip link would still help keyboard users.
- The field has no Pause button (item 6).
- There is no automated axe run. Earlier designs used `jest-axe`; the Signal rebuild has not added it back.
- Not tested: a physical phone, a screen reader, real Safari, Firefox, or a full keyboard walkthrough.
