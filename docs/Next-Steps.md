# Next Steps for Publishing and Maintenance

The Signal design is live at <https://iamnishant14.vercel.app>. The [rebuild plan](redesign/rebuild-3d-plan.md) has the decisions, and the [Unified Design Plan](design-playbook.md) has the process for the next redesign. The next overhaul (recruiter hook, skills on the fly, one-stop share) is tracked in [redesign/onestop-plan.md](redesign/onestop-plan.md). Hybrid D and Stage 4 budgets are locked; Stage 5 hero mock is at [redesign/onestop/hero-mock.html](redesign/onestop/hero-mock.html) awaiting approve before `DESIGN.md` and scaffold.

## 1. Test on a Real Phone
Check the 3D field, scrolling, the theme switch, the email button and the résumé download.

## 2. Close the Known Gaps
* Add a skip link, and add an automated axe run (see the [Accessibility guide](Accessibility.md)).
* Page JavaScript is 174 KB gzip against a 120 KB target. Next.js and React are about 171 KB of it, so either change the target or accept the gap.
* CI does not run the Playwright tests. Add `npm run e2e` to `.github/workflows/ci.yml`.

## 3. Add the Remaining Details
* Add links and images for AI Desk and Feed K.

## 4. Tag the Release
Tag the Signal merge (`09c3bd0`) with the next version, and move the `CHANGELOG.md` entries out of Unreleased.
