# Revamp Plan Tracker

Tracks [`revamp-plan.md`](revamp-plan.md), using its steps. Tick an item only after its check has passed. Last checked 2026-11-04.

**Status: Step 1 is built, but two first-screen checks still fail, so Step 2 shouldn't start until they're resolved.** Lint, tests, build, and the type check pass. `check:site` fails on two items, listed under "Open problems".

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

- [ ] `NetworkCanvas.tsx`, `NetworkFallback.tsx`, `HeroNetwork.tsx`
- [ ] Phone legend shows the current state
- [ ] `CountUp.tsx`
- [ ] Result panels and bars
- [ ] `Reveal.tsx`: add `playOnLoad`, and no hidden state below `md`

## Step 3: Experience, projects, and skills

- [ ] `Section.tsx`: `aria-labelledby`, heading out of `Reveal`, `rail` prop
- [ ] Sticky label on phones, with `scroll-padding-top` raised
- [ ] Print resets for the rail and label
- [ ] Career line and `RoleDots.tsx`
- [ ] `ProjectDiagram.tsx`
- [ ] `SkillExplorer.tsx`
- [ ] `PanelGlow.tsx`

## Step 4: Palette and small touches

- [ ] `CommandPalette.tsx`, loaded on first open, with no entrance animation
- [ ] Decision 3 applied
- [ ] Hover effects inside `@media (hover: hover)`
- [ ] First-load JavaScript under 175 KB, re-measured

## Step 5: Test the motion

- [ ] Performance panel at 4x throttle
- [ ] Real OS reduced-motion setting
- [ ] Firefox 159 and Safari 26 or later
- [ ] Physical phone
- [ ] VoiceOver and NVDA
- [ ] Desktop page length recorded

## Step 6: Release and test for fatigue

- [ ] 3 to 5 person test, with the plan's three added tasks
- [ ] Decide whether the `<details>` fallback is needed

## Rules

| Plan rule | Status |
|---|---|
| 1. Keep native scrolling | Met |
| 2. No animation library | Met |
| 3. Static HTML shows everything | Met, and checked by `check-site` |
| 4. Headings are never late | **Not met:** `Section.tsx` wraps headings in `Reveal` (Step 3) |
| 5. No text reveals on phones | **Not met:** `Reveal.tsx` has no width check (Step 2) |
| 6. Each reveal plays once | Met |
| 7. Network exception to WCAG 2.2.2 | No Pause button, by Nishant's choice. Must stop off screen and stay still with reduced motion (Step 2) |
| 8. Animate only `transform` and `opacity`, plus color | Not audited |
| 9. Add files by name | Ongoing |

## Open problems

- **Results below the first screen:** on a phone, the second result ends at y=940 on an 812 px screen. On desktop, the last result ends at y=950 on a 900 px screen. The longer summary from `e73cf1c` causes both.
- **Experience heading:** Nishant confirmed the new job titles and claims from `e73cf1c` on 2026-11-04. The heading still says "growing from intern to team lead", while the current title is now "Full-Stack Engineering Leader".
