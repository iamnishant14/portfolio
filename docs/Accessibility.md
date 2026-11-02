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

Run Lighthouse and axe on a preview deployment, in both dark and light themes, before launch. The target is a score of 90+ with no serious axe issues.

**This hasn't been done yet,** so color contrast is unconfirmed.
