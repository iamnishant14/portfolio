# Implementation Review

First reviewed 2026-11-02 against the plans and `NishantResume.pdf`. Updated the same day after the fixes and redesign. The original findings are in the git history of this file.

## Status

**The site builds, works, and shows real content, but it hasn't been deployed.** `npm run build`, `npm run lint`, `npm test`, and `tsc` all pass, and `npm audit --omit=dev` reports no vulnerabilities.

## Decisions made

| Decision | Outcome | Why |
|----------|---------|-----|
| Next.js or Vite | Next.js with static export | Most complete code, pre-rendered pages, and no server |
| Radial skill charts | Replaced by grouped skills | Self-rated percentages are not evidence of skill |
| Blog | Removed until there are posts | An empty page looks unfinished |
| Résumé PDF | Kept out of the repo | It contains private contact details |
| Public details | Email and JPMorgan Chase figures stay on the site | Confirmed by Nishant; the internal project name stays out |
| License | MIT for the whole repository, including the content in `app/data/` | Chosen by Nishant |
| Job history | LinkedIn's dates, except the Associate end date stays Jan 2024 | The résumé PDF has older dates and should be updated to match |
| Hosting | Vercel | Chosen by Nishant after Cloudflare's setup kept creating a Worker |
| Site address | `nishant-sooty.vercel.app` | Assigned by Vercel because `nishant.vercel.app` is taken; a custom domain can replace it |

## Open items

### Needs your input

- **Project links and images** for AI Desk and Feed K.
- **Formspree URL.** Until it is set, the contact form opens the visitor's email app. A real submission is untested.

### Before launch

- Confirm the CI workflow passes on GitHub.
- Deploy a preview, run Lighthouse and axe, and test on a real phone.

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

- Lighthouse or an axe audit in a browser, so color contrast is unchecked
- The CI workflow on GitHub
- A real deployment or a test on a physical phone
- A real Formspree submission (the tests mock the request)

Vercel's plan terms, Formspree's limit, and Plausible's pricing are from memory and should be confirmed on their sites.
