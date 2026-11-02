# Accessibility Guide

The site includes:

1. **Semantic HTML:** landmarks, one main heading, and lists and headings that match the content.
2. **Labeled controls:** form fields have labels, and icon buttons have accessible names.
3. **Keyboard access:** a skip link at the top of every page, and visible focus styles.
4. **Reduced motion:** animations respect the visitor's system setting.

## Automated checks

`npm test` includes `__tests__/accessibility.test.tsx`, which runs [axe](https://github.com/dequelabs/axe-core) on the home and 404 pages using `jest-axe`. CI runs these tests on every pull request.

These tests can't check color contrast, because the test environment has no layout. Contrast and visual issues need a browser check.

## Browser checks

Results from the live home page on 2026-11-02:

| Check | Result |
|-------|--------|
| Lighthouse accessibility, mobile and desktop | 100 |
| axe in a browser, dark theme | No violations |
| axe in a browser, light theme | No violations; 25 elements couldn't be measured because other elements overlap them |
| Calculated contrast of each theme's text colors on its backgrounds | All at least 4.74:1, above the 4.5:1 AA minimum |

Not tested: a physical phone, a screen reader, or a full keyboard walkthrough.

To test the light theme, reload the page with it selected. Running axe straight after switching themes can report false contrast failures while colors are changing.
