# Implementation Review

First reviewed 2026-11-02 against the plans and `NishantResume.pdf`. Updated the same day after the fixes and first redesign, on 2026-11-03 for the second redesign, and on 2026-11-04 for the Control Room release. The original findings are in the git history of this file.

## Status

**The site is live at <https://iamnishant14.vercel.app>.** `npm run build`, `npm run lint`, `npm test`, and `tsc` all pass, and `npm audit --omit=dev` reported no vulnerabilities when last run. The [Control Room redesign](redesign/control-room.md) is merged in PR #6, and the live address serves that build, `a01ee38`. The second redesign, merged in PR #5, never reached the live address.

## Decisions made

| Decision | Outcome | Why |
|----------|---------|-----|
| Next.js or Vite | Next.js with static export | Most complete code, pre-rendered pages, and no server |
| Radial skill charts | Replaced by grouped skills | Self-rated percentages are not evidence of skill |
| Blog | Removed until there are posts | An empty page looks unfinished |
| Résumé PDF | The private PDF stays out of the repo; a separately made 1-page version is published | The private one contains contact details |
| Public details | Email, JPMorgan Chase figures, and the internal project name stay on the site | Confirmed by Nishant on 2026-11-04; the phone number stays off |
| License | MIT for the whole repository, including the content in `app/data/` | Chosen by Nishant |
| Job history | LinkedIn's dates, except the Associate end date stays Jan 2024 | The résumé PDF has older dates and should be updated to match |
| Early roles | Technology Intern, Software Engineer, and Software Engineer II share one entry | The résumé has no separate details for them; nothing was invented |
| Experience detail | Every résumé bullet shows on screen | Requested by Nishant; this replaced the print-only bullets in the spec and raised the phone page budget to 8,500 px |
| Visual direction | Control Room | Replaces the Annual Report; built and verified across Steps 0–5 |
| Contact form | Removed | Confirmed by Nishant; visitors use the email link or copy button |
| Current look | Control Room | Live since 2026-11-04, with automated checks passing; real Safari, a phone, and screen readers are still untested, and Firefox is skipped for now |
| Animation | CSS instead of Framer Motion | Saves 38 KB; softened on 2026-11-03 at Nishant's request |
| Hosting | Vercel | Chosen by Nishant after Cloudflare's setup kept creating a Worker |
| Site address | `iamnishant14.vercel.app` | Chosen by Nishant to match the GitHub username; a custom domain can replace it |

## Open items

### Needs your input

- **Project links and images** for AI Desk and Feed K.
- **Live address.** It updated for `a01ee38`, but earlier `main` builds didn't reach `iamnishant14.vercel.app`, and the cause isn't confirmed. Check the address after the next merge.
- **Résumé questions.** The Associate end date, and what the 97th percentile was for.

Formspree is dropped, because the redesign removes the form.

### To finish the launch

- Test on a real phone with 3–5 people.

### Lower priority

- `npm audit` reports low and moderate issues in development tools such as ESLint and Jest. They don't ship with the site.
- Move `components`, `data`, `hooks`, and `types` out of `app/`.
- Add analytics after launch. Plausible's hosted plan is paid, so choose a free option or revise the $0 budget.

## Resolved findings

| Area | Finding | Resolution |
|------|---------|------------|
| Build | Vite and Next.js apps shared the repo, creating stray routes | Vite code removed |
| Build | Broken path aliases, duplicate `metadata`, JSX in a `.ts` file, missing package, invalid Contact page | Fixed |
| Tooling | Lint could not start, and there were no tests | ESLint 9 and 19 Jest tests added |
| Tooling | No CI, and unused or misplaced dependencies | CI workflow added, Babel packages removed, test and type packages moved to `devDependencies` |
| SEO | No favicon, sharing image, `robots.txt`, or sitemap | Added, using `siteUrl` from `app/data/config.ts` |
| Accessibility | Skills list had invalid description list markup | Found by `jest-axe` and fixed |
| Security | Critical `next` and high `postcss` advisories | Upgraded to Next 16.4.3 |
| Security | Wildcard image setting allowed an open image proxy | Removed |
| Privacy | `git add .` could commit build output and the résumé | `.gitignore` updated |
| Content | Wrong links and placeholder project, skills, and bio | Replaced with résumé content; unverified Twitter link removed |
| Features | No résumé section, `config.social` unused, no 404 page | Added |
| Layout | Overlapping charts, no mobile menu, unreadable dark mode fields | Fixed |
| Theme | Wrong default, reset on reload in development, flash on load | Dark default, `useSyncExternalStore`, and an inline script |
| Navigation | Section links could land in the wrong place | Plain anchors and `data-scroll-behavior="smooth"` |
| Accessibility | Missing `<h1>`, nested `<main>`, unlabeled fields, dead project links | Fixed; skip link, focus styles, and reduced motion added |
| Cleanup | Unused `recharts`, `react-query`, and hook; duplicate types | Removed |
| Documents | Plans and README described Vite | Rewritten to match the code |

## How this was checked

**Run:** type checking, the build, lint, tests, and `npm audit`. In a browser, I checked the home page and 404 page, section links, the theme toggle across reloads, and layout at desktop and 375 px widths, in dark and light modes where relevant. I also printed the page to PDF with headless Chrome.

**Not run:**

- A test on a physical phone, with a screen reader, or a full keyboard walkthrough

**Second redesign, on 2026-11-03:** lint, 28 tests, the type check, the build, and all 23 browser checks passed on a local build. One mobile Lighthouse run scored 96/100/100/100. Animation timing was sampled in Chrome, including a fix for blocks arriving together after a jump to a section. Nobody has judged the motion by eye, dark mode wasn't re-checked by eye, and axe wasn't re-run in a browser after the content was added. Safari and Firefox are also untested.

Vercel's plan terms and Plausible's pricing are from memory and should be confirmed on their sites.

## Audit 2026-11-11 — New Findings

A full codebase audit was performed on 2026-11-11 covering all components, data files, CSS, tests, and plans. See [doc/review/audit-findings-2026-11-11.md](review/audit-findings-2026-11-11.md) for the complete report.

### Summary of new findings

| # | Finding | Severity | Status |
|---|---------|----------|--------|
| 1 | MissionComplete double-render in page.tsx | P0 Critical | Documented |
| 2 | Projects section ignores interactiveMode prop | P0 Critical | Documented |
| 3 | ScrollProgressBar ignores width prop (dead code) | P0 Critical | Documented |
| 4 | Double SocialProof — appears in header AND page body | P1 UX | Documented |
| 5 | "See projects" link hidden on mobile | P1 UX | Documented |
| 6 | FirstVisitHint and MissionComplete could overlap | P1 UX | Documented |
| 7 | ScrollProgressBar uses transform but CSS defines width transition | P1 UX | Documented |
| 8 | PanelGlow runs global pointermove listener constantly | P2 Polish | Documented |
| 9 | Interactive mode (⌘I) hidden from users | P2 Polish | Documented |
| 10 | Mobile menu lacks focus trapping | P2 Polish | Documented |
| 11 | No interactive-mode class on root element | P2 Polish | Documented |
| 12 | Footer hidden in print — social links unavailable | P2 Polish | Documented |
| 13 | No error boundary | P3 Resilience | Documented |
| 14 | HeroNetwork uses requestIdleCallback without fallback | P3 Compatibility | Documented |
| 15 | No custom 404 page matching Control Room aesthetic | P3 Professionalism | Documented |
| 16 | headlineFocus split edge case (empty string) | P3 Edge case | Documented |

### Test status (from audit)

- **9 of 10 test suites pass** (60 of 61 tests)
- **FAIL: CommandPalette.test.tsx** — `window.print` not implemented in jsdom. Fixable by mocking.
- **PASS: accessibility.test.tsx** — Previously failing, now passing.

### What's working great (no changes needed)

1. Living Network hero (canvas-based node network with BFS fault tracing)
2. Skills Matrix (periodic table) — interactive skill selection
3. CommandPalette (⌘K) — full navigation
4. Results panels with animated bars — CountUp animation
5. Accessibility — skip-to-content, aria-labels, landmarks
6. Print styles — 3 A4 pages, light-mode résumé
7. CSS-only animations — ~38KB saved vs Framer Motion
8. Data-driven architecture — all content in `app/data/`
9. Respects `prefers-reduced-motion`
10. Progressive enhancement — static HTML holds all content
