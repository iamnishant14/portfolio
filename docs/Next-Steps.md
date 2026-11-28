# Next Steps for Publishing and Maintenance

Live Signal build: <https://iamnishant14.vercel.app>. The overhaul is **Mix N** (Orbital Radius Desk) under [redesign/onestop-plan.md](redesign/onestop-plan.md). Stages 1–5 are done; Stage 6 scaffold is the current gate.

## Active redesign

1. Confirm Stage 6 CI is green (lint / typecheck / test / build).
2. Reply **start Stage 7** (content layer) — then 8 static page, 9 motion, 10 Mix N field, 11 polish, 12 ship.
3. Keep privacy rules: no phone, no `NishantResume.pdf`; content stays résumé-backed in `content/site.ts`.

## After ship

* Phone check: field, scroll, theme, email, résumé download.
* Skip link is in the scaffold; add automated axe (see [Accessibility](Accessibility.md)).
* Consider wiring `npm run e2e` into `.github/workflows/ci.yml`.
* Tag the Signal merge when retiring it; update `CHANGELOG.md`.
