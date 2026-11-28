# Next Steps for Publishing and Maintenance

Live Signal build: <https://iamnishant14.vercel.app>. Overhaul: **Mix N** under [redesign/onestop-plan.md](redesign/onestop-plan.md). Stages 1–9 ready; Stage 9 gate is open.

## Active redesign

1. Reply **start Stage 10** for the clipped Mix N R3F field (≤260 KB gzip).
2. Then 11 polish, 12 ship.
3. Privacy: no phone, no `NishantResume.pdf`; claims stay résumé-backed in `content/site.ts`.

## After ship

* Phone check: field, scroll, theme, email, résumé download.
* Add automated axe (see [Accessibility](Accessibility.md)).
* Consider wiring `npm run e2e` into `.github/workflows/ci.yml`.
* Tag the Signal merge when retiring it; update `CHANGELOG.md`.
