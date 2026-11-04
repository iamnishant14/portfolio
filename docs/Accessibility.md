# Accessibility Guide

The site includes:

1. **Semantic HTML:** landmarks, one main heading, and lists and headings that match the content.
2. **Labeled controls:** icon buttons have accessible names, and copying the email is announced.
3. **Keyboard access:** a skip link at the top of every page, and visible focus styles.
4. **Reduced motion:** with the system setting on, nothing animates and no content waits to appear.
5. **Safe loading:** content is visible in the static HTML, so a failed script can't hide it.

## Automated checks

`npm test` includes `__tests__/accessibility.test.tsx`, which runs [axe](https://github.com/dequelabs/axe-core) on the home and 404 pages using `jest-axe`. CI runs these tests on every pull request.

`npm run check:site` also runs in CI. It checks the closed menu can't be focused, Escape returns focus to the menu button, and pages don't scroll sideways at 320 and 375 px.

These tests can't check color contrast, because the test environment has no layout. Contrast and visual issues need a browser check.

## Browser checks

Results for the redesign, run on a local build rather than the live site:

| Check | Date | Result |
|-------|------|--------|
| Lighthouse accessibility, mobile and desktop | 2026-11-04, three runs each | 100 |
| axe in Chrome, both themes at 1440, 1024, 768, and 375 px, on the page, with a skill selected, and with the palette open | 2026-11-04, before the résumé download | No violations |
| axe in Playwright's WebKit 27.2, both themes at 1440 px | 2026-11-04, before the résumé download | No violations |
| Calculated contrast of text colors on the page background | 2026-11-02, before the Control Room colors | Lowest is 5.40:1 in light and 5.87:1 in dark, above the 4.5:1 AA minimum |

The hero network runs continuously with no Pause button, by Nishant's choice, so the page doesn't meet WCAG 2.2.2. It stops off screen, and reduced motion replaces it with a still picture, including on a page that's already open (tested with Chrome's emulation).

Not tested: a physical phone, a screen reader, real Safari, Firefox, the real system reduced-motion setting, or a full keyboard walkthrough.

To test the light theme, reload the page with it selected. Running axe straight after switching themes can report false contrast failures while colors are changing.
