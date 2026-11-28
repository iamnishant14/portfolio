# Next Steps for Publishing and Maintenance

Live Signal build: <https://iamnishant14.vercel.app>. Overhaul: **Mix N** under [redesign/onestop-plan.md](redesign/onestop-plan.md). Stages 1–7 are ready; Stage 7 gate is open.

## Active redesign

1. Reply **start Stage 8** for the full static page (ledger, cases, path, skills, contact — no motion).
2. Then 9 motion, 10 Mix N field, 11 polish, 12 ship.
3. Privacy: no phone, no `NishantResume.pdf`; claims stay résumé-backed in `content/site.ts`.

## After ship

* Phone check: field, scroll, theme, email, résumé download.
* Add automated axe (see [Accessibility](Accessibility.md)).
* Consider wiring `npm run e2e` into `.github/workflows/ci.yml`.
* Tag the Signal merge when retiring it; update `CHANGELOG.md`.
