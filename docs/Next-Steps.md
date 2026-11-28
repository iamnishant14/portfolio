# Next Steps for Publishing and Maintenance

Overhaul: **Mix N** under [redesign/onestop-plan.md](redesign/onestop-plan.md). Stages 1–11 ready; Stage 11 gate is open. Live URL is still the Signal build until Stage 12 merges.

## Active redesign

1. Reply **start Stage 12** / **ship** to merge [PR #22](https://github.com/iamnishant14/portfolio/pull/22) on approval.
2. After merge: confirm `https://iamnishant14.vercel.app` serves Mix N.
3. Privacy: no phone, no `NishantResume.pdf`.

## Known gaps (from Stage 11)

* Playwright e2e not in CI yet.
* og.png is Mix N colour atmosphere without a wordmark lockup.
* Optional: axe automation, FPS instrumentation.

## After ship

* Phone check: field, scroll, theme, email, résumé download.
* Tag the Signal-era commit when retiring it; move CHANGELOG Unreleased notes into a release.
