# Control Room Redesign: Implementation Guide

Written 2026-11-03 against `main` at `e810c90`. This guide replaces the "Annual Report" look described in [`spec.md`](spec.md). Résumé content, the browser checks, and the CSS motion approach all carry over.

**Status: live since 2026-11-04.** Steps 0–4 are done and merged in [PR #6](https://github.com/iamnishant14/portfolio/pull/6) as `a01ee38`. Step 5's manual checks and Step 6's real-people test are still open; the [tracker](../../docs/step_tracker.md) lists them. Nishant approved the prototype on 2026-11-04, with one change: the network runs continuously, with no Pause button. See section 3.

Follow this guide together with [`docs/revamp-plan.md`](../../docs/revamp-plan.md), which changes specific values and steps. Where the two differ, the plan wins.

## 1. Goal

Make the site look modern and unique, with features that feel good to use, and animation that tells Nishant's story. The site should behave like a calm network operations screen, because catching and fixing network problems is Nishant's actual work.

| Keep | Replace | Add |
|------|---------|-----|
| One static page, with no server | Colors, fonts, and most section layouts | Living network hero |
| All résumé content in `app/data/` | Results table, which becomes panels | Animated results |
| Printed résumé, 3 A4 pages | Plain experience list | Career path line |
| Copy email, with no contact form | Plain project list | Project diagrams |
| No animation library | Plain skills list | Skill explorer and command palette |

**Reference:** [`control-room-prototype.html`](control-room-prototype.html) is a working version of the look. Open it through its [private artifact](https://claude.ai/artifact/34rdQrsPEfjshzs2PWwga4), or copy its CSS and script when a step says to port from it. Save any approved changes back to this file.

## 2. Rules

1. **No invented content.** Every number and label comes from `NishantResume.pdf` or the existing `app/data/` files. The network is an illustration, so it shows no "live" readings, uptime, or status figures.
2. **Keep private data out.** The phone number and `NishantResume.pdf` stay off the site and out of git. Nishant chose to publish the internal project name on 2026-11-04.
3. **Nothing depends on animation.** Static HTML holds all content and final numbers. With reduced motion on, or if JavaScript fails, the page is complete and still.
4. **Never run a bare `git add -A` or `git add .`.** Add files by name. `reports/`, `research_notes/`, and `.claude/` stay out of commits.
5. **Commit with the linked email.** `git config user.email` must print `nishantnks@hotmail.com`.
6. **Work in `../portfolio-redesign`.** The main `portfolio` folder has uncommitted work with invented figures, such as "200+ Team Members Mentored". Don't copy from it or commit it.
7. **Don't move on from a step until its checks pass.**

The same check runs at the end of every step. `PW_CHANNEL=chrome` uses installed Chrome:

```bash
npm run lint && npm test && npm run build && npx tsc --noEmit && PW_CHANNEL=chrome npm run check:site
```

## 3. Design values

Values go in `app/globals.css` as space-separated RGB, the format `tailwind.config.ts` expects. "Lowest contrast" is against all three background tokens in that theme. The light `accent`, `rule`, and `alert` are darker than the prototype's, because its values missed the targets.

| Token | Dark (default) | Light | Lowest contrast (dark / light) |
|-------|----------------|-------|--------------------------------|
| `canvas` | `10 15 20` | `244 247 248` | Background |
| `surface` | `17 24 32` | `255 255 255` | Background |
| `raised` | `24 34 44` | `232 238 240` | Background |
| `line` (decorative) | `36 49 60` | `211 220 224` | Exempt |
| `dim` (decorative, never text) | `74 90 103` | `169 182 189` | Exempt |
| `rule` (control borders) | `98 113 125` | `116 131 141` | 3.2 / 3.3 |
| `ink` | `232 238 242` | `14 26 34` | 13.76 / 15.06 |
| `muted` | `147 164 177` | `79 97 109` | 6.28 / 5.49 |
| `accent` | `45 212 191` | `10 111 100` | 8.65 / 5.16 |
| `on-accent` | `6 33 30` | `255 255 255` | 9.07 / 6.05 on `accent` |
| `alert` | `245 184 75` | `138 87 0` | 9.08 / 5.2 |

Use `alert` only for the moment the network finds a problem, never for results.

| Part | Choice |
|------|--------|
| Text font | `Geist` from `next/font/google`, weights 400–600 |
| Labels and figures | `Geist_Mono`, `preload: false`, tabular figures |
| Headline | Weight 500, letter spacing −0.045em, `clamp(2.35rem, 1.3rem + 4.6vw, 5rem)` |
| Panels | 16 px radius, 1 px `line` border, faint inner top highlight |
| Page background | `canvas`, with a faint 26 px dot grid |
| First visit | Always dark; a saved choice wins |

**Motion tokens:**

| Token | Value |
|-------|-------|
| `--settle` | `cubic-bezier(.22, 1, .36, 1)` |
| `--dur-fade` | 300 ms |
| `--dur-reveal` | 400 ms |
| `--dur-hero` | 500 ms |
| `--dur-explain` | 1,000 ms |

Animate only `transform`, `opacity`, `width` on the small result bars, and short color changes.

**Motion decisions, approved 2026-11-04:**

| Decision | Choice |
|----------|--------|
| Reveal speed | 300/400 ms, keeping the slow pace for the bars and network |
| Network | Runs continuously, repeating the fault and recovery cycle, with no Pause button. Stops off screen and in hidden tabs, and stays still with reduced motion |
| Panel lift | Cut |
| Heading wipe (`h2.wipe`) | Cut |
| Magnetic button | Keep only if it moves an inner element by at most 8 px; otherwise cut |

## 4. Budgets

Each of these is checked by `scripts/check-site.mjs`, except Lighthouse. [`docs/revamp-plan.md`](../../docs/revamp-plan.md) adds further checks.

| Measure | Limit | Today |
|---------|-------|-------|
| First-load JavaScript (Brotli) | 175 KB | 159 KB |
| Network code, loaded later (Brotli) | 15 KB | 2.1 KB |
| Page height at 375 px | 9,250 px, raised on 2026-11-04 for the longer résumé wording | 9,147 px, with unmatched role tags hidden on phones |
| Printed résumé | 3 A4 pages | 3 |
| First phone screen (375×812) | Employer, résumé, and email | Pass |
| Second result at 375 px | Ends by y=960, loosened on 2026-11-04 to keep the longer summary | y=920 |
| Last result at 1440 px | Ends by y=1,320, raised on 2026-11-04 to keep the approved panels and longer summary | y=1,308 |
| Layout shift | 0.1 or less | 0 |
| Lighthouse on mobile | Performance 90+, others 100 | 98/100/100/100, three local runs with Brotli on 2026-11-04 |
| Lighthouse on desktop | Performance 90+, others 100 | 100/100/100/100, three local runs with Brotli on 2026-11-04 |
| Published PDFs | Only `resume.pdf`, at most 3 pages, with no phone number in its text or links, and the roles listed in the script | Pass, 1 page |

## 5. Steps

### Step 0: Approve the prototype

No app code changes in this step.

1. Get Nishant's list of changes.
2. Edit the prototype, publish it to the same artifact, and repeat until approved.
3. Save it to `doc/redesign/control-room-prototype.html`, and update section 3 with any changed values.
4. Recalculate contrast for any changed color.

**Done when:** Nishant has approved it on both a desktop and a phone.

### Step 1: Foundation

```bash
cd ../portfolio-redesign && git switch redesign-control-room && npm ci
```

| File | Change |
|------|--------|
| `app/globals.css` | Replace both token blocks and the print block's values with section 3. Print keeps the light tokens. Add the motion tokens to `:root`. Add the dot grid to `body`. Add `.panel`, ported from the prototype |
| `tailwind.config.ts` | Add the `alert` and `dim` colors. Point `fontFamily.display` at `var(--font-body)`, so existing `font-display` classes keep working |
| `app/layout.tsx` | Import `Geist` and `Geist_Mono`. Change `themeScript` to `try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.remove('dark')}catch(e){}` |
| `app/hooks/useTheme.tsx` | Remove `LIGHT_QUERY` and the `system` listener. `getSnapshot` returns `'light'` only for a saved `'light'`, otherwise `'dark'`. `toggleTheme` takes the click's coordinates and plays the circular wipe from the prototype; keep `theme-switching` and the reduced-motion path |
| `app/components/Header.tsx` | Blurred, translucent background. Pass the toggle's center to `toggleTheme`. Replace the `.nav-link::after` underline with one sliding pill, ported from `movePill`. Add the scroll progress line, inside `@supports (animation-timeline: scroll())` |
| `__tests__/useTheme.test.tsx` | Replace "follows the system on a first visit" with "stays dark on a first visit when the system prefers light". Keep "lets a saved choice win" |
| `public/favicon.svg`, `scripts/make-og.mjs` | New colors. Run `PW_CHANNEL=chrome npm run make:og` |

**Done when:** the check passes, and the whole site has the new colors and fonts in both themes, even though layouts are still old. A private window with the system set to light must show dark with no flash.

```bash
git add app __tests__ public scripts tailwind.config.ts && git commit -m "Add the Control Room colors, fonts, and header"
```

### Step 2: Hero and results

**Data, in `app/types/index.ts` and `app/data/experience.ts`.** Add `before`, `after`, and optional `count`, `wide`, and `single` to `ImpactMetric`, using these values. Bars share one scale within each panel:

| Result | `before` | `after` | `count` | Layout |
|--------|----------|---------|---------|--------|
| Time to detect incidents | 100 | 50 | −50 | `wide` |
| Application memory use | 100 | 35 | −65 | |
| Database CPU use | 100 | 50 | −50 | |
| System downtime | 100 | 40 | −60 | `wide` |
| Legacy script runtime | 100 | 3.3 | None; 20 min of 600 min | |
| Customer satisfaction | 87 | 100 | +15; 100 of 115 | |
| Capacity planning efficiency | 0 | 95 | 95 | `single`, one "Level" bar |

Put the results in this order. The grid has 3 columns on desktop and 2 on phones, where the `wide` and last panels span both.

**New components, in `app/components/`:**

| File | Behavior |
|------|----------|
| `NetworkFallback.tsx` | Server component. Static SVG of about 20 nodes, in `aria-hidden` and `no-print`. Always in the HTML, so the hero is never empty |
| `NetworkCanvas.tsx` | Client component. Port the "Living network" script from the prototype. Give the canvas the id `network-canvas`, so the budget check can find its chunk even after comments are stripped. Stops when off screen or the tab is hidden |
| `HeroNetwork.tsx` | Client wrapper. Loads the canvas through `next/dynamic` with `ssr: false`, inside `requestIdleCallback` (`setTimeout` where unsupported). Renders nothing extra with reduced motion. Holds the legend. No Pause button |
| `CountUp.tsx` | Client component. Renders the final text on the server, and counts up in an effect only when reached and when motion is allowed. Ends on the exact original text |

**Changed files:**

| File | Change |
|------|--------|
| `Hero.tsx` | Add `HeroNetwork`. Wrap `config.headlineFocus` in `#w-problems`, which turns amber for a fault and teal on recovery. Keep `SaveResumeButton` and the email link. Add stagger delays through the existing `.settle` class |
| `ResultsLedger.tsx` | Replace the table with panels inside a `<ul>`, because `check-site` and tests look for `#results li`. Mark the bars `aria-hidden` and `no-print` |
| `Reveal.tsx` | Add a `playOnLoad` prop, which adds `reveal-pending` even when on screen. `.result.reveal-pending` keeps `opacity: 1` and no movement, so only the bars animate and nothing is hidden |
| `globals.css` | Port `.result`, `.meter`, `.fill`, `.legend`, and the `is-alert` and `is-heal` word styles |

**Phone layout.** The summary won't fit on the first phone screen. Render it twice: `hidden md:block` in the hero, and `md:hidden` directly below the results. Print shows only the hero copy. On phones, the legend shows only the current state's label.

**Add to `scripts/check-site.mjs`:**

- Find the chunk in `out/_next/static/chunks/` containing `network-canvas`, and fail if it exceeds 15 KB Brotli. Raise `maxJsBrotliKb` to 175.
- In the reduced-motion context, `canvas` count is 0, and the fallback SVG is present.
- Static `out/index.html` contains every `impact` figure, such as `−60%`.

**Done when:** the check passes, Lighthouse performance is 90 or more on mobile, and the network's problem-found sequence plays in both themes.

```bash
git add app __tests__ scripts && git commit -m "Add the living network and animated results"
```

### Step 3: Experience, projects, and skills

**Data:**

| File | Change |
|------|--------|
| `app/types/index.ts` | Add `id` to `Role`, `skills` to `EarlierRole`, and `flow: string[]` to `Project` |
| `app/data/experience.ts` | Role ids: `lead`, `associate`, `engineer`. Change `Core Python` to `Python` in the skills list, so it links. Earlier skills: `['Android', 'Android SDK']` and `['Android']` |
| `app/data/skills.ts` | Add `Performance Optimization` to Backend and `Railway` to DevOps |
| `app/data/projects.ts` | Add `Caching` and `Query Optimization` to Network Infrastructure Service's `techStack`, and the `flow` values below |

| Project | `flow` |
|---------|--------|
| AI Desk | `React / Next.js` → `Node.js` → `Django + FastAPI` → `OpenAI API` |
| AI network observability | `React` → `Django` → `OpenAI API` |
| Capacity Management Tool | `v1 Core Python` → `v2 React + Django` |
| Network Infrastructure Service | `Django MVC` → `Rolling cache` → `MySQL` |
| Feed K | `Custom keyboard` → `Emoticons` → `APK` |

**Components:**

| File | Change |
|------|--------|
| `Experience.tsx` | Each role is a `Reveal as="li"` panel with `id={role.id}` and `data-skills={role.skills.join('|')}`. Add the career line and dots, ported from the prototype. Browsers without `animation-timeline: view()` show a complete line |
| `RoleDots.tsx` (new) | Client component with one observer that adds `.lit` to each role as it's reached |
| `ProjectDiagram.tsx` (new) | Server component. Renders `flow` as steps and wires, with `role="img"` and an `aria-label` listing the steps. `no-print` |
| `ProjectCard.tsx`, `Projects.tsx` | Panels with `id` and `data-skills`. Add the diagram. First project is wide |
| `PanelGlow.tsx` (new) | Client component with one document listener that sets `--mx` and `--my` on the panel under a fine pointer. Does nothing with reduced motion |
| `SkillExplorer.tsx` (new) | Client component. Chips are buttons with `aria-pressed`. The usage panel has `aria-live="polite"` and links to each role and project. Selecting a skill toggles `.match` on elements whose `data-skills` includes it. Starts on `Django` without marking cards. Skills with no use say so |
| `Skills.tsx` | Renders `SkillExplorer`, then Education, Languages, and Recognition |

Use `data-skills` and DOM classes for the highlight. Sections stay server components and need no shared state.

**Reaching the height budget:**

- On phones, show the metric on the same line as its text.
- On phones, hide project tags unless they match the selected skill, because the diagram already shows the stack.
- Don't remove résumé content. If it still doesn't fit, raise the budget and record why in section 4.

**Print:** `.panel` loses its border, background, and shadow. Hide diagrams, dots, the career line, and the usage panel. Chips print as plain text. Check it stays at 3 pages.

**Add these tests:**

- Selecting a skill marks exactly the roles and projects that list it, and announces them
- `flow` is present on every project
- Every skill in a role, earlier role, or project exists in `skillGroups`
- A skill with no use shows the "no single role or project" message
- `aria-pressed` follows the selected skill

**Done when:** the check passes, including the 9,250 px limit and 3 printed pages.

```bash
git add app __tests__ scripts && git commit -m "Add the career path, project diagrams, and skill explorer"
```

### Step 4: Command palette and small touches

**`CommandPalette.tsx` (new), rendered in `app/layout.tsx` inside `ThemeProvider`:**

- Uses a native `<dialog>` and `showModal()`, so focus trapping and Escape are built in. Focus returns to whatever opened it.
- Opens with ⌘K or Ctrl+K, or a `Search ⌘K` button in the header (`hidden md:flex`).
- One text input, with results filtered by case-insensitive substring. Up and Down move, and Enter runs.

| Result type | Source | Action |
|-------------|--------|--------|
| Sections | `config.navLinks` | Go to the section |
| Roles | `roles` | Go to `#id` |
| Projects | `projects` | Go to `#id` |
| Skills | `skillGroups` | Go to `#skills` and select it, through a `select-skill` custom event |
| Copy email | `config.email` | Copy and confirm |
| Download résumé | `public/resume.pdf` | Close, then download |
| Switch theme | `useTheme` | Toggle |
| LinkedIn, GitHub | `config.social` | Open in a new tab |

Move the copy logic from `CopyEmail.tsx` to `app/hooks/useCopyEmail.ts`, so both use it.

**Small touches, from the prototype:**

- `.btn:active` uses `--spring`.
- The main button pulls slightly toward the pointer, on fine pointers only.
- Panels lift 3 px on hover, on hover devices only.
- Section headings wipe into view.
- `CopyEmail` shows a check and a confirmation message.

Add `.no-print` to the palette and its button.

**Add these tests:** the palette opens from the keyboard, filters, runs an action, closes on Escape, and returns focus. In `check-site`, the theme and menu checks must still pass, and `/résumé/i` must still find exactly the header button.

**Done when:** the whole palette works with the keyboard alone, and the check passes.

```bash
git add app __tests__ scripts && git commit -m "Add the command palette and finishing touches"
```

### Step 5: Polish and docs

1. Run Lighthouse in two terminals, 3 times each for mobile and desktop, and use the middle score:

   ```bash
   npx serve@14 out -l 4180
   ```

   ```bash
   npx lighthouse@12 http://localhost:4180/ --view
   ```

2. Run axe in a browser in both themes, at 1440 and 375 px, and with a skill selected and the palette open.
3. Use Chrome's 4× CPU throttling and confirm scrolling stays smooth with the network running.
4. Take screenshots of each section in both themes at 1440 and 375 px, plus samples partway through each animation.
5. Check the printed résumé in Chrome on A4 and Letter.
6. Update the docs:

| File | Change |
|------|--------|
| `README.md`, `docs/Content-Guide.md` | New features, and the new data fields |
| `docs/Accessibility.md` | New results, the network having no Pause button (WCAG 2.2.2), palette, and explorer |
| `implementation_plan.md` | Motion, Theme, Files, Types, Testing, and Remaining work |
| `doc/step_tracker.md`, `doc/implementation_review.md` | Mark the work done, and record the decision to replace the Annual Report |
| `doc/redesign/spec.md` | Note that this guide replaces its look |
| `CHANGELOG.md` | Add under `[Unreleased]` |

**Done when:** all budgets pass, and no old names remain outside history notes:

```bash
git grep -n -iE 'newsreader|instrument sans|jetbrains|annual report' -- app scripts tailwind.config.ts
```

```bash
git add README.md CHANGELOG.md docs doc implementation_plan.md app __tests__ scripts && git commit -m "Finish the Control Room redesign and update the docs"
```

### Step 6: Release

**Points 1–4 are done.** `iamnishant14.vercel.app` moved to `a01ee38` on 2026-11-04, and the check in point 4 passes. Before that, it stayed on `045ec05` even though newer `main` builds, up to `e810c90`, were marked ready. The cause isn't confirmed, so these steps stay as the record for the next release:

1. In Vercel, open **Settings → Environments → Production**, and confirm that production domains are assigned automatically. A past rollback can also pin the address, so check **Deployments** too.
2. Push the branch when Nishant asks, and open a PR into `main`:

   ```bash
   git push -u origin redesign-control-room
   ```

3. Confirm CI is green on the PR, and review the Vercel preview, signed in, on a real phone.
4. Merge. Then confirm the live address has the new version:

   ```bash
   curl -s "https://iamnishant14.vercel.app/?v=$(date +%s)" | grep -c 'w-problems'
   ```

   **Pass:** it prints 1 or more. If it prints 0, promote the deployment to production in Vercel, and fix the setting from point 1.

5. Test with 3–5 people on a phone, ideally including a recruiter and an engineer. Ask them what level Nishant is, where they work, to get the résumé, and to email them. Also try a screen reader, Safari, and Firefox.

**Pass:** everyone finds the level and employer within five seconds, and finishes both tasks unaided.

## 6. If something goes wrong

| Symptom | Likely cause | Fix |
|---------|--------------|-----|
| Build error on a `canvas` or `window` reference | Canvas code ran on the server | Load it only through `HeroNetwork` with `ssr: false` |
| Hydration warning on a result figure | `CountUp` changed text during render | Change the text only inside its effect |
| First-load JavaScript over budget | Canvas or palette loaded up front | Confirm the canvas uses `next/dynamic`, then load the palette on first open |
| Performance below 90 | Canvas starts too early, or too many nodes | Wait for idle, reduce nodes, and check for layout changes when it appears |
| Page taller than 9,250 px | Tags and metrics on separate phone lines | Apply the Step 3 height rules first |
| Résumé over 3 pages | Panel padding in print | Remove it under `@media print`, and check `.role` keeps `display: block !important` |
| Wrong theme flashes | `themeScript` and `getSnapshot` disagree | Both must treat only a saved `light` as light |
| Skill highlights the wrong card | Names differ between lists | The Step 3 test names the mismatch; use one spelling |
| Vercel shows **Blocked** | Commit email isn't linked | Set `git config user.email nishantnks@hotmail.com`, then add an empty commit |

**To undo after merging:** revert the merge commit with `git revert -m 1 <merge-commit>`, or promote an earlier deployment in Vercel.

## 7. Not verified yet

- **The plan itself:** none of Steps 1–6 has been built, so budgets may need adjusting, especially first-load JavaScript and phone height.
- **The prototype:** it ran in Chrome only, at 1440 and 375 px, and wasn't re-run after its last small changes.
- **Colors:** the darker light-theme `accent`, `rule`, and `alert` are calculated, and haven't been seen in the prototype yet.
- **Vercel:** the cause of the address problem in Step 6 isn't confirmed.
- **The look:** nobody but Nishant and its author has seen it, and Nishant has already asked for changes.
