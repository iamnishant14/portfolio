# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and hiring managers checking Nishant Sharma's level, employer, and results, often on a phone. Engineers and possible freelance clients looking at how he builds.

## Product Purpose

Nishant Sharma's personal portfolio and interactive résumé. A visitor should learn who he is, where he works, and what he changed within the first screen, then be able to download the résumé or email him.

## Positioning

Every figure on the page comes from the résumé, and each skill links to the roles and projects that used it.

## Operating Context

One static page (Next.js static export on Vercel). It also prints as a 3-page A4 résumé, and offers a separate 1-page PDF.

## Capabilities and Constraints

- No server, no contact form, no analytics. Contact is an email link and a copy button.
- All content lives in `app/data/`.
- `npm run check:site` holds the budgets for JavaScript size, page height, first-screen content, print pages, and accessibility behaviour.
- Motion is CSS, except the milestones reel, which uses GSAP ScrollTrigger on wide screens (confirmed 2026-11-12).
- Dark theme by default; a saved choice persists.
- Undecided: whether the command palette's résumé command should print the page or download the PDF.

## Brand Commitments

- Name shown as "Nishant Sharma"; title "Technical Team Lead".
- The ID card shows an "NS" monogram until a photo is set in `config.portrait` (confirmed 2026-11-12).
- The animated network stays as a toned-down hero backdrop (confirmed 2026-11-12).
- Visual reference: the "Ari Mehta Portfolio" sample (monochrome, condensed poster type, flip ID card, periodic table of skills, horizontal milestones reel).

## Evidence on Hand

- Résumé content in `app/data/experience.ts`, `projects.ts`, `skills.ts`.
- No portrait photo, testimonials, talks, certifications, or awards beyond "97th percentile in Algorithms". Do not invent any (confirmed 2026-11-12).
- No project links or screenshots yet.

## Product Principles

1. Only claims the résumé supports.
2. Who, where, and what changed come first.
3. Everything readable without JavaScript, and printable.
4. It should read as one person's site, not a dashboard.

## Accessibility & Inclusion

WCAG 2.2 AA. Reduced motion is respected everywhere. Controls are at least 24 px and keyboard reachable.
