# Portfolio Redesign: Implementation Spec

**The look in this spec is being replaced.** Nishant found it plain and old, so the [Control Room guide](control-room.md) is the current plan.

Written 2026-11-02 against `main` at `045ec05`. The reasoning and sources are in `reports/Portfolio redesign and UX plan.md`.

Follow the steps in order. Every code change is in a patch in `doc/redesign/patches/`, so there is no code to retype. Each step ends with a pass check, and you don't move on until it passes.

No plan can promise zero mistakes. This one makes mistakes hard to make and easy to catch. [Section 8](#8-what-this-spec-doesnt-cover) lists what the checks can't catch.

## Update: applied together, with the full résumé

On 2026-11-03 Nishant asked for every résumé detail to be shown and for softer transitions. Steps 1–3 were then applied together on `redesign-content-motion`, so the patches record the starting point and the code is now the reference. Where this spec differs, the code wins:

- **Experience:** every bullet shows on screen; nothing is print-only. Technology Intern, Software Engineer, and Software Engineer II are one entry, because the résumé lists them as one role.
- **Budgets:** the page may be 8,500 px tall at 375 px (it is 7,977 px), and the results table has 7 rows.
- **Projects and skills:** there are five projects, and every résumé skill is listed.
- **Motion:** each block reveals on its own, 90 ms apart, over 700 ms (fade) and 1,000 ms (movement). The hero and results now ease in on load, and the theme crossfade takes 450 ms.
- **Status:** Step 0 is merged in PR #4. Steps 1–3 and Step 4's doc edits are merged in PR #5. The real-people test in Step 4 hasn't been done.

## 1. Goal

Make the site's key facts quicker to reach, and make its look and transitions more elegant, without losing speed or the printed résumé.

| Measure | Today | Target | Tested result |
|---------|-------|--------|---------------|
| Employer on a 375×812 phone | 1.7 screens down | First screen | y=140 |
| Résumé and email actions on a phone | Résumé in hero only, email 9.6 screens down | First screen | y=372 or less |
| Results on the first phone screen | 1 row | 2 or more rows | 2 rows end at y=612 |
| Page height at 375 px | 8,629 px | 7,000 px or less | 5,990 px |
| Printed résumé (A4) | 4 pages | 3 pages or fewer | 3 |
| First-load JavaScript (Brotli) | 192 KB | 160 KB or less | 154 KB |
| Lighthouse on mobile (performance / accessibility / best practices / SEO) | Performance 96 | Performance 90 or more, others 100 | 96/100/100/100 |
| Lighthouse on desktop | Not re-measured | Performance 90 or more, others 100 | 100/100/100/100 |

**Out of scope:** case-study pages, a downloadable PDF, a photo, and analytics. Each can be added later without changing this design.

## 2. Decisions

Nishant confirmed all seven on 2026-11-02. Decisions 1 and 6 can still be reversed after seeing Step 3's preview.

| # | Decision | Confirmed answer | If this changes later |
|---|----------|---------|---------------------------|
| 1 | Visual direction | "The Annual Report" | Change only the token values in patch 3, before Step 3 |
| 2 | Downloadable résumé PDF | No; keep the print button | Add it after Step 4 |
| 3 | Contact form | Removed | Don't use patch 2 as written; the spec needs revising first |
| 4 | Freelance message | None; the site stays focused on hiring | Add a block after Step 4 |
| 5 | Results wording | Current approved figures only | Edit `app/data/experience.ts` after Step 4 |
| 6 | First-visit theme | Follows the visitor's system, otherwise dark | Leave out the `themeScript` and `useTheme` changes in patch 3, and its theme test |
| 7 | Project links | None yet | Add `liveDemo` or `repo` in `app/data/projects.ts` at any time |

## 3. Design

### Structure

The site stays one static page. Nothing is added at runtime, and there's still no server.

```text
layout.tsx ── theme script, fonts, metadata
 ├─ Header ─────── section links · Contact · Résumé · theme · menu
 ├─ page.tsx
 │   ├─ Hero ───────────── employer line, one-sentence h1, Résumé + Email
 │   ├─ ResultsLedger  NEW  #results, replaces ImpactPanel; hidden in print
 │   ├─ Section: Experience  repeated bullets become print-only
 │   ├─ Section: Projects    hairlines instead of cards
 │   ├─ Section: Skills      plain lists instead of chips
 │   └─ Section: Contact     visible email + CopyEmail (NEW); form removed
 └─ Footer

Section ── wraps its content in one Reveal
Reveal ─── one shared IntersectionObserver, replaces Framer Motion
```

### Color tokens

Values go in `app/globals.css` as space-separated RGB. The hex values below are for reference. The lowest ratio for each token was recalculated with the WCAG formula.

| Token | Light | Dark | Lowest contrast (light / dark) |
|-------|-------|------|--------------------------------|
| `canvas` | `#FAF8F4` | `#14130F` | Background |
| `surface` | `#F1EDE5` | `#1F1D18` | Background |
| `raised` | `#E9E4DA` | `#2A2720` | Background |
| `ink` | `#1C1A17` | `#EDE9E1` | 13.70 / 12.30 |
| `muted` | `#5F5A52` | `#A8A296` | 5.40 / 5.87 |
| `accent` | `#8F2F1E` | `#E8A07F` | 6.39 / 6.93 |
| `on-accent` | `#FFFFFF` | `#14130F` | 8.10 / 8.64 on `accent` |
| `rule` (control borders) | `#8C8578` | `#6F6A5F` | 3.45 / 3.45 on `canvas` |
| `line` (decorative) | `#DDD6C9` | `#37342C` | Exempt |

**Rules:**
- Result figures use `ink`, never `accent`, because a red "−60%" reads as a loss.
- Use `rule` on `canvas` only. It falls below 3:1 on `raised`.

### Type

| Use | Font | Notes |
|-----|------|-------|
| Headline and headings | Newsreader, 400–500 | No `opsz` axis (see below) |
| Body and interface | Instrument Sans | Already installed |
| Labels and figures | JetBrains Mono, 12–14 px | `preload: false`, tabular figures |

### Motion

CSS does all the animation, using the tokens `--dur-fast` 150 ms, `--dur-base` 200 ms, `--dur-reveal` 350 ms, and `--ease-out`. Only `transform` and `opacity` are animated, apart from short color changes on hover.

| Element | Behavior | With reduced motion |
|---------|----------|---------------------|
| Hero and results | No entrance; they're simply there | Same |
| Mobile menu | Opens over the content in 200 ms, closes in 150 ms, moves 8 px | Instant |
| Active section link | Underline grows in 200 ms | Instant |
| Sections below the screen | One fade and 12 px rise per section, 350 ms | Never hidden |
| Theme change | 200 ms whole-page crossfade | Instant |
| Button press | Scales to 0.97 | Instant |

### Key trade-offs

| Choice | Why | Cost |
|--------|-----|------|
| Remove Framer Motion | It cost 38 KB Brotli for two simple effects | Complex animations would need it back |
| Newsreader without `opsz` | Tested: with `opsz` the font is 132 KB and performance fell to 94; without it the font is 58 KB and performance is 96 | Large headings are slightly less refined |
| Hide sections only after JavaScript loads | A failed script can never hide content | Sections already on screen don't animate |
| Print-only bullets instead of accordions | Nothing to open, and print and search keep the full text | The DOM keeps some hidden text |
| Single header link list | Keeps Contact visible on phones without a duplicate link | Links are shown or hidden per item |

## 4. Rules for every step

1. **Never publish private data.** The phone number and `NishantResume.pdf` stay out of the site and out of git. This spec also kept the internal project name off the site, until Nishant chose to publish it on 2026-11-04.
2. **Never run `git push --mirror`.** Local checkpoint refs contain the private résumé.
3. **Never run a bare `git add -A` or `git add .`.** `reports/` and `research_notes/` are untracked on purpose. Use the exact commands below.
4. **Commit with the linked email.** Vercel blocks deployments from other addresses. `git config user.email` must print `nishantnks@hotmail.com`.
5. **Don't edit a patch to make it apply.** See [Section 6](#6-if-something-goes-wrong).
6. **One step, one PR, merged in order.** Merging to `main` updates the live site immediately.

## 5. Steps

### Before you start

You need Node 20 or newer and a clean checkout. Run this once:

```bash
git fetch origin && git status --short
```

The only entries it may list are `.claude/`, `reports/`, `research_notes/`, and `doc/redesign/`.

### Step 0: Put this spec on `main`

```bash
git switch -c redesign-0-spec origin/main
```

```bash
git add doc/redesign
```

```bash
git commit -m "Add the redesign spec and patches"
```

```bash
git push -u origin redesign-0-spec
```

Open a PR and merge it. Content on the site doesn't change.

**Pass:** `git show origin/main:doc/redesign/spec.md` prints this file.

### Step 1: Add the safety checks

This adds `scripts/check-site.mjs` and a CI step. It measures the real site in a browser. The site itself doesn't change.

```bash
git fetch origin && git switch -c redesign-1-checks origin/main
```

```bash
git apply --check doc/redesign/patches/1-checks.patch && git apply doc/redesign/patches/1-checks.patch
```

```bash
npm ci && npm i -D playwright@1.64.1 && npm pkg set scripts.check:site="node scripts/check-site.mjs"
```

```bash
npx playwright install chromium
```

Then run the checks (the same command in every step):

```bash
npm run lint && npm test && npm run build && npx tsc --noEmit && npm run check:site
```

**Pass:** the command exits with no error, and no line starts with `FAIL`. Then commit and open a PR:

```bash
git add scripts .github package.json package-lock.json && git commit -m "Add browser checks for the built site"
```

```bash
git push -u origin redesign-1-checks
```

**Pass before merging:** CI is green on the PR. This is the first CI run with a browser, so it's the one most likely to need attention.

### Step 2: Make details easier to reach, and replace the motion layer

This is the largest step. It changes the hero, header, results, experience, projects, skills, and contact sections, and it removes Framer Motion and the form. The colors and fonts stay as they are, so review it for content and behavior, not looks.

```bash
git fetch origin && git switch -c redesign-2-access origin/main
```

```bash
git apply --check doc/redesign/patches/2-access-and-motion.patch && git apply doc/redesign/patches/2-access-and-motion.patch
```

```bash
npm ci && npm uninstall framer-motion
```

```bash
npm run lint && npm test && npm run build && npx tsc --noEmit && npm run check:site
```

**Pass:** no `FAIL` lines, and all first-screen, menu, reveal, and theme checks now run. Then check these by hand on the Vercel preview, signed in to Vercel:

- [ ] Tab through the page: focus is visible, and the closed menu is skipped.
- [ ] **Copy email** works and shows "Email address copied."
- [ ] **Save résumé as PDF** opens the print dialog from both the header and the hero.
- [ ] The print preview has experience, projects, skills, education, and contact, with no header or results table.

```bash
git add app __tests__ scripts tailwind.config.ts .env.example package.json package-lock.json && git commit -m "Put key details first and replace Framer Motion with CSS"
```

```bash
git push -u origin redesign-2-access
```

### Step 3: Apply the new look

This changes the color values, the heading font, and the favicon and sharing image, and makes the first visit follow the system theme. Nishant reviews decisions 1 and 6 on this step's Vercel preview. If the look is rejected, close the PR without merging, and the site keeps everything from Step 2.

```bash
git fetch origin && git switch -c redesign-3-look origin/main
```

```bash
git apply --check doc/redesign/patches/3-look.patch && git apply doc/redesign/patches/3-look.patch
```

```bash
npm ci && npm pkg set scripts.make:og="node scripts/make-og.mjs" && npm run make:og
```

```bash
npm run lint && npm test && npm run build && npx tsc --noEmit && npm run check:site
```

**Pass:** no `FAIL` lines. Then run Lighthouse against the built site, in two terminals:

```bash
npx serve@14 out -l 4180
```

```bash
npx lighthouse@12 http://localhost:4180/ --view
```

**Pass:** performance is 90 or more, and the other three scores are 100. Also check by hand:

- [ ] With the system set to light, then dark, a first visit in a private window never flashes the wrong theme.
- [ ] A saved choice from the theme button beats the system setting after a reload.
- [ ] `public/og.png` shows the new colors and the name "Nishant".

```bash
git add app __tests__ public scripts package.json package-lock.json && git commit -m "Apply the Annual Report look"
```

```bash
git push -u origin redesign-3-look
```

### Step 4: Update the docs and test on real people

Make these edits by hand on a branch called `redesign-4-docs`:

| File | Change |
|------|--------|
| `README.md` | Animation row becomes "CSS"; remove the "Contact form" section; add `check:site` to the commands |
| `docs/FAQ.md` | Remove questions 1 and 2, then renumber |
| `docs/Deploy.md` | Remove the Formspree sentence |
| `docs/Next-Steps.md` | Remove "Connect Formspree"; the phone test checks copying the email instead of the form |
| `implementation_plan.md` | Update the Motion, Contact, Files, Dependencies, Testing, and Remaining work entries |
| `doc/launch_plan.md`, `doc/step_tracker.md`, `doc/implementation_review.md` | Mark the Formspree items as dropped by this redesign |
| `doc/planning_materials.md` | No change; it's a historical record |
| `CHANGELOG.md` | Add the redesign under `[Unreleased]` |

**Pass:** this prints only `doc/` history lines and the changelog:

```bash
git grep -n -iE 'formspree|framer|contactform|impactpanel|motionprovider'
```

Then test with 3–5 people on a phone, ideally including a recruiter and an engineer. Ask them what level this person is, where they work, to get the résumé, and to email them. Also do the checks no automated tool covers: a physical phone, a screen reader, and printing from Safari and Firefox on A4 and Letter.

**Pass:** everyone finds the level and employer within five seconds and finishes both tasks unaided. Anything less goes back in as a new fix, not a change to this spec.

## 6. If something goes wrong

| Symptom | Cause | Fix |
|---------|-------|-----|
| `git apply --check` fails | `main` changed after this spec was written | Try `git apply --3way` on the patch, and resolve conflicts by keeping both changes; don't hand-edit the patch |
| `check:site` says `ENOENT out/index.html` | The build hasn't run | Run `npm run build` first |
| Browser won't launch | Chromium isn't installed | Run `npx playwright install chromium`, or set `PW_CHANNEL=chrome` to use installed Chrome |
| CI fails on `playwright install` | Network or system packages | Re-run the job once, then read its log; don't remove the step |
| Vercel shows **Blocked** | Commit email isn't linked | Set `git config user.email nishantnks@hotmail.com`, then add an empty commit |
| Performance below 90 | Usually fonts or a slow machine | Run Lighthouse 3 times and use the middle score, and check that `axes: ['opsz']` isn't in `app/layout.tsx` |
| Résumé is more than 3 pages | Print rules changed | Check `.role` still has `display: block !important` under `@media print` |
| Résumé is off-white in print | Print tokens lost to `:root` | The print block must start with `:root, html.dark` |
| Content squeezed into a narrow column in print | Same `.role` rule | Same fix as above |

**To undo a merged step:** revert its merge commit on GitHub, or run `git revert -m 1 <merge-commit>`. Revert later steps first. Vercel can also roll back the live site instantly from its Deployments page.

## 7. What the patches change

| Patch | Files | Summary |
|-------|-------|---------|
| `1-checks.patch` | `scripts/check-site.mjs`, `.github/workflows/ci.yml` | Browser checks with today's numbers as budgets |
| `2-access-and-motion.patch` | 30 files; deletes `ContactForm`, `ImpactPanel`, `MotionProvider`, and the form test | New hero, ledger, header, reveal, contact, print rules, tests, and tighter budgets |
| `3-look.patch` | `globals.css`, `layout.tsx`, `useTheme.tsx`, its test, `favicon.svg`, `make-og.mjs` | Colors, font, system theme, and sharing image |

## 8. What this spec doesn't cover

**Tested:** Steps 1–3 were run with these exact commands on a clean copy of `main` at `045ec05`. Lint, tests (26), type check, build, and `check:site` passed at each step. After Step 3, three Lighthouse runs each on mobile and desktop gave the results in [Section 1](#1-goal), and axe found no violations in either theme at 1440 px and 375 px.

**Not tested:**
- Step 0's and Step 4's commands, and everything that happens on GitHub or Vercel.
- The CI step itself. Locally, the checks ran with installed Chrome (`PW_CHANNEL=chrome`), so `npx playwright install chromium` wasn't run.
- Safari, Firefox, a physical phone, or a screen reader.
- The theme crossfade's appearance. The checks confirm that it switches and cleans up, not how it looks.

**Judgment calls:** the visual direction hasn't been seen by anyone but the author, and no study measures how recruiters use engineers' portfolio sites. Step 4 exists to test both.

## 9. What to revisit as the site grows

- **More than about five projects:** add filtering or case-study pages.
- **Case-study pages:** use React's `<ViewTransition>`, tested only in Chromium so far, and add the routes to `app/sitemap.ts`.
- **Complex animation:** reconsider a library only if CSS can't do it, and measure its size first.
- **Freelance work:** check that Vercel's plan allows commercial use.
