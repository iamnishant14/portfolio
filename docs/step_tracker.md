# Revamp Plan Tracker

Tracks [`revamp-plan.md`](revamp-plan.md), using its steps. Tick an item only after its check has passed. Last checked 2026-11-04.

**Status: released on 2026-11-04, with Step 5's manual checks and the Step 6 test still open.** Lint, tests, build, the type check, and `check-site` pass. Lighthouse on mobile and desktop, run locally with Brotli, is recorded in the guide's section 4. The rest of Step 5 needs real Safari, a physical phone, the real reduced-motion setting, and screen readers.

## Before Step 0

- [x] Set aside the uncommitted animated components
- [x] Link the plan from the guide
- [x] `check-site`: fail on `opacity-0` in static HTML
- [x] `check-site`: every role title and earlier company is visible in print
- [x] `check-site`: results and role text have opacity 1 with reduced motion
- [x] `check-site`: focus is never fully under the header, tabbing both ways
- [x] `check-site`: controls are at least 24 px

## Step 0: Approve the prototype

- [x] Decision 1: reveal speed is 300/400 ms
- [x] Decision 2: network runs continuously, with no Pause button
- [x] Decision 3: cut the panel lift and heading wipe; keep the magnetic button only if it moves an inner element by at most 8 px
- [x] Apply these decisions to the prototype (tested in Chrome at 375 and 1440 px, and with reduced motion)
- [x] Nishant's prototype change is recorded: remove the Pause button
- [x] Nishant approves the prototype

## Step 1: Foundation and position cues

- [x] Five-segment tick row on the header's bottom edge, in page order, adding no height (`check-site`, 375 and 1440 px)
- [x] Contact lights at the bottom of the page (measured in a browser at 375 and 1440 px, before the tick row rebuild, using the same observer)
- [x] No JavaScript progress bar
- [x] Opaque header background on phones
- [x] Control Room colors and Geist fonts in both themes (axe in Chrome: no violations at 375 and 1440 px)
- [x] First visit is always dark, and a saved light theme wins
- [x] New favicon and sharing image
- [x] Reveal tokens set to 300/400 ms, with `--dur-hero` and `--dur-explain` added
- [x] Zero delays in the reduced-motion rule
- [x] Sliding nav pill
- [x] `:target` highlight on section headings
- [x] Circular theme wipe, 400 ms
- [x] Blurred header at `md` and up (scrolling held about 60 frames per second at 4x CPU throttle in Chrome)

## Step 2: Hero, network, and results

- [x] `NetworkCanvas.tsx`, `NetworkFallback.tsx`, `HeroNetwork.tsx` (2.1 KB Brotli, loaded later)
- [x] Phone legend shows the current state
- [x] `CountUp.tsx`
- [x] Result panels and bars
- [x] `Reveal.tsx`: add `playOnLoad`, and no hidden state below `md`

## Step 3: Experience, projects, and skills

- [x] `Section.tsx`: `aria-labelledby`, heading out of `Reveal`, `rail` prop
- [x] Sticky label below `lg`, with `scroll-padding-top` raised
- [x] Print resets for the rail and label
- [x] Career line and `RoleDots.tsx`
- [x] `ProjectDiagram.tsx`
- [x] `SkillExplorer.tsx`
- [x] `PanelGlow.tsx`

## Step 4: Palette and small touches

- [x] `CommandPalette.tsx`, loaded on first open (3.3 KB Brotli), with no entrance animation (`check-site`, keyboard only)
- [x] Decision 3 applied: no panel lift or heading wipe, and the main button moves only its label, by at most 8 px (measured in Chrome)
- [x] Hover effects inside `@media (hover: hover)`, through Tailwind's `hoverOnlyWhenSupported`
- [x] First-load JavaScript under 175 KB, re-measured at 159 KB

## Step 5: Test the motion

- [ ] Performance panel at 4x throttle. A scripted frame measurement in headless Chrome held 60 fps with no long tasks at 4x and 6x on the hero, a fast scroll, and a skill selection, but nobody has recorded the panel by hand
- [ ] Real OS reduced-motion setting. Switching it on in Chrome's emulation while the page is open now stops the network and button pull (`check-site`); the real setting is still untested
- [ ] Firefox 159 and Safari 26 or later. Playwright's WebKit 27.2 passed the main flows and axe at 320 to 1440 px on 2026-11-04, with a phone page of 9,052 px, but that isn't real Safari. Playwright's Firefox 157 won't start on this Mac ("Could not find profile folder", also when run directly), so Firefox is untested. Nishant chose to skip it for now on 2026-11-04
- [ ] Physical phone. In Chrome, Back returns to the top once a jump has finished; pressing it mid-scroll can stay at the target, and a plain test page didn't show that
- [ ] VoiceOver and NVDA
- [x] Desktop page length recorded: 6,819 px at 1024×768 (8.9 screens, above the 5 to 7 guide) and 6,524 px at 1440×900 (7.2 screens)

## Step 6: Release and test for fatigue

- [x] Merged in PR #6 as `a01ee38`, and `iamnishant14.vercel.app` serves that build (page, résumé file, and palette checked on the live site, 2026-11-04)
- [ ] 3 to 5 person test, with the plan's three added tasks
- [ ] Decide whether the `<details>` fallback is needed

## Rules

| Plan rule | Status |
|---|---|
| 1. Keep native scrolling | Met |
| 2. No animation library | Met |
| 3. Static HTML shows everything | Met, and checked by `check-site` |
| 4. Headings are never late | Met, and checked by `check-site` |
| 5. No text reveals on phones | Met |
| 6. Each reveal plays once | Met |
| 7. Network exception to WCAG 2.2.2 | No Pause button, by Nishant's choice. Stops off screen and stays still with reduced motion (tested) |
| 8. Animate only `transform` and `opacity`, plus color | Not audited |
| 9. Add files by name | Ongoing |

## Open problems

- **Size budgets:** Resolved on 2026-11-04. Per Nishant's preference for a shorter page, role skill tags on phones now hide unless they match the selected skill (matching project tags). Mobile height dropped from 9,011 px to 8,833 px. The longer résumé wording then took it to 9,147 px, and the budget rose from 9,100 to 9,250 px.
- **Experience heading:** Resolved on 2026-11-04. Heading updated to "8+ years at one company, growing from intern to Technical Team Lead."
- **Résumé feature:** Updated on 2026-11-04. The résumé button and command palette action now download `resume.pdf` (`Nishant_Sharma_Resume.pdf`) directly instead of exporting the page as PDF. The published file is now a separately made 1-page résumé, with its phone number and `tel:` link removed. Nishant chose to publish the internal project name. `check-site` reads the text and links of every published PDF for a phone number.
