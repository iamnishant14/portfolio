# Changelog

All notable changes to this project are documented in this file. Each release is grouped by *major*, *minor*, and *patch* updates.

## [Unreleased]
- Rebuilt the site from scratch as Signal: a dark page with a live 3D field of network nodes that morphs into a shape for each section. Next.js 16, Tailwind CSS 4, React Three Fiber, GSAP and Lenis. All content moved to `content/site.ts`.
- Removed the cursor ring that followed the mouse on desktop.
- Added the Unified Design Plan (`docs/design-playbook.md`), and updated the README, `PRODUCT.md` and the guides in `docs/` to describe Signal.
- Rebuilt the look as a personal portfolio in a monochrome poster style: the full name as the headline, a flip ID card, a milestones reel, selected work as a ruled list, and a periodic table of skills. The animated network stays as a faint hero backdrop.
- Changed the fonts to Big Shoulders, Instrument Sans, and JetBrains Mono, and added one blue signal colour.
- Added GSAP ScrollTrigger for the pinned milestones reel on wide screens. It loads on demand, and phones and reduced motion get a swipeable strip.
- Removed achievements and card facts that weren't in the résumé, the Design Directions gallery, interactive mode, the first-visit hint, the Mission Complete banner, the sparklines, and the donut chart.
- Fixed sideways scrolling, the dimmed hero text, the clipped header badge, the header role that disagreed with the hero, the hidden Contact link on phones, and six lint errors.
- Stopped publishing `themes-prototype.html`; it stays in `doc/redesign/`.
- Raised three `check:site` budgets for the taller hero: phone page height 11,500 px, second result on a phone y=1,750, last result on desktop y=1,750.
- Rebuilt the look as a calm network operations screen: an animated network hero, animated results, a career line that follows scrolling, project diagrams, and a skill explorer.
- Added a command palette, opened with ⌘K or Ctrl+K or the header's Search button.
- Changed the résumé button and command palette to download the résumé PDF directly (`Nishant_Sharma_Resume.pdf`).
- Replaced the published résumé with a 1-page version, without a phone number.
- Changed the current title to Technical Team Lead, and the previous one to Associate, and moved the role and project text closer to the résumé's wording.
- Named the internal network observability project on the site and in the résumé.
- Hid unselected role skill tags on small screens to shorten the phone page.
- Updated experience heading to reflect the current role: "8+ years at one company, growing from intern to Technical Team Lead."
- Turning on reduced motion now stops motion on a page that's already open.
- Redesigned the site: new colors and fonts, key details on the first screen, and a results table in place of the impact panel.
- First visits now follow the visitor's system theme, then dark.
- Showed every résumé detail for each role, with the skills used in it.
- Combined Technology Intern, Software Engineer, and Software Engineer II into one entry, matching the résumé.
- Added the Capacity Management Tool and Network Infrastructure Service projects, two more results, and the remaining skills.
- Replaced Framer Motion with CSS, with softer staggered transitions.
- Removed the contact form, and added a copy email button.
- Added browser checks for the built site with Playwright, and added them to CI.
- Added MIT license.
- Added a GitHub Actions CI workflow for lint, tests, build, and type check.
- Set up deployment through Vercel's GitHub connection.
- Updated job history from LinkedIn, and added earlier work, a BCA, and a Recognition card.
- Added a favicon and a social sharing image.
- Set the site's public address to `nishant-sooty.vercel.app`, with `NEXT_PUBLIC_SITE_URL` to override it.
- Changed the site's public address to `iamnishant14.vercel.app`.
- Added `robots.txt` and `sitemap.xml`.
- Added automated accessibility tests with `jest-axe`.
- Fixed invalid description list markup in the Skills section.
- Updated README with a Getting Started section.
