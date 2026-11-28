# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and hiring managers screening Nishant Sharma’s level, employer, stack, and results — often on a phone, often in a few minutes. Engineers and possible freelance clients looking at how he builds.

## Product Purpose

Nishant Sharma’s personal portfolio: one shareable URL that stands in for sending a résumé for first-pass screening. A visitor should learn who he is, where he works, and what he does within the first screen, see proof and skills in context as they continue, then email him (or download the résumé if they still need a PDF).

## Positioning

The site is the primary artifact. The résumé PDF remains available; it is not the main call to action. Every figure on the page comes from the résumé. Skills show up in the flow of work and experience (“on the fly”), not only as a late list. The visual concept that carries that story is chosen in the One-Stop rebuild plan (Stage 3); Signal’s 3D field is reference only.

## Operating Context

One static page (Next.js static export on Vercel). Rebuild: keep résumé facts, `public/` assets that stay public, hosting, and content rules; treat the Signal look and components as something to leave. Working name for the rebuild: **One-Stop** (final concept name in Stage 3).

## Capabilities and Constraints

- No server, no contact form, no analytics. Contact is an email button and social links.
- All content lives in `content/site.ts` (or a retyped equivalent with the same privacy rules).
- Motion uses one library only: GSAP (with ScrollTrigger; Lenis only if the concept still needs it). No second animation library.
- Any heavy visual (3D, canvas, large media) is optional and concept-driven. If present, it loads in its own chunk after the page is interactive, with device tiers and a still fallback. Budgets are set in Stage 4 after measuring the empty app.
- Theme behaviour (default, system, persistence) is decided with the look in Stages 3–5. No custom cursor (removed 2026-11-12; do not bring it back unless the Stage 5 mock includes it and the owner approves).
- Never publish the phone number or `NishantResume.pdf`. The public résumé link stays `/resume.pdf`.

## Brand Commitments

- Name shown as "Nishant Sharma"; title "Technical Team Lead".
- No portrait photo in the hero (confirmed 2026-11-12).
- Look tokens, type, and any centrepiece visual are owned by `DESIGN.md` after Stage 5 sign-off. Until then, Signal’s cyan/violet field is not a brand commitment for the rebuild.

## Evidence on Hand

- Résumé content in `content/site.ts`, checked against `public/resume.pdf` by `__tests__/content.test.ts`.
- No portrait photo, testimonials, talks, certifications, or awards beyond "97th percentile in Algorithms". Do not invent any (confirmed 2026-11-12).
- No project links or screenshots yet. Do not invent URLs or images; add them only when real assets exist.

## Product Principles

1. Only claims the résumé supports.
2. Who, where, and what he does come first; proof and skills follow without making the visitor hunt.
3. The site replaces résumé-sharing for first-pass screening; the PDF is secondary.
4. Skills appear in context with work and results, not only as a dump at the end.
5. Everything readable without JavaScript.
6. Any heavy visual has a job. Nothing else is decoration.

## Accessibility & Inclusion

WCAG 2.2 AA. Reduced motion is respected everywhere. Any decorative canvas is hidden from assistive technology. Every interactive element has a visible focus ring.
