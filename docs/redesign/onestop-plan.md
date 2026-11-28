# Portfolio Design Plan: One-Stop (working title)

Drafted 2026-11-28. Refine or rebuild: **Rebuild**.

This plan follows the [Unified Design Plan](../design-playbook.md). Stages 1–2 approved; Stage 3 awaiting concept pick.

## Goal (owner brief)

Overhaul the portfolio so recruiters and hiring managers stay engaged, can see skills in context as they scroll, and treat the site as the primary artifact instead of a PDF résumé share.

---

## Stage 1 — Constraints

**Status:** approved 2026-11-28 — **Rebuild**.

### What carries over (rebuild)

- Résumé facts and a typed content file (retype/extend `content/site.ts` as needed).
- `public/resume.pdf`, favicon, and the live URL / Vercel project.
- Content and privacy rules: résumé-backed claims only; never phone or `NishantResume.pdf`.
- Test approach: content ↔ PDF check + private-data leak scan.
- GSAP as the only DOM animation library; static hosting unless Stage 6 reopens it with a reason.

### What does not carry over

- Signal components, styles, motion setup, and 3D field as product identity.
- Signal’s cyan/violet field look as a brand commitment.
- “Download résumé” as the primary CTA.

---

## Stage 2 — Product truth

**Status:** approved 2026-11-28 (owner: start Stage 3).

See `PRODUCT.md`: one-stop URL; skills on the fly; résumé secondary; Signal look not a brand commitment.

---

## Stage 3 — Concept

**Status:** drafted 2026-11-28 — waiting on owner pick.

Each option is one idea with a job (not decoration). Recommendation below; owner chooses.

### Recommendation

**Proof path** — best fit for phone recruiters, no-JS fallback, and “skills on the fly” without asking visitors to operate a map. Outcome ledger is second if you want metrics-first over story. Living skill map only if interaction is the brand.

---

### Option A — Proof path (recommended)

**Job (two sentences).** The page is a guided path of 3–5 proof cases (problem → build → result) drawn only from the résumé. As each case scrolls into view, its stack and related skills stay pinned in view so a recruiter sees tools and outcomes together without jumping to a skills dump.

**Page spine**

1. **Hero** — Name as brand signal; role + employer; one lede; primary CTA “See the work” (jump to cases); secondary email; résumé as a quiet text link. One proof line from the résumé (e.g. MTTD −50% / downtime −60%) allowed only if it does not become a hero metrics strip of many numbers.
2. **Proof cases** — Blast Radius, Capacity Management, Network Infrastructure Service, AI Desk (and optionally Feed K). Each case: context → what was built → résumé metric → stack. Desktop: title + skill rail sticky while the body scrolls. Phone: skill chips sit under the title before the body.
3. **Path** — Short role timeline (JPMC Lead → Associate → Engineer → earlier) with skills per role, not a wall of bullets.
4. **Skills index** — Compact index that links back into cases (proof first; list last).
5. **Contact** — Email primary; résumé download secondary; social links.

**Visual direction**

- Light-first graphite ground (`#E8EAEE`–`#F2F3F5` range) with near-black ink and **one** sharp accent: deep teal (`#0B6E6A` class), not cyan-violet and not purple. Dark theme second for night readers.
- Display: expressive wide grotesk with a free licence (e.g. Anybody kept, or Syne / Unbounded — pick in Stage 5 mock). Body: a humanist grotesk (e.g. Hanken Grotesk or Manrope). Mono only for metrics and dates.
- Layout: one composition in the first viewport — brand name dominant, one headline-scale role line, one lede, one CTA group. No cards in the hero. Cases are full-bleed rules and type, not a card grid.
- Atmosphere: full-bleed hero plane from a subtle infra/network texture or soft gradient mesh (no glow bloom, no glass). Real project screenshots replace texture when they exist; until then, no fake UI mockups.
- Motion (GSAP only): load settle on the name; scroll-linked sticky case + skill rail highlight; section title mask reveals. No custom cursor. Magnetic buttons optional — show in Stage 5 mock so they can be refused.
- Heavy visual: **none by default.** No R3F field unless Stage 5 explicitly reintroduces a light SVG/CSS layer with a job.

**Why this wins for One-Stop**

- Matches recruiter skim on a phone.
- Skills appear during the story (on the fly).
- Static HTML is the full experience; motion only sharpens it.

---

### Option B — Living skill map

**Job (two sentences).** The centrepiece is an interactive map of skills linked to projects and résumé metrics. Choosing a skill filters or highlights the proof that uses it, so the site feels like a queryable system instead of a linear brochure.

**Page spine**

1. Hero with who/where/what and CTA “Explore by skill”.
2. Full-viewport skill map (HTML/SVG graph; not WebGL unless budgets allow).
3. Filtered case list under the map.
4. Experience + contact.

**Visual direction**

- Cool slate canvas, ink, single amber or teal accent for the active skill node. Avoid purple webs and glow.
- Type: condensed display for node labels; body grotesk for case copy.
- Layout: map is the first-viewport visual anchor after the name block; list below must stand alone with JS off (every skill and case listed).
- Motion: GSAP for focus transitions and list filtering; reduced motion = instant filter, no node animation.
- Heavy visual: SVG/canvas graph in its own chunk; “off” tier shows the static index only.

**Risk**

- Phone and no-JS paths need a complete duplicate IA. Higher Stage 4/10 cost.

---

### Option C — Outcome ledger

**Job (two sentences).** The first scroll after the hero is a living scorecard of résumé metrics (MTTD −50%, downtime −60%, $500K, memory −65%, …). Each line opens into the project or role that produced it, with skills attached to that line — proof first, narrative second.

**Page spine**

1. Hero — who/where/what; CTA “See outcomes”.
2. Ledger — one metric per row; expand or scroll-detail into case copy + stack.
3. Condensed path + skills index + contact.

**Visual direction**

- Light paper-adjacent but **not** broadsheet: soft warm-gray ground avoided if it reads cream; prefer cool off-white. Large mono metrics, display titles, restrained rules. One accent for the active row.
- Layout: ledger is the hook; no hero metric strip of many numbers — those live in the ledger section.
- Motion: GSAP row emphasis on scroll; optional pin for the active metric. No 3D.
- Heavy visual: none.

**Why choose this over Proof path**

- Fastest “show me the numbers” scan for hiring managers who already know the role title.

---

### Shared stack (all options)

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js App Router, static export | Keeps Vercel; read `node_modules/next/dist/docs/` before coding |
| Styling | Tailwind 4 + CSS variables | Tokens written in Stage 5 `DESIGN.md` |
| DOM motion | GSAP + ScrollTrigger (+ Lenis only if pinning needs it) | One library; already known on this repo |
| Heavy visual | None (A/C) or SVG map chunk (B) | Rebuild leaves Signal’s R3F field unless a later gate reopens it |
| Icons | Inline SVG (stroke) | No emoji icons; tree-shaken |

### Resources (`choosing-ui-resources` patterns; no sign-in / no paid)

- **Picked (for Stage 5 mock and build):**
  - GSAP + ScrollTrigger (+ SplitText if the mock keeps a letter intro).
  - Fontshare / Google Fonts OFL faces for display + body (self-host via `next/font`).
  - Realtime Colors or a manual token sheet for contrast-checked pairs → CSS variables.
  - Httpster, Land-book, Minimal Gallery, Stack Sorted — portfolio references for structure, not copy-paste UI.
  - Component Gallery — accessible patterns for nav, buttons, focus.
  - Uiverse — button/toggle ideas rewritten in Tailwind (no dependency).
- **Read for ideas only:**
  - Codrops / GSAP Vault free effects — scroll and text patterns to reinterpret in GSAP.
  - Aceternity / Magic UI / React Bits — layout ideas only; many pull in Motion (forbidden as a second library).
- **Skipped:**
  - Motion / Framer Motion / Motion Primitives — second animation library.
  - Spline / R3F reuse of Signal field — no job until a concept demands 3D.
  - Mobbin, Refero — sign-in.
  - shadcn as a design system import — wrong weight for a one-page portfolio; primitives only if needed later.
  - Lottie as hero decoration — risks jobless motion.
  - Custom cursor / sound — only if shown in Stage 5 mock and approved (default off; Signal already rejected the cursor).

### Stage 3 gate

Reply with **A**, **B**, or **C** (or a named hybrid with what to keep/drop). Do not start Stage 4 until then.

After the pick, the plan’s Concept / Visual direction / Resources sections freeze to that option; Stage 4 writes budgets.

---

## What carries over

Résumé facts; public résumé PDF and favicon; Vercel URL; privacy and source rules; GSAP-only motion; static export by default; content/privacy tests.

## Concept

*(Pending Stage 3 gate — A / B / C.)*

### Visual direction

*(Pending Stage 3 gate.)*

## Stack

See Shared stack above; heavy visual depends on the pick.

## Resources

See Stage 3 Resources above; freeze to the chosen option after the gate.

## Performance and fallbacks

*(Stage 4 — after concept pick. Measure empty-app JS first.)*

## Steps (gates)

1. **Constraints** — rebuild. Done.
2. **Product truth** — `PRODUCT.md`. Done.
3. **Concept** — options A/B/C drafted. **← gate open.** Owner picks.
4. **Budgets and fallbacks** — numbers written here. Owner accepts.
5. **Direction sign-off** — one-screen mock + `DESIGN.md`. Owner approves mock (every optional extra shown).
6. **Scaffold** — branch, types, lint, CI. Empty app builds.
7. **Content layer** — typed content + privacy/source tests.
8. **Static page** — every section, no motion; finished at 375 / 768 / 1280, both themes.
9. **Motion layer** — one library; reduced motion + no-JS answers.
10. **Heavy visual layer** — only if the concept needs it; tiers and budget.
11. **Polish and checks** — meta, share image, Lighthouse, budgets; report gaps.
12. **Ship** — preview, PR, merge on approval, live check, docs.

## Decisions

- **2026-11-28** — Stage 1: **Rebuild**.
- **2026-11-28** — Stage 2 approved; owner started Stage 3.
- **2026-11-28** — Stage 3 drafted: Proof path (A), Living skill map (B), Outcome ledger (C). Recommendation: **A**. Awaiting pick.
- **2026-11-12 (Signal, prior)** — Lessons in `docs/design-playbook.md` still apply.
