# Next Steps for Publishing and Maintenance

Live Signal build: <https://iamnishant14.vercel.app>. Overhaul: **Mix N** under [redesign/onestop-plan.md](redesign/onestop-plan.md). Stages 1–8 ready; Stage 8 gate is open.

## Active redesign

1. Review the static page at phone / tablet / desktop, light and dark.
2. Reply **start Stage 9** for GSAP motion (then 10 Mix N field, 11 polish, 12 ship).
3. Privacy: no phone, no `NishantResume.pdf`; claims stay résumé-backed in `content/site.ts`.

## After ship

* Phone check: field, scroll, theme, email, résumé download.
* Add automated axe (see [Accessibility](Accessibility.md)).
* Consider wiring `npm run e2e` into `.github/workflows/ci.yml`.
* Tag the Signal merge when retiring it; update `CHANGELOG.md`.
