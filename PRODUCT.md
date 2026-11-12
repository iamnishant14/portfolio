# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and hiring managers checking Nishant Sharma's level, employer, and results, often on a phone. Engineers and possible freelance clients looking at how he builds.

## Product Purpose

Nishant Sharma's personal portfolio. A visitor should learn who he is, where he works, and what he does within the first screen, then be able to download the résumé or email him.

## Positioning

Every figure on the page comes from the résumé. The 3D field shows his path from network engineering to full-stack AI tools without words.

## Operating Context

One static page (Next.js static export on Vercel), called Signal. It offers a separate 1-page résumé PDF.

## Capabilities and Constraints

- No server, no contact form, no analytics. Contact is an email button and social links.
- All content lives in `content/site.ts`.
- Budgets: the 3D chunk stays under 260 KB gzip (233 KB on 2026-11-12). Page JavaScript before the 3D code is 174 KB gzip against a 120 KB target; Next.js and React alone are about 171 KB, so this gap is known and open.
- Motion is GSAP with ScrollTrigger and Lenis. The 3D field is React Three Fiber. No second animation library.
- Dark theme by default. The first visit follows the system setting, and a saved choice persists.
- No custom cursor. The cursor ring was removed on 2026-11-12 at Nishant's request.

## Brand Commitments

- Name shown as "Nishant Sharma"; title "Technical Team Lead".
- The hero is the 3D field only, with no portrait photo (confirmed 2026-11-12).
- Near-black ground with a cyan and violet accent pair. The look is in `DESIGN.md`.

## Evidence on Hand

- Résumé content in `content/site.ts`, checked against `public/resume.pdf` by `__tests__/content.test.ts`.
- No portrait photo, testimonials, talks, certifications, or awards beyond "97th percentile in Algorithms". Do not invent any (confirmed 2026-11-12).
- No project links or screenshots yet.

## Product Principles

1. Only claims the résumé supports.
2. Who, where, and what he does come first.
3. Everything readable without JavaScript.
4. The 3D field has a job. Nothing else is decoration.

## Accessibility & Inclusion

WCAG 2.2 AA. Reduced motion is respected everywhere. The 3D canvas is hidden from assistive technology, and every interactive element has a visible focus ring.
