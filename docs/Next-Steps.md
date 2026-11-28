# Next Steps for Publishing and Maintenance

Live Signal build: <https://iamnishant14.vercel.app>. Overhaul: **Mix N** under [redesign/onestop-plan.md](redesign/onestop-plan.md). Stages 1–10 ready; Stage 10 gate is open.

## Active redesign

1. Reply **start Stage 11** for polish (meta, share image, Lighthouse, budget report).
2. Then Stage 12 ship.
3. Privacy: no phone, no `NishantResume.pdf`; claims stay résumé-backed in `content/site.ts`.

## After ship

* Phone check: field, scroll, theme, email, résumé download.
* Add automated axe (see [Accessibility](Accessibility.md)).
* Consider wiring `npm run e2e` into `.github/workflows/ci.yml`.
* Tag the Signal merge when retiring it; update `CHANGELOG.md`.
