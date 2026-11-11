# Portfolio Implementation Tracker

Last updated 2026-11-04. The original October dates have passed, and new target dates haven't been set.

The site serves three purposes: a freelancing showcase, a job-ready résumé, and a personal brand.

**Status key:** ✅ Done · ⏳ Needs your input · 🔲 Not started · ⏭️ After launch · ❌ Dropped

## Milestones

| # | Milestone | Task | Status | Notes |
|---|-----------|------|--------|-------|
| 1 | Scaffold | Set up Next.js, TypeScript, and Tailwind | ✅ | Replaced the original Vite setup |
| 2 | Scaffold | Upgrade to Next.js 16 and React 19 | ✅ | Production audit is clean |
| 3 | Layout | Header, footer, and page layout | ✅ | Includes a mobile menu and section tracking |
| 4 | Design | Theme tokens, dark and light modes, fonts | ✅ | First visit is dark; a saved choice wins |
| 5 | Content | Load résumé details into data files | ✅ | Phone number left out; internal project name published by Nishant's choice |
| 6 | Résumé | Hero, results table, experience | ✅ | Results are now animated panels |
| 7 | Résumé | Skills, education, languages | ✅ | Charts replaced by grouped skills |
| 8 | Résumé | Download as PDF | ✅ | Separately made 1-page résumé; no phone number |
| 9 | Projects | Project list | ✅ | Five projects |
| 10 | Projects | Add links and images | ⏳ | AI Desk and Feed K |
| 11 | Contact | Form with labels, validation, and spam field | ❌ | Removed by the redesign; replaced by a copy email button |
| 12 | Contact | Connect Formspree | ❌ | Dropped with the form |
| 13 | Testing | Jest setup and tests | ✅ | 58 tests |
| 14 | Testing | Automated accessibility check | ✅ | `jest-axe`; can't check contrast |
| 15 | SEO | Page metadata and social tags | ✅ | |
| 16 | SEO | Favicon, sharing image, sitemap, `robots.txt` | ✅ | Uses `iamnishant14.vercel.app` |
| 17 | Deploy | CI with GitHub Actions | ✅ | Runs on GitHub with Node 24 |
| 18 | Deploy | Hosting setup and preview deployment | ✅ | Live at `iamnishant14.vercel.app` |
| 19 | Final QA | Lighthouse and axe on the live site | ✅ | Mobile 95/100/100/100, desktop 100/100/100/100; no axe violations |
| 20 | Final QA | Test on a real phone and gather feedback | 🔲 | |
| 21 | Later | Analytics | ⏭️ | |
| 22 | Later | Case studies and project filtering | ⏭️ | |
| 23 | Later | Blog | ⏭️ | Using `@next/mdx` |
| 24 | Dropped | Contentlayer | ❌ | No longer maintained |
| 25 | Dropped | Radial skill charts | ❌ | Replaced by grouped skills |
| 26 | Redesign | Research and implementation spec | ✅ | Merged in PR #4 |
| 27 | Redesign | Browser checks, easier access, CSS motion, new look | ✅ | Merged in PR #5; never reached the live address, and Control Room replaced it |
| 28 | Redesign | Every résumé detail per role, more projects and skills | ✅ | Merged in PR #5; early roles share one entry |
| 29 | Redesign | Soft, staggered transitions | ✅ | Merged in PR #5 |
| 30 | Redesign | Update the docs | ✅ | Merged in PR #5 |
| 31 | Redesign | Test with 3–5 people, a screen reader, Safari, and Firefox | 🔲 | Moved to Step 6 of the Control Room guide |
| 32 | Deploy | Get new `main` builds onto `iamnishant14.vercel.app` | ✅ | Live address moved to `a01ee38` on 2026-11-04; cause of the earlier gap not confirmed, so check after each merge |
| 33 | Control Room | Step 0: approve the prototype | ✅ | Approved by Nishant with continuous network |
| 34 | Control Room | Step 1: colors, fonts, theme, and header | ✅ | Tokens, Geist fonts, circular wipe, 5 ticks |
| 35 | Control Room | Step 2: living network and animated results | ✅ | Canvas hero, CountUp, Result bars |
| 36 | Control Room | Step 3: career path, project diagrams, and skill explorer | ✅ | Sticky rail, RoleDots, diagrams, explorer |
| 37 | Control Room | Step 4: command palette and small touches | ✅ | Ctrl+K palette, résumé download, shorter page |
| 38 | Control Room | Step 5: polish and docs | ✅ | Performance, axe, screenshots, doc updates |
| 39 | Control Room | Step 6: release and real-people test | ⏳ | Released in PR #6 as `a01ee38`; the real-people test is still to do |
