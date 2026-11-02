# Changelog

All notable changes to this project are documented in this file. Each release is grouped by *major*, *minor*, and *patch* updates.

## [Unreleased]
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
