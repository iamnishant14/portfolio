# Implementation Plan

Last updated 2026-11-04. The Control Room redesign is implemented across Steps 0–5.

**The Control Room redesign is live.** [PR #6](https://github.com/iamnishant14/portfolio/pull/6) merged as `a01ee38`, and `iamnishant14.vercel.app` serves that build. The real-people test in [Step 6 of the guide](doc/redesign/control-room.md#step-6-release) is still to do.

## Overview

The site is a single-page portfolio and interactive résumé built with Next.js and exported as static files. All content comes from typed data files, so no server, database, or content system is needed.

## Architecture

| Decision | Choice | Why |
|----------|--------|-----|
| Framework | Next.js 16 App Router with `output: 'export'` | Pre-rendered pages for SEO, free static hosting, no server to maintain |
| Page structure | One page with anchored sections and sticky rail headings | Recruiters and clients can scan everything without changing pages |
| Content | TypeScript files in `app/data/` | Type-checked and simple for a small amount of content |
| Styling | Tailwind CSS with Control Room CSS variable tokens | Modern operations screen aesthetic; Geist and Geist Mono typography |
| Theme | Dark by default, saved choice wins; circular theme wipe | Modern aesthetic; script applies it before first paint |
| Motion | CSS reveals (300 ms fade, 400 ms transform), scroll-timeline, living network hero | Removes all heavy animation libraries. Content is never hidden without JavaScript or with reduced motion on |
| Résumé PDF | `public/resume.pdf` downloadable directly | Fast, reliable download for recruiters and clients without print popups |
| Contact | Visible email address and a copy button, with no form | Fewer steps for visitors, and no outside service |
| Experience detail | Full résumé detail with skill tags; role tags hidden on phone unless matched | Keeps phone page compact (9,147 px) while showing full context on desktop |
| Early job history | Technology Intern, Software Engineer, and Software Engineer II share one entry | The résumé lists all of that work under one role, so splitting it would mean guessing |
| Section links | Plain `<a href="/#section">` anchors with 5-segment tick cues | Next's `Link` hash scrolling conflicted with CSS smooth scrolling |

## Files

| Path | Purpose |
|------|---------|
| `app/layout.tsx` | Fonts, metadata, theme script, skip link, header, and footer |
| `app/page.tsx` | Assembles the page sections |
| `app/not-found.tsx` | 404 page |
| `app/robots.ts`, `app/sitemap.ts` | Search engine files, built from the site address |
| `app/globals.css` | Color tokens, component classes, animation, print styles |
| `app/types/index.ts` | Shared types |
| `app/data/config.ts` | Identity, social links, navigation |
| `app/data/experience.ts` | Measured results, roles, education, languages |
| `app/data/projects.ts` | Projects |
| `app/data/skills.ts` | Skill groups |
| `app/hooks/useTheme.tsx` | Theme provider and hook |
| `app/components/Header.tsx` | Sticky navigation, section tracking, theme toggle, mobile menu |
| `app/components/Hero.tsx` | Introduction and main actions |
| `app/components/ResultsLedger.tsx` | Measured results table |
| `app/components/Experience.tsx` | Roles, with their results and skills |
| `app/components/Projects.tsx`, `ProjectCard.tsx` | Five projects |
| `app/components/Skills.tsx` | Skills, education, languages |
| `app/components/Contact.tsx`, `CopyEmail.tsx` | Contact details and copy button |
| `app/components/Section.tsx`, `Reveal.tsx` | Section layout and scroll animation |
| `app/components/SaveResumeButton.tsx` | Downloads the résumé PDF |
| `app/components/Footer.tsx` | Copyright and social links |
| `__tests__/` | Jest tests |
| `scripts/check-site.mjs` | Browser checks on the built site |
| `scripts/make-og.mjs` | Generates the sharing image |

## Types

Defined in `app/types/index.ts`:

- `SiteConfig` and `NavLink`: identity and navigation
- `ImpactMetric`: a row in the results table
- `Role` and `Highlight`: experience entries, each with a list of skills
- `Project`: project cards, with optional links
- `SkillGroup`: named lists of skills

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `next` | ^16.4.3 | Framework and static export |
| `react`, `react-dom` | ^19.3.1 | UI |
| `tailwindcss` | ^3.3.0 | Styling |
| `postcss`, `autoprefixer` | ^8.4.0, ^10.4.0 | CSS pipeline |
| `react-icons` | ^5.7.0 | Icons |
| `jest`, `jest-environment-jsdom` | ^29.7.0 | Tests |
| `@testing-library/react`, `dom`, `jest-dom` | ^16.3.3, ^10.4.2, ^6.9.1 | Test utilities |
| `jest-axe` | ^10.0.0 | Accessibility tests |
| `playwright` | ^1.64.1 | Browser checks and the sharing image |
| `eslint`, `eslint-config-next`, `eslint-config-prettier` | ^9.39.5, ^16.4.3, ^10.1.8 | Linting |

## Testing

There are 28 tests, run with `npm test`:

- **Accessibility:** axe finds no violations on the home and 404 pages, and detects a known violation
- **Search engine files:** `robots.txt` and the sitemap use the site address
- **Home page:** one main heading, a section for each nav link, every role, earlier job, degree, award, and result listed, no empty role, every early job title present, no contact form, no phone number published
- **Header:** links to every section
- **Copy email:** copying and its confirmation
- **Reveal:** content on screen stays visible, and content below the screen waits
- **Project card:** shows only the links a project has
- **Theme:** system setting on first visit, saved theme kept under Strict Mode, toggle saves and applies

`npm run check:site` then checks the built site in a browser:

| Check | Budget | Latest result |
|-------|--------|---------------|
| First-load JavaScript (Brotli) | 160 KB | 154 KB |
| Page height at 375 px | 8,500 px | 7,977 px |
| Printed résumé (A4) | 3 pages | 3 pages |
| Last result on a 1440×900 screen | y=900 | y=898 |

It also checks the first phone screen, the menu, section reveals, the theme button, sideways scrolling, and console errors. The latest mobile Lighthouse run scored 96/100/100/100.

## Remaining work

### New audit findings (2026-11-11)

A comprehensive codebase audit was completed on 2026-11-11 identifying **3 critical bugs** and **12 additional issues** across the codebase. See [audit-findings-2026-11-11.md](../review/audit-findings-2026-11-11.md) for full details.

Key findings:
- **MissionComplete double-render** — banner never shows correctly (P0)
- **Projects ignores interactiveMode** — interactive mode broken for Projects section (P0)
- **ScrollProgressBar ignores width prop** — dead code + duplicate scroll calculation (P0)
- **Double SocialProof** — badge appears twice on desktop (P1)
- **"See projects" hidden on mobile** — mobile navigation gap (P1)

**Recommendation:** Fix all P0 + P1 issues (~50 minutes) before Phase 3 implementation.

### Needs your input

1. Give the changes wanted to the Control Room prototype, then follow the [step-by-step guide](doc/redesign/control-room.md).
2. Add links and images for AI Desk and Feed K.
3. Answer the open résumé questions: the Associate end date, and what the 97th percentile was for.

### To finish the launch

The site is live. The [launch plan](doc/launch_plan.md) has the order and details.

4. Test with 3–5 people on a phone, as in [Step 4 of the redesign spec](doc/redesign/spec.md#step-4-update-the-docs-and-test-on-real-people). Include a screen reader, Safari, and Firefox.

### Cleanup

5. Move `components`, `data`, `hooks`, and `types` out of `app/`, leaving it for routes.

### After launch

6. Add privacy-friendly analytics for résumé saves and email copies.
7. Add case-study pages.
8. Add a blog with `@next/mdx` when the first post is ready.
9. Add project filtering if the list grows well beyond five projects.
