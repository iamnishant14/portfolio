# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and hiring managers checking Nishant Sharma's level, employer, and results, often on a phone — including people who open the link from a job application. Engineers and possible freelance clients looking at how he builds.

## Product Purpose

Nishant Sharma's personal portfolio. A visitor should learn who he is, where he works, and what he does within the first screen (the couch), then download the résumé or email him without filling a form.

## Positioning

Every figure on the page comes from the résumé. The page is **Nishant's Room**. Home camera is over Nishant's shoulder on the couch, DualSense in his hands. Scroll pans into a room object then back to that shoulder. Face buttons change the room look and the TV channel.

## Operating Context

One static page (Next.js static export on Vercel), called Nishant's Room. Home hold is over-the-shoulder on the couch with a DualSense in frame. Scroll scrubs a pan into the room and back to the shoulder. DualSense face buttons restyle the room and swap the TV channel. HTML overlays sit on the TV and the couch intro. On high-tier landscape devices a live baked GLB may upgrade the frames after first view. The site offers a separate 1-page résumé PDF. The plan is `docs/redesign/room-fresh-plan.md`.

## Capabilities and Constraints

- No server, no contact form, no analytics. Contact is a shuttle hit that opens `mailto:`, plus LinkedIn and GitHub.
- All content lives in `content/site.ts`. Never publish the phone number or `NishantResume.pdf`. The public résumé link is `/resume.pdf`.
- Budgets (Stage 4 locked): page JS before live ≤ 240 KB gzip; first view on a phone under 3 s on 4G; first-view download under 5 MB; frames on disk ≤ 2.5 MB landscape and ≤ 2.0 MB portrait; Lighthouse mobile ≥ 85 and desktop ≥ 90; live JS chunk ≤ 350 KB gzip with no 3D on the initial page; `room.glb` ≤ 8 MB; ≥ 55 fps at a hold on a real GPU (manual); overlay type ≥ 14px projected else compact; skill labels ≥ 12px.
- Room frames are rendered in Blender from free assets only (Poly Haven and ambientCG CC0; Sketchfab CC-BY only if needed, credited on the page). Phones get a portrait frame set.
- Motion is GSAP with ScrollTrigger and Lenis; ScrollTrigger scrubs the frames. No second animation library. Live room uses React Three Fiber. No new UI libraries without asking.
- Fallbacks: portrait frames on phones; `prefers-reduced-motion` → still hold frames and instant jumps; no JavaScript → full content in `#plain`; Save-Data → hold frames only, never the live chunk; no WebGL2 → tier `off` (frames only, never fetch live JS or `room.glb`). Low and off tiers never download the live chunk.
- Dark theme by default. The first visit follows the system setting; a saved choice persists. No custom cursor (removed 2026-11-12).

## Brand Commitments

- Name shown as "Nishant Sharma"; title "Technical Team Lead"; employer JPMorgan Chase & Co., Bengaluru.
- First view is over Nishant's shoulder on the couch: name, title, and lede in overlay; DualSense in his hands; TV in front — no portrait photo (confirmed 2026-11-12; OTS lock 2026-12-05).
- Jump device is a DualSense (PS5) in his hands. Face buttons change the room look and the TV (triangle experience, circle projects, square skills, cross contact); keys 1–4 match. Sitcom styling on the TV is original, not any real show's look. Scroll pans into the room then back to the shoulder.
- Look hybrid (locked 2026-12-05): night Ops Lounge lighting + material-matched station UIs (sitcom slate, Kafka CLI, dry-erase skills graph, shuttle card). Colour, type, and space live in `DESIGN.md` (written at Stage 5).
- First visit may show a one-time coach line: “△○□✕ changes the TV · scroll pans then returns”, then not again.

## Stations (content jobs)

| Channel | Room look + TV | Content |
|---|---|---|
| Home | OTS couch, DualSense in hands | Name, title, lede; résumé download; email |
| △ Experience | Warmer living-room look; sitcom on TV | Roles as sitcom seasons; episodes = role highlights |
| ○ Projects | Cooler ops look; Kafka on TV | Projects as Kafka messages on topics (from `projects` in `content/site.ts`) |
| □ Skills | Violet work-wall look; graph on TV | Skills graph (shared-project edges, top-3 neighbours) |
| ✕ Contact | Exit look; shuttle on TV | `mailto:`, LinkedIn, GitHub |

Projects currently in content: AI Desk, Blast Radius, Capacity Management Tool, Network Infrastructure Service, Feed K. **NetGenie is out** until the résumé lists it.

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

WCAG 2.2 AA. Reduced motion is respected everywhere. The frames canvas and any WebGL layer are `aria-hidden`; all content also renders as plain HTML in `#plain`. Reduced motion skips the pan: still home hold, instant TV channel. Every interactive element has a visible focus ring. In live mode, overlays stay in the DOM as screen-reader text; keyboard users get DualSense and keys 1–4.
