# Unified Design Plan

A step-by-step plan for designing or redesigning an app's interface, from the first brief to the live release. It works for any web or mobile app and for any agent or person doing the work. It was written from the Signal rebuild of this site (2026-11-12); the [worked example](#worked-example-signal) shows how each stage went here.

The same plan is installed as the `unified-design-plan` skill, so agents can load it in other projects.

## How the plan works

- **Twelve stages, in order.** Each stage ends in one thing a person can check.
- **One gate per stage.** Stop after each stage, show the result, and wait for the owner to say "start the next stage". Do not run ahead.
- **One commit per stage**, on a branch or worktree of its own. Merge only on approval.
- **Three living files.** `PRODUCT.md` holds what is true about the product. `DESIGN.md` holds the look. The plan file holds the stages and the decisions. When a design choice changes, update `DESIGN.md` in the same commit as the code.
- **The plan is a draft; `DESIGN.md` wins.** Ideas in the plan may be dropped during sign-off. Record the change under Decisions with its date.

## Stages

| # | Stage | What gets made | Gate |
|---|---|---|---|
| 1 | Constraints | Notes on the existing code, docs, platform, budgets and animation library | Owner confirms refine or rebuild |
| 2 | Product truth | `PRODUCT.md` | Owner confirms the facts and content rules |
| 3 | Concept | One idea with a job, a visual direction, resources picked and skipped | Owner picks the concept |
| 4 | Budgets and fallbacks | Numbers written into the plan | Owner accepts the numbers |
| 5 | Direction sign-off | A one-screen mock and `DESIGN.md` | Owner approves the mock |
| 6 | Scaffold | Branch, framework, strict types, lint, format, CI | The empty app builds in CI |
| 7 | Content layer | One typed content file and its tests | Tests pass; no private data ships |
| 8 | Static page | Every section, with no motion | Looks finished at three widths, both themes |
| 9 | Motion layer | Load sequence, scroll effects, hover | Works with reduced motion and without JavaScript |
| 10 | Heavy visual layer | 3D, canvas, video or large media, if the concept needs one | Tiers and fallback work; budget met |
| 11 | Polish and checks | Meta tags, share image, tests, measurements | Results reported, gaps included |
| 12 | Ship | Preview, pull request, merge, live check, docs | Owner approves; the live address shows the new build |

### 1. Constraints

Read before choosing anything:

- Existing `PRODUCT.md`, `DESIGN.md`, tokens and component library.
- The agent instructions file (`AGENTS.md`, `CLAUDE.md`) and the framework's own docs for the installed version.
- The animation library already installed. Never add a second one.
- Platform: web, React Native, native iOS or native Android.
- Any size or speed budget, and how the app is hosted.

Then decide with the owner: **refine** (keep the identity, change the parts in scope) or **rebuild** (keep only content, assets and hosting; treat the old look as something to move away from). Write down what carries over.

### 2. Product truth

Write or update `PRODUCT.md`: who uses the app, what they must learn or do on the first screen, what evidence exists (and what does not), and the constraints. Add the content rules here:

- Every claim comes from a named source. No invented figures, testimonials or logos.
- List the private details that must never be published (phone numbers, private files, keys).

### 3. Concept

Pick one idea that does a job for the product, not decoration. State it in two sentences. Then set the visual direction (colour strategy, type, layout) and choose resources with the `choosing-ui-resources` skill, or the project's own kit. Record what was picked, what was read for ideas only, and what was skipped and why. Skip anything that needs a sign-in or a paid plan.

### 4. Budgets and fallbacks

Write numbers before writing code:

- JavaScript before any heavy visual, and the heavy chunk on its own. **Measure the framework's empty-app size first**, and set the budget above it.
- Largest paint on a phone, and a frame-rate target.
- Device tiers: full, light and off. Say what puts a device in each tier.
- What a visitor gets with reduced motion, with no JavaScript, with data saving on, and without the graphics API.
- Accessibility level (WCAG 2.2 AA unless the owner says otherwise).

### 5. Direction sign-off

Build one screen as a static HTML mock: the hero with the real name, real copy, the palette and the fonts. Put every optional extra in the mock (custom cursor, sound, magnetic buttons), so the owner can refuse it now and not after launch. On approval, write `DESIGN.md`:

- World: the one idea, in a paragraph.
- Colour tokens with their use and contrast, for each theme.
- Type: faces, scale, measure.
- Space, radius, elevation.
- Components and their states.
- Motion: every effect with its duration and easing, and what reduced motion and no JavaScript do.
- Heavy visual: tiers, budget, fallback.
- Content rules and banned patterns.

### 6. Scaffold

New branch or worktree. Strict types, lint, format and a CI workflow that runs install, lint, build, type check and tests. In a rebuild, remove the old code in one commit and keep only the assets.

### 7. Content layer

Put all text in one typed content file, with every fact traced to its source. Add two tests: one that checks the content against the source, and one that fails if a private detail appears in the content or in the built output.

### 8. Static page

Build every section in plain markup and styles, with no motion and no heavy visual. It must look finished at a phone, a tablet and a desktop width, in every theme. Use real HTML for all content. This page is the fallback for every later layer, so it has to stand on its own.

### 9. Motion layer

- Content is visible by default. Hide something for an intro only from a script that runs when motion is allowed, and show it again on a timer if the motion code never loads.
- One animation library and one clock for scroll effects.
- The largest text on a phone must not wait for an animation, or the largest paint is delayed.
- Hover styles only inside `@media (hover: hover)`, so a tap never leaves one stuck.
- Every effect has a reduced-motion answer.

### 10. Heavy visual layer

Only if the concept needs one.

- Load it in its own chunk after the page is interactive. A device in the "off" tier never downloads it.
- Show a still fallback under it until the first frame draws.
- Do slow setup work (shader compiling, decoding) off the main thread or in async steps before the first frame.
- Cap the pixel ratio, and stop drawing when the tab is hidden.
- Hide it from assistive technology and from pointer events. All content stays in HTML above it.
- Test the pure parts (tier choice, geometry) with unit tests.

### 11. Polish and checks

Polish: load sequence timing, hover and press states, the theme switch, the share image, the icon and the meta tags.

Checks, with the result of each written into the pull request:

- Type check, lint, format, build.
- Unit tests for content and fallback logic.
- Browser smoke tests at three widths, in every theme, and with reduced motion.
- Lighthouse on mobile and desktop.
- Bundle sizes against the budgets.
- A frame-rate spot check.

**Measure before fixing.** Find out what a slow number is made of before changing code. Report every budget that was missed and every place the build departs from the plan. Do not hide a gap.

### 12. Ship

1. Push the branch and open the preview.
2. The owner reviews the preview.
3. Open a pull request with the summary, the checks, the known gaps and the after-merge steps.
4. Wait for CI, then merge only on the owner's approval.
5. Confirm that the live address serves the new build. Some hosts do not move the public address on every merge.
6. Update the README and the docs so they describe the new app.

## Plan file template

Save as `docs/redesign/<name>-plan.md`:

```markdown
# <App> Design Plan: <concept name>

Drafted <date>. Refine or rebuild: <which>.

## What carries over
## Concept
### Visual direction
## Stack
| Layer | Choice | Why |
## Resources
- Picked: / Read for ideas only: / Skipped (with reason):
## Performance and fallbacks
- Budgets: / Loading: / Fallbacks: / Runtime: / Accessibility:
## Steps
1. ... (one gate each)
## Decisions (<date>)
```

## Common mistakes

| Mistake | Fix |
|---|---|
| Building before the owner has seen a mock | Stage 5 comes before any app code |
| Adding motion while building the sections | Finish the static page first; it is the fallback |
| A JavaScript budget below the framework's own size | Measure the empty app first |
| Hiding content in CSS and showing it from JavaScript | Visible by default; hide only from a script, with a timer to undo it |
| Guessing why the page is slow | Profile first, then fix the measured cause |
| An extra the owner never saw (custom cursor, sound) | Show every extra in the mock |
| Docs that still describe the old design after the merge | Stage 12 includes the docs |
| Claiming a budget was met when it was not | List it under known gaps |

## Worked example: Signal

The plan for this site is [`redesign/rebuild-3d-plan.md`](redesign/rebuild-3d-plan.md), and the look is in [`DESIGN.md`](../DESIGN.md).

| Stage | What happened here |
|---|---|
| 1 | Rebuild. Only the résumé facts, `public/` assets and the Vercel project carried over |
| 3 | Concept "Signal": a field of network nodes that shows the path from network engineering to AI tools. GSAP was kept as the one animation library; Motion and Spline were skipped |
| 4 | 120 KB page JavaScript, 260 KB for the 3D chunk, largest paint under 2.5 s, 4,000 nodes on desktop and 1,500 on phones |
| 5 | `docs/redesign/signal/hero-mock.html` was approved. Glass cards were in the plan and were dropped in `DESIGN.md` |
| 7 | `content/site.ts`, with tests that block the phone number and the private résumé file |
| 8 | Hero, selected work, experience, skills, contact and footer at 375, 768 and 1280 px in both themes |
| 9 | GSAP, ScrollTrigger and Lenis. The hero lede was taken out of the intro so it would not delay the largest paint |
| 10 | React Three Fiber in its own chunk, with high, low and off tiers and a still glow as the fallback |
| 11 | Lighthouse mobile performance 96–97 and accessibility 100; 20 unit tests and 18 browser tests |
| 12 | Merged as pull request 15, then checked that `iamnishant14.vercel.app` moved to the new build |

What this build taught, and where each lesson went in the plan:

- **The page JavaScript came to 174 KB against a 120 KB budget**, because Next.js and React alone are about 171 KB. Stage 4 now says to measure the framework first.
- **A 1,450 ms main-thread block on phones was shader compiling, not hydration.** Compiling with `compileAsync` before the first frame cut it to about 100 ms. Stage 11 says to measure before fixing.
- **The cursor ring was built, shipped, and removed the same day** because the owner did not want it. Stage 5 now puts every extra in the mock.
- **Reduced motion departs from the plan.** The plan said a still image with no WebGL; the build holds the live field still. The pull request and `DESIGN.md` both say so.
