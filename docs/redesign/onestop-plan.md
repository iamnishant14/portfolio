# Portfolio Design Plan: One-Stop — Ledger → Proof

Drafted 2026-11-28. Refine or rebuild: **Rebuild**. Concept: **Hybrid D — Ledger → Proof**. Look: **Mix N**.

This plan follows the [Unified Design Plan](../design-playbook.md). Stages 1–6 done. Stage 7 content layer ready for gate.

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

**Status:** approved 2026-11-28.

See `PRODUCT.md`: one-stop URL; skills on the fly; résumé secondary; Signal look not a brand commitment.

---

## Stage 3 — Concept

**Status:** approved 2026-11-28 — **Hybrid D — Ledger → Proof** (owner: “start”).

### Hybrid D — Ledger → Proof

**Job (two sentences).** After the hero, a résumé-only outcome ledger hooks the hiring manager with scannable metrics; each row leads into a proof case (problem → build → result) where stack and skills stay visible on the fly. The site replaces a PDF share for first-pass screening without asking anyone to operate a skill map.

**Keep (from A + C)**

| From | Keep |
|---|---|
| **C Outcome ledger** | Metrics-first section immediately after the hero; large mono figures; each row anchors a real résumé claim and links/scrolls to its case |
| **A Proof path** | Case spine (context → build → result); sticky skill/stack rail on desktop; skills under title on phone; role path; skills index last; email primary / résumé secondary |
| **A Visual** | Light-first graphite + deep teal accent; expressive display + humanist body; mono for metrics/dates; no cards in hero; no R3F / no glow |
| **A/C Motion** | GSAP only: name settle, ledger row emphasis, sticky case + skill highlight |
| **B (light only)** | Skills index links back to cases (queryable *index*, not a living map) |

**Drop**

| Drop | Why |
|---|---|
| **B Living skill map** as centrepiece | Too heavy for phone/no-JS; duplicates IA |
| Interactive skill graph / filter UI | Same; index links are enough |
| Signal R3F field / bloom / cyan–violet world | Rebuild; no job in this concept |
| Hero metrics strip of many numbers | Ledger owns the numbers; hero stays one composition |
| Custom cursor / sound | Default off; only if Stage 5 mock shows and owner approves |
| Second animation library (Motion, etc.) | Forbidden |

**Page spine**

1. **Hero** — Name dominant; role + employer; one lede; primary CTA “See outcomes” → `#outcomes`; secondary email; résumé as quiet text link. No multi-metric strip.
2. **Outcomes (ledger)** — One row per résumé-backed headline result (e.g. MTTD −50%, downtime −60%, $500K, memory −65%, script 10 h → 20 min, …). Each row names the related project/role and jumps to that case. Skills are not the focus here — metrics are.
3. **Proof cases** — Same cases as content allows (Blast Radius, Capacity Management, Network Infrastructure Service, AI Desk, optionally Feed K). Each: context → build → result → stack. Desktop sticky title + skill rail; phone chips under title.
4. **Path** — Short role timeline with skills per role.
5. **Skills index** — Compact groups with in-page links to cases that use them (B’s idea without the map).
6. **Contact** — Email primary; résumé download secondary; social.

### Visual direction (frozen for Hybrid D)

- Light-first cool graphite ground (`#E8EAEE`–`#F2F3F5`); near-black ink; **one** accent: deep teal (`#0B6E6A` class). Dark theme second. Not cyan–violet, not purple, not cream/terracotta, not broadsheet.
- Display: expressive wide grotesk (Anybody / Syne / Unbounded — final pick in Stage 5 mock). Body: humanist grotesk (Hanken Grotesk or Manrope). Mono for ledger metrics and dates only.
- First viewport: one composition — brand name, role line, lede, CTA group, full-bleed atmosphere (subtle infra/network texture or soft mesh; no glow, no glass, no cards).
- Ledger: large mono metrics, restrained rules, active-row accent. Cases: full-width type and rules, not a card grid.
- Heavy visual: **none**. No WebGL chunk.

### Resources (frozen)

- **Picked:** GSAP + ScrollTrigger (+ SplitText only if mock keeps letter intro); Fontshare / Google Fonts OFL via `next/font`; Realtime Colors or manual contrast tokens; Httpster / Land-book / Minimal Gallery / Stack Sorted for structure refs; Component Gallery for a11y patterns; Uiverse ideas rewritten in Tailwind.
- **Read for ideas only:** Codrops / GSAP Vault free scroll patterns; Aceternity / Magic UI / React Bits layout ideas (no Motion dependency).
- **Skipped:** Motion/Framer; Spline/R3F Signal field; Mobbin/Refero (sign-in); shadcn as full system; Lottie hero decoration; custom cursor/sound unless Stage 5 mock includes and owner approves.

### Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js App Router, static export | Vercel; read installed Next docs first |
| Styling | Tailwind 4 + CSS variables | Tokens in Stage 5 `DESIGN.md` |
| DOM motion | GSAP + ScrollTrigger (+ Lenis only if pinning needs it) | One library |
| Heavy visual | None | Hybrid D has no 3D/map chunk |
| Icons | Inline stroke SVG | No emoji icons |

### Stage 3 gate

**Closed.** Owner confirmed Hybrid D by starting Stage 4.

---

## Stage 4 — Budgets and fallbacks

**Status:** approved 2026-11-28 (owner: continue → Stage 5).

### Measurement first (Signal build on this branch, 2026-11-28)

Static export `out/` JS (gzip):

| Bucket | Approx gzip | Notes |
|---|---|---|
| Framework / React / Next chunks | ~171–183 KB | Matches Signal lesson: Next+React alone ~171 KB |
| Motion (GSAP / ScrollTrigger / Lenis) | ~53 KB | One chunk tagged MOTION |
| App / content | ~3–40 KB split across small chunks | |
| 3D (R3F / three / postprocessing) | ~273 KB across 3 chunks | **Dropped in Hybrid D** |
| Page JS before 3D (Signal today) | ~236 KB | Higher than the old 174 KB note; Turbopack chunking |

Stage 6 empty Mix N scaffold measured **~176 KB gzip** total page JS (framework floor; Signal 3D/motion removed). Do not set any page-JS budget below this floor.

### Budgets (reopened for Mix N — 3D)

| Budget | Target | Rationale |
|---|---|---|
| Page JS before 3D | **≤ 240 KB gzip** | Framework ~171 KB + GSAP + desk UI |
| Heavy visual / WebGL chunk | **≤ 260 KB gzip** | R3F radius field; load after interactive, own chunk |
| LCP (mobile, mid-tier 4G) | **≤ 2.5 s** | Hero type must not wait on WebGL |
| Frame rate | **60 fps desktop / ≥ 30 fps phone** | Cap DPR 1.5; pause when tab hidden |
| Fonts | Self-hosted `next/font` | Display + body + mono |

### Motion / device tiers (Mix N)

| Tier | When | What the visitor gets |
|---|---|---|
| **full** | Fine pointer, width ≥ 900px, WebGL2, no reduced motion, no Save-Data | Full radius field + morphs; GSAP desk motion; Lenis optional |
| **light** | Phone / coarse pointer with WebGL2 and motion allowed | Fewer points, no bloom, field clipped; GSAP without Lenis |
| **off** | No WebGL2, Save-Data, ≤2 GB device memory (hidden memory → light), or reduced motion | Still amber wash / SVG rings; no WebGL download. Desk fully readable |

### Fallbacks

| Condition | Behaviour |
|---|---|
| Reduced motion | Hold field still (or off); no letter settle; ledger readable |
| No JavaScript | Full HTML desk + ledger + skills; still CSS wash behind |
| Save-Data / no WebGL | Tier **off** still fallback; never block content |
| Field fails to load | Still wash remains; 2.5s motion-flag failsafe for intro hide |

### Accessibility

WCAG 2.2 AA. Canvas `aria-hidden`, no pointer events on field. All content in HTML above. Focus rings on every control.

### Stage 4 gate

**Closed.** Owner continued into Stage 5.

---

## Stage 5 — Direction sign-off

**Status:** **Mix N** (Orbital Radius Desk) approved 2026-11-28. `DESIGN.md` locked.

### Mix N (owner: “mix” on 3D aspirations)

| Keep | From |
|---|---|
| HTML ops desk, amber, systems, skill lens, capacity deltas | Mix M / D Orbital Desk |
| Clipped blast-radius point field (amber/copper) | A Radius Field |
| Hover/scroll morph rings → bars → rack | E Case Stage (lite) |

| Drop | Why |
|---|---|
| Flat-only Mix M | Owner asked for modern 3D |
| Full-bleed Signal cyan–violet sphere under type | Legibility; wrong metaphor |
| B Capacity Terrain / C Glass Rack as primary | Can revisit later |

### What was approved (IA)

- Hybrid D structure: hero → outcomes ledger → proof cases → path → skills index → contact
- Primary CTA **See outcomes**; email secondary; résumé quiet
- Extras: letter settle **on**; magnetic buttons, custom cursor, sound **off**
- No WebGL

### Mix M (owner: “mix”)

| Keep | From |
|---|---|
| Dark ops desk, amber severity, 2D blast rings, mono ledger | 1 Blast Desk |
| Before→after rows (e.g. 10h→20m) in the ledger | 2 Capacity Paper (deltas only) |
| System codes on every row (Blast Radius, CMT, NIS) | 3 Named Systems |
| Skill lens that lights with the active case | 4 Skill Transmission |

| Drop | Why |
|---|---|
| Light teal SaaS + Syne mock | Flagged generic |
| Full Capacity Paper light world | Conflicts with Blast Desk |
| Signal WebGL sphere / cyan↔violet | SVG rings instead |

### Live Signal review (2026-11-28)

Reviewed `https://iamnishant14.vercel.app/` (light + dark + mobile; screenshots in agent artifacts `live/`).

- **Keep learning from:** brand-scale name; sticky work columns; one-line outcomes with hairline rule; metric-first experience bullets; scroll-driven field that *morphs by section* (blob → ring/grid → streak → contact halo) — the narrative job, not decoration; dark theme mood.
- **Leave / fix in rebuild:** résumé as primary CTA; late skill bento with weak keywords; WebGL load + mobile soft-blob fallback; light-theme field too faint; field shapes overlapping work copy (legibility); experience length that repeats work metrics; no project links/screenshots yet (do not invent).

### Custom design options (same Hybrid D IA)

1. **Blast Desk** (recommended) — dark ops desk, amber severity, 2D blast rings, mono ledger  
2. **Capacity Paper** — cool paper, ink-blue accent, before→after strip from résumé numbers  
3. **Named Systems** — Blast Radius / CMT / NIS wordmarks as brand; type-led  
4. **Skill Transmission** — sticky skill lens lights with each case; 2D link pulse only  

### Revised mock

[`onestop/hero-mock.html`](onestop/hero-mock.html) — **Mix N**. `DESIGN.md` matches. Stage 4 WebGL budgets reopened above.

### Stage 5 gate

**Passed** — owner: go ahead → Stage 6 (2026-11-28).

---

## Stage 6 — Scaffold

**Status:** **passed** 2026-11-28 (owner: continue → Stage 7).

### Done in this stage

- Strip Signal `app/components`, `app/field`, `app/motion`, `__tests__/field.test.ts`
- Mix N `fonts.ts` / `globals.css` / `layout.tsx` / scaffold `page.tsx`
- Theme toggle + skip link; e2e smoke adapted to `#top` / `#outcomes`
- Drop unused 3D/motion packages until later stages
- Empty JS re-measured: **~176 KB gzip**

### Stage 6 gate

**Passed.**

---

## Stage 7 — Content layer

**Status:** **passed** 2026-11-28 (owner: yes → Stage 8).

### Done in this stage

- `pathLine`, `sections`, `outcomes` ledger, `skillLens`, `systemCode` on projects
- Nav: Outcomes → Systems → Path → Skills → Contact
- Content tests cover outcome → project links and figures
- Scaffold page reads `person` / `nav` / `sections` from content

### Stage 7 gate

**Passed.**

---

## Stage 8 — Static page

**Status:** **passed** 2026-11-28 (owner: continue → Stage 9). CI green.

### Done in this stage

- Sections: hero, outcomes ledger + skill lens, proof cases, path, skills index, contact
- Sticky stack rails on cases (desktop); chips on phone
- Field still-wash slot (clipped); e2e covers full section list

### Stage 8 gate

**Passed.**

---

## Stage 9 — Motion layer

**Status:** **passed** 2026-11-28 (owner: continue → Stage 10). CI green.

### Done in this stage

- `gsap` + ScrollTrigger in a dynamic chunk via `Motion`
- Letter settle on `#hero-name` (skipped when `prefers-reduced-motion`)
- Ledger `data-skills` lights `#skill-lens`; `mixn:outcome` event for Stage 10 field
- Soft section reveals with 2.5s failsafe; content visible without JS
- Page JS after Stage 9: **~221 KB gzip** (under ≤240 KB before field)

### Stage 9 gate

**Passed.**

---

## Stage 10 — Heavy visual (Mix N field)

**Status:** **passed** 2026-11-28 (owner: next → Stage 11).

### Done in this stage

- `three` + `@react-three/fiber` (no postprocessing bloom)
- `fieldTier` / `pointCount` unit-tested; off never downloads the canvas chunk
- Amber/copper points + wire shell; radius/shape from `mixn:outcome`
- Still wash under canvas; `aria-hidden`; pause when tab hidden
- Field chunk **~242 KB gzip** (≤260 KB budget)

### Stage 10 gate

**Passed.**

---

## Stage 11 — Polish and checks

**Status:** **passed** 2026-11-29 (owner: continue → Stage 12). CI green.

### Polish done

- Prettier clean; Mix N favicon; Mix N `og.png` (amber wash on dark ground)
- README + CHANGELOG updated for Mix N (Signal history retained)

### Checks

| Check | Result |
|---|---|
| lint / typecheck / format / build | Pass |
| Jest (content, privacy, field tiers) | 16 pass |
| Playwright smoke | Present (390/768/1280 in config); not wired into CI |
| Bundle — page JS before field | **~223 KB gzip** (≤240 ✓) |
| Bundle — field chunk | **~237 KB gzip** (≤260 ✓) |
| Lighthouse mobile (dark) | Perf 96 · **A11y 100** · LCP 0.8 s |
| Lighthouse desktop | Perf 100 · A11y 96→tokens fixed · BP 100 · SEO 100 · LCP 0.2 s |
| Frame-rate spot check | Not instrumented in CI; field pauses when tab hidden |

### Known gaps

1. **e2e not in CI** — still manual `npm run e2e` after build (same as Signal backlog).
2. **og.png** — Mix N atmosphere only (no wordmark text); fine for share colour, not a full type lockup.
3. **No automated FPS** — rely on DPR cap 1.5 + visibility pause.
4. **Live URL still Signal** until Stage 12 merge.

### Stage 11 gate

**Passed.**

---

## Stage 12 — Ship

**Status:** ready to merge — CI green; owner approved continue → ship.

### Ship checklist

1. [x] Branch pushed; PR [#22](https://github.com/iamnishant14/portfolio/pull/22) open into `main`
2. [x] CI + Vercel preview green
3. [x] Checks and gaps reported (Stage 11)
4. [ ] **Owner merges** PR #22 on GitHub (agent cannot merge)
5. [ ] Confirm live `https://iamnishant14.vercel.app` serves Mix N (ledger + clipped field, not Signal sphere)
6. [ ] After live: tag Signal-era commit if desired; move CHANGELOG Unreleased into a release note

### After-merge steps

- Phone check: field, scroll, theme, email, résumé
- Optional: add `npm run e2e` to CI; og wordmark; axe

### Stage 12 gate

Merge + live confirm. Reply when merged if you want a live check.

---

## Options archive (not selected)

- **A Proof path** — absorbed as case spine + visuals.
- **B Living skill map** — dropped as centrepiece; index links only.
- **C Outcome ledger** — absorbed as post-hero hook.

---

## What carries over

Résumé facts; public résumé PDF and favicon; Vercel URL; privacy and source rules; GSAP-only motion; static export by default; content/privacy tests.

## Concept

**Hybrid D — Ledger → Proof** IA + **Mix N** look. Metrics ledger hooks; proof cases carry skills on the fly; clipped Mix N field (not Signal sphere).

### Visual direction

Dark ops desk, amber, IBM Plex; field slot right / top. See `DESIGN.md`.

## Resources

GSAP (Stage 9); R3F/three (Stage 10). Frozen list otherwise in Stage 3.

## Performance and fallbacks

See Stage 4 (reopened for Mix N). Page JS ≤ 240 KB gzip excluding field; field ≤ 260 KB gzip; LCP ≤ 2.5 s; motion + field tiers; WCAG 2.2 AA.

## Steps (gates)

1. **Constraints** — rebuild. Done.
2. **Product truth** — `PRODUCT.md`. Done.
3. **Concept** — Hybrid D. Done.
4. **Budgets and fallbacks** — accepted. Done.
5. **Direction sign-off** — Mix N approved. Done.
6. **Scaffold** — Mix N shell. Done.
7. **Content layer** — ledger + systems content. Done.
8. **Static page** — full desk. Done.
9. **Motion layer** — GSAP desk motion. Done.
10. **Heavy visual layer** — Mix N field. Done.
11. **Polish and checks** — budgets + Lighthouse. Done.
12. **Ship** — **← awaiting owner merge** of PR #22.

## Decisions

- **2026-11-28** — Stage 1: **Rebuild**.
- **2026-11-28** — Stage 2 approved.
- **2026-11-28** — Stage 3: **Hybrid D — Ledger → Proof** locked (owner started Stage 4).
- **2026-11-28** — Stage 4 accepted: ≤ 240 KB gzip page JS, no WebGL chunk, LCP ≤ 2.5 s, motion tiers full/light/off.
- **2026-11-28** — Stage 5: Mix M → 3D aspirations → owner **mix** → **Mix N** (D+A+E-lite). Stage 4 WebGL ≤260 KB reopened. Approved → Stage 6.
- **2026-11-28** — Stage 6: Signal stripped; Mix N scaffold (no GSAP/R3F until 9–10). Passed → Stage 7.
- **2026-11-28** — Stage 7: outcomes ledger, system codes, skill lens, Hybrid D nav in `content/site.ts`. Passed → Stage 8.
- **2026-11-28** — Stage 8: static Mix N page (ledger, cases, path, skills, contact). Passed → Stage 9.
- **2026-11-28** — Stage 9: GSAP letter settle, skill lens, section reveals. Passed → Stage 10.
- **2026-11-28** — Stage 10: clipped Mix N R3F field (~237 KB gzip); tiers + ledger morphs. Passed → Stage 11.
- **2026-11-28** — Stage 11: polish (favicon/og/README); Lighthouse mobile Perf 96 / A11y 100; budgets pass; gaps listed. Passed → Stage 12.
- **2026-11-29** — Stage 12: ship prep; CI green; awaiting owner merge of PR #22.
- **2026-11-12 (Signal, prior)** — Lessons in `docs/design-playbook.md` still apply.
