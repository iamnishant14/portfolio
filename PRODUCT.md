# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and hiring managers checking Nishant Sharma's level, employer, and results, often on a phone. Engineers and possible freelance clients looking at how he builds.

## Product Purpose

Nishant Sharma's personal portfolio. A visitor should learn who he is, where he works, and what he does within the first screen, then be able to download the résumé or email him.

## Positioning

Every figure on the page comes from the résumé. The page is Nishant's room: each object in it (TV, desk monitor, whiteboard, badminton racket) holds one part of his story, so explorers can wander and recruiters can jump straight to what they need.

## Operating Context

One static page (Next.js static export on Vercel), called Nishant's Room. Scroll moves a fixed camera through pre-rendered frames of a realistic room, and HTML overlays sit on the objects in the frame. It offers a separate 1-page résumé PDF. The plan is `docs/redesign/room-plan.md`.

## Capabilities and Constraints

- No server, no contact form, no analytics. Contact is a `mailto:` link (the shuttle hit) plus LinkedIn and GitHub.
- All content lives in `content/site.ts`.
- Budgets: first view on a phone under 3 s on 4G; initial download under 5 MB, frames included; Lighthouse mobile performance 85 or more. Next.js and React alone are about 171 KB gzip.
- Room frames are rendered by Nishant in Blender from free assets only (Poly Haven and ambientCG CC0; Sketchfab CC-BY only if needed, credited on the page). Phones get a portrait frame set.
- Motion is GSAP with ScrollTrigger and Lenis; ScrollTrigger scrubs the frames. No second animation library. The live room (React Three Fiber, baked GLB) upgrades `high`-tier landscape devices after first view; phones keep frames.
- Dark theme by default. The first visit follows the system setting, and a saved choice persists.
- No custom cursor. The cursor ring was removed on 2026-11-12 at Nishant's request.

## Brand Commitments

- Name shown as "Nishant Sharma"; title "Technical Team Lead".
- The first view is the room's couch station with name, title and lede, and no portrait photo (confirmed 2026-11-12, room concept 2026-12-01).
- The jump device is a generic game controller with no console maker's branding. Sitcom styling is original, not any real show's look.
- Near-black ground with a cyan and violet accent pair. The look is in `DESIGN.md`.

## Evidence on Hand

- Résumé content in `content/site.ts`, checked against `public/resume.pdf` by `__tests__/content.test.ts`.
- No portrait photo, testimonials, talks, certifications, or awards beyond "97th percentile in Algorithms". Do not invent any (confirmed 2026-11-12).
- No project links or screenshots yet.

## Product Principles

1. Only claims the résumé supports.
2. Who, where, and what he does come first.
3. Everything readable without JavaScript.
4. Every object in the room has a job. Nothing else is decoration.

## Accessibility & Inclusion

WCAG 2.2 AA. Reduced motion is respected everywhere. The frames canvas is hidden from assistive technology, all content also renders as plain HTML text, reduced motion jumps between stations with no scrub, and every interactive element has a visible focus ring. In live mode the overlays stay in the DOM as screen-reader text, the WebGL layer is `aria-hidden`, and keyboard users get the open buttons and the focus-revealed links.
