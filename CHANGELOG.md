# Changelog

All notable changes to this project are documented in this file. Each release is grouped by *major*, *minor*, and *patch* updates.

## [Unreleased]
- Rebuilding as **One-Stop / Mix N (Orbital Radius Desk)**: Hybrid D IA (hero → outcomes ledger → proof cases → path → skills → contact) with a clipped amber/copper blast-radius field. IBM Plex type, GSAP desk motion, R3F field in its own chunk. Tracked in `docs/redesign/onestop-plan.md`.
- Content layer adds résumé-backed `outcomes`, system codes, skill lens, and Hybrid D nav in `content/site.ts`.
- Signal cyan–violet full-bleed identity removed from the app shell (favicon updated to Mix N amber).

## [Signal — prior live]
- Rebuilt the site from scratch as Signal: a dark page with a live 3D field of network nodes that morphs into a shape for each section. Next.js 16, Tailwind CSS 4, React Three Fiber, GSAP and Lenis. All content lives in `content/site.ts`.
- Added light and dark themes with a header switch. The first visit follows the system setting.
- Added tests that block the phone number and the private résumé file from the content and the built site, and Playwright smoke tests at three widths.
- Fixed the 3D field not showing on iPhones and other phones that report 4 CPU cores or fewer. Only phones that report 2 GB of memory or less now get the still glow.
- Removed the cursor ring that followed the mouse on desktop.
- Added the Unified Design Plan (`docs/design-playbook.md`), and updated the README, `PRODUCT.md` and the guides in `docs/` to describe Signal.
- Removed the planning documents, prototypes and task lists of the earlier designs (`doc/`, `tasks/`, `implementation_plan.md` and old files in `docs/`), the unused `@gsap/react` dependency and the unused `.env.example`.
