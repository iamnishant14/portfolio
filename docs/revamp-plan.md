# Portfolio Revamp Plan: Motion and Scrolling

Updated 2026-11-04 from web research. It adds to [`doc/redesign/control-room.md`](../doc/redesign/control-room.md), "the guide", and doesn't replace it. Follow the guide's Steps 0 to 6 and apply the changes below at each step. Where the two differ, this plan wins once Nishant approves it.

**Status: in progress.** Nishant approved the prototype on 2026-11-04, so Step 0 is done and Step 1 is next. The tick row is built. See [`step_tracker.md`](step_tracker.md). Most of this hasn't been built, nothing has been tested with recruiters, and most code patterns haven't been run.

Evidence and sources: `reports/Portfolio revamp motion and scroll plan.md` in the main `portfolio` folder.

## 1. Goal

"Endless scrolling" here means visitors feeling tired or lost on a long page. It isn't a request to add infinite scroll.

At any scroll position, a visitor should be able to answer three questions:

1. Where am I?
2. What's left?
3. How do I get out, meaning reach the email or résumé?

Structure does most of this work. Motion has two jobs: explain a change, and confirm an action.

**The test for every animation:** if it were removed, would a fact or a position cue be lost? If not, it must be short or cut.

## 2. Rules

The guide's §2 rules still apply. These are added:

1. **Keep native scrolling.** No pinned sections, parallax, smooth-scroll library, or horizontal sections.
2. **Add no animation library.** That includes `framer-motion`, Motion, GSAP, Lenis, and three.js.
3. **Static HTML shows everything.** No `opacity-0` in server-rendered markup. Only `Reveal.tsx` hides content, only after JavaScript loads, and only for blocks below the screen.
4. **Headings are never late.** Section headings, results, and Contact don't fade in.
5. **Phones get no text reveals.**
6. **Each reveal plays once.** It doesn't replay when scrolling back.
7. **The network is the one exception to WCAG 2.2.2.** Nishant chose on 2026-11-04 to run it continuously with no Pause button, knowing this doesn't meet that Level A rule. It must stop off screen and in hidden tabs, and stay still with reduced motion. Anything else automatic that runs past 5 seconds needs a visible Pause.
8. **Animate only `transform` and `opacity`,** plus color for small state changes.
9. **Add files by name.** The guide's `git add docs doc` command would also commit `doc/step_tracker_backup.md`, so don't use it while that file is there.

## 3. Web examples

| Example | What to take | What to leave | Step |
|---|---|---|---|
| [Brittany Chiang](https://brittanychiang.com) | Sticky section heading on desktop, sticky label on phones | | 3 |
| [Apple iPhone 18 Pro](https://www.apple.com/iphone-18-pro/) | Summary right after the hero, so readers can stop early | 79-screen length | 2 |
| [Temporal](https://temporal.io) | Named fault and recovery states | | 2 |
| [Sam Rose](https://samwho.dev/load-balancing/) | Reader controls the playback | | 2 |
| [Oxide](https://oxide.computer) | Captioned, numbered figures on a dark page | | 3 |
| [Rauno Freiberg](https://rauno.me) | The tick-mark idea for position | Sideways scrolling, missing headings | 1 |
| [Linear](https://linear.app) | Even section rhythm | Slow headline entrance | 3 |
| [Lee Robinson](https://leerob.com) | Reader-chosen short or long text, only as a fallback | | 6 |
| [Lando Norris](https://landonorris.com), [R2D3](https://r2d3.us/visual-intro-to-machine-learning-part-1/) | Nothing: pinned or scroll-stepped stages take far more height than the 523 px left on phones | Pinned stages | |

## 4. Motion spec

| Tier | Used for | Duration |
|---|---|---|
| Feedback | Hover, press, nav, ticks | 100 to 200 ms |
| Reveal | Blocks arriving, once each | At most 400 ms |
| Explain | Network states, result bars | About 1,000 ms per stage |

| Motion | Trigger | Value | Reduced motion | Change from guide |
|---|---|---|---|---|
| Tick row in header | Section crossing | 200 ms, `transform` | Instant | **Replaces the progress line** |
| Sliding nav pill | Section crossing | 200 ms, `--settle` | Instant | Same |
| Arrival highlight | `:target` | Color fade, about 700 ms, once | Keep, color only | **New** |
| Block reveal | Scrolled to, `md` and up | 300 ms fade, 400 ms move, 16 px, 60 ms stagger | None | **Was 700/1,000 ms, 20 px, 90 ms** |
| Hero entrance | Load | 500 ms, 14 px, under about 700 ms in total | None | **Was 1,000 ms** |
| Network | Load, then continuous | Cycle of about 4.7 s, repeating after a 6.5 s wait, with no Pause | Static SVG | **Pause button removed** |
| Result bars and `CountUp` | Reached, once | Up to 1,000 ms, ending together | Final state | Same |
| Career line | Scroll position | Follows scroll | Complete line | Same |
| Role dots | Observer | 200 ms | Lit | Same |
| Skill highlight | Click | 150 ms, color and outline | Same | Same |
| Button press | Pointer | 120 ms, `scale(0.97)` | None | **Replaces spring overshoot** |
| Theme wipe | Click | At most 400 ms | Instant | **Cap added** |
| Command palette | Keyboard | No animation | Same | **New rule** |

The 300/400 ms reveal speed reverses an earlier choice. Nishant approved it on 2026-11-04.

**Cut from the guide and prototype:**

- **`h2.wipe`:** it delays headings by 1.2 s and sets text to transparent.
- **Panel lift:** panels that aren't links shouldn't look clickable.
- **Magnetic button:** it moves its own hit area. Keep it only if it moves an inner element by at most 8 px; otherwise cut it.
- **Blurred header on phones:** use an opaque background below `md`.

**Technology:**

| Need | Use | Size |
|---|---|---|
| Career line | CSS `view()` | 0 KB |
| Block reveals | Existing `Reveal.tsx` | Already counted |
| Entry polish | `@starting-style`, `linear()` | 0 KB |
| Network | Hand-written canvas, lazy loaded | About 1 to 2 KB (estimate), 15 KB limit |

Scroll-driven animation has about 87% support by a derived estimate, and Firefox only added it on 2026-10-27. Browsers without it show a complete line, so test Firefox directly.

**Three CSS traps:**

- `overflow: hidden` on an ancestor breaks `position: sticky` and `scroll()`. Use `overflow: clip`.
- The `animation` shorthand resets `animation-timeline`, so declare the timeline after it.
- Exit transitions use `visibility`, because Firefox can't transition `display`.

## 5. Steps

Every step ends with the guide's check, run from `portfolio-redesign`:

```bash
npm run lint && npm test && npm run build && npx tsc --noEmit && PW_CHANNEL=chrome npm run check:site
```

Don't start a step until the previous one passes. Commit only when asked, and add files by name.

### Before Step 0: Clear the ground

**1. Confirm the code is clean.** The uncommitted components were set aside on 2026-11-04 (section 6). `git status --short` should show only this plan and `doc/step_tracker_backup.md`.

**2. Link this plan from the guide.** Done on 2026-11-04.

**3. Tighten `scripts/check-site.mjs`.** Today it looks only for the string `opacity:0` and counts only print pages, so it wouldn't catch hidden results or a missing Experience section. Add these checks:

| Check | Pass condition |
|---|---|
| Static HTML | No `opacity-0` class |
| Print | Every role title and earlier company is visible |
| Reduced motion | Results and role text have computed opacity 1 |
| Tab forwards and backwards | Focus is never fully under the header, at 375 and 1440 px |
| Target size | Controls are at least 24 px, at 375 and 1440 px |

**Done when:** each new check passes on the clean code. For the static HTML and print checks, also confirm they fail on the set-aside components, using a throwaway branch made with `git stash branch`. That command removes the stash once it applies, so keep the branch if the work should stay recoverable.

### Step 0: Approve the prototype

Follow the guide. Nishant approved these motion decisions on 2026-11-04, and they're recorded in the guide's §3:

| # | Decision | Choice |
|---|---|---|
| 1 | Reveal speed | 300/400 ms, keeping the slow pace for bars and network |
| 2 | Network | Runs continuously, with no Pause button |
| 3 | Panel lift, heading wipe, and magnetic button | Cut the first two; keep the third only if it moves an inner element by at most 8 px |

Decision 1 replaces the softer 700/1,000 ms timing Nishant asked for on 2026-11-03, because NN/g saw readers scroll past text that took longer than about 500 ms to fade in. It's a token change, so it's cheap to reverse.

**Done on 2026-11-04.** Nishant approved the prototype with these decisions applied, and its one requested change was removing the Pause button.

### Step 1: Foundation and position cues

Do the guide's Step 1, with these changes:

| File | Work | Check |
|---|---|---|
| `app/globals.css` | Set `--dur-fade: 300ms` and `--dur-reveal: 400ms` (per decision 1). Add `--dur-hero: 500ms` and `--dur-explain: 1000ms`. Point `.settle` at `--dur-hero` | Hero total stays under about 700 ms |
| `app/globals.css` | Add zero delays to the reduced-motion rule. Keep every `animation-timeline` inside `prefers-reduced-motion: no-preference` | With reduced motion, `document.getAnimations()` shows no running transform animations |
| `app/components/Header.tsx` | Skip the guide's progress line. Add a five-segment tick row on the header's bottom edge, `aria-hidden`, driven by the existing `active` state | Adds 0 px of page height; one segment is lit per section at 375 and 1440 px |
| `app/components/Header.tsx` | Test the observer's `-40% 0px -55% 0px` band at the bottom of the page. A short Contact section may never reach it | Contact is active at the bottom; if not, add a bottom-of-page rule |
| `app/components/Header.tsx` | Opaque background below `md`. Blur at `md` and up only if it passes the check | No red FPS bars while scrolling at 4x CPU throttle |
| `app/globals.css` | Add a `:target` color highlight on section headings | Every nav link lands with its heading visible below the header |
| `app/hooks/useTheme.tsx` | Cap the wipe at 400 ms, instant with reduced motion | No staggered color change during the switch |

### Step 2: Hero, network, and results

Do the guide's Step 2, with these changes:

| File | Work | Check |
|---|---|---|
| `NetworkCanvas.tsx`, `NetworkFallback.tsx`, `HeroNetwork.tsx` | Port from the prototype, not from the set-aside `HeroNetwork.tsx`. Repeat the cycle using the four existing state names, with no Pause button. Call `cancelAnimationFrame` on cleanup. Stop drawing through `IntersectionObserver` and `visibilitychange`. Cap the device pixel ratio | Stops off screen and resumes on return; still with reduced motion; cleanup works under Strict Mode; no more than 3 flashes per second |
| `HeroNetwork.tsx`, `app/globals.css` | On phones, show only the current state's label, on one line | First-screen budget passes at 375×812 |
| `CountUp.tsx` | Final text in the HTML, animated digits `aria-hidden`, `tabular-nums`, no live region. Ends with its bar | Static HTML holds every figure; no layout shift while counting |
| `ResultsLedger.tsx`, `app/data/experience.ts` | The `before` values are drawn scales, not facts, except where the résumé states a baseline such as "10 h → 20 min". Never render them as text | Bars are `aria-hidden` and `no-print`; a test asserts no `before` or `after` number renders |
| `Reveal.tsx` | Keep it. Add the guide's `playOnLoad`, and skip the hidden state below `md`. Update `__tests__/Reveal.test.tsx` | No `reveal-pending` class at 375 px |

### Step 3: Experience, projects, and skills

Do the guide's Step 3, with these changes:

| File | Work | Check |
|---|---|---|
| `Section.tsx` | Add `aria-labelledby`. Take the heading out of `Reveal`. Add a `rail` prop for Experience, Projects, and Skills: from `lg` up, a sticky heading column beside the body. Results stays full width | Last result ends within 900 px at 1440×900; sticky holds at 1024 and 1440 px |
| `Section.tsx`, `app/globals.css` | Below `lg`, make `.label-mono` stick under the header: opaque, about 32 px. Raise phone `scroll-padding-top` from 5.5rem to about 6.5rem | Page stays under 8,500 px; focus is never covered in either direction; works at 320 px |
| `app/globals.css` | Print: static position and one column for the rail and label | 3 A4 pages; every role title and earlier company is visible |
| `Experience.tsx`, `RoleDots.tsx` | Build the career line and dots per the guide, with `animation-timeline` inside `@supports` and `no-preference`. Keep the `<ol>`, company block, earlier roles, and role skills | The "lists earlier work" test passes; line is complete without support |
| `ProjectDiagram.tsx`, `Projects.tsx` | Static diagrams from `flow`, with numbered captions and no entrance of their own | `aria-label` lists the steps; hidden in print |
| `SkillExplorer.tsx` | Use one always-mounted `role="status"` sentence with counts, instead of `aria-live` on the whole panel. Add `aria-pressed` on chips | Status exists on first render; count matches the `.match` elements |
| `PanelGlow.tsx` | Passive listener, fine pointer only, off with reduced motion. First thing to cut if over budget | No long tasks at 4x throttle |

### Step 4: Palette and small touches

Do the guide's Step 4, with these changes:

- Load `CommandPalette` on first open, with no entrance animation.
- Apply decision 3 to the panel lift, heading wipe, and magnetic button.
- Keep `.btn:active` feedback and the `CopyEmail` confirmation.
- Put hover effects inside `@media (hover: hover)`.

**Done when:** the palette works by keyboard alone, and first-load JavaScript is under 175 KB. The clean code measured 154 KB on 2026-11-04, before any of this work, so rebuild and re-measure here.

### Step 5: Test the motion

Do the guide's Step 5, and add the checks automation can't do:

- [ ] Record Chrome's Performance panel at 4x throttle on the hero, a fast scroll, and a skill selection. Lighthouse doesn't scroll by default.
- [ ] Turn on the real OS reduced-motion setting while the page is open.
- [ ] Test Firefox 159 and Safari 26 or later.
- [ ] On a physical phone, tap during scrolling, and go back in Safari.
- [ ] Check count-ups and the skill status with VoiceOver and NVDA.
- [ ] Record the desktop page length. About 5 to 7 screens at 1024×768 is a guide from the examples, not a limit.

### Step 6: Release, then test for fatigue

Do the guide's Step 6. In its 3 to 5 person test, add these tasks:

1. Find where Nishant used Django.
2. Say roughly how much of the page is left.
3. Reach the email from the middle of Experience.

Ask whether anything made them wait, and note where they stop scrolling. Don't treat time on page as success, because a lost visitor also scores high.

**Fallback:** only if people stall in Experience, offer native `<details>` for older roles on phones, with summaries that state a result. This reverses the decision that every bullet shows on screen, so it needs Nishant's approval and a print and no-JavaScript check first.

## 6. Components set aside

Nishant approved discarding the uncommitted animated components on 2026-11-04. They're kept in a git stash named "Uncommitted animated components, discarded 2026-11-04", so don't port from them.

- **Changes removed:** `app/components/Experience.tsx`, `Hero.tsx`, `app/globals.css`, `app/page.tsx`
- **Files removed:** `app/components/AnimatedResults.tsx`, `AnimatedResultsImproved.tsx`, `CareerPath.tsx`, `HeroNetwork.tsx`

The audit read this code but didn't run it. It found no invented figures, but it did find these problems:

- Results and roles start hidden in the static HTML, so they don't appear without JavaScript.
- `CareerPath` is `no-print`, so Experience disappears from the printed résumé.
- Earlier roles and role skills are gone, so the home test likely fails.
- The canvas ignores reduced motion, never cancels its loop, and has no Pause or fallback.
- Light-theme hero text has about 1.1:1 contrast by calculation.

`doc/step_tracker_backup.md` is still in the folder and untracked. It's a document rather than a component, so it wasn't set aside.

## 7. Not verified

- No study measures scroll fatigue on a finite page or tests a one-page portfolio. The rules here are borrowed from other contexts, such as news pages and web surveys.
- The tick row and stacked sticky labels are inferred from examples and untested. They might feel cramped on a 320 px phone.
- Entrance distances, stagger limits, and count-up lengths are judgment calls, so check them by eye.
- Library sizes came from bundlejs, so Next.js output will differ somewhat. The canvas size is an estimate.
- The network doesn't meet WCAG 2.2.2 (Level A), by Nishant's choice. Automated checks won't flag this.
- How the reduced-motion rule treats scroll-linked animation needs a browser test.
- Real phones, screen readers, Safari, Firefox, and whether the motion feels good all need a person.
