# Portfolio Design Plan: One-Stop — Ledger → Proof

Drafted 2026-11-28. Refine or rebuild: **Rebuild**. Concept: **Hybrid D — Ledger → Proof**.

This plan follows the [Unified Design Plan](../design-playbook.md). Stages 1–4 approved. Stage 5: **Mix M** look proposed (owner: mix) — revised mock awaiting approve.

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

Empty-scaffold JS will be re-measured in Stage 6 after Signal code is removed. Do not set any page-JS budget below the measured framework floor.

### Budgets (Hybrid D)

| Budget | Target | Rationale |
|---|---|---|
| Page JS (all transferable JS; no separate heavy chunk) | **≤ 240 KB gzip** | Framework floor ~171 KB + GSAP ~55 KB + app headroom. No R3F. |
| Heavy visual / WebGL chunk | **0 KB** (not shipped) | Concept has no 3D/map. If Stage 5 adds a still SVG/CSS atmosphere asset, keep that asset **≤ 80 KB** compressed (image/SVG), not JS. |
| LCP (mobile, mid-tier 4G) | **≤ 2.5 s** | Hero name/role text must not wait on motion or fonts beyond `display: swap`. |
| Frame rate | **60 fps desktop / ≥ 30 fps phone** during scroll and hovers | No continuous WebGL loop; scroll work stays on GSAP ticker only when motion is on. |
| Fonts | Self-hosted `next/font`; subset where practical | Display + body + mono only. |

### Motion / device tiers

Hybrid D has no WebGL tiers. Motion tiers:

| Tier | When | What the visitor gets |
|---|---|---|
| **full** | Fine pointer, width ≥ 900px, no `prefers-reduced-motion`, no Save-Data | Lenis (if used) + full GSAP: name settle, ledger row emphasis, sticky case skill highlight, title masks |
| **light** | Coarse pointer or width < 900px, motion allowed | GSAP without Lenis (or Lenis off); CSS `position: sticky` for case title/skills; lighter or no letter-split |
| **off** | `prefers-reduced-motion: reduce` **or** Save-Data | No Lenis, no letter-split, no scroll-linked emphasis. Content visible immediately. CSS sticky may remain (it is not animation) |

### Fallbacks

| Condition | Behaviour |
|---|---|
| Reduced motion | Tier **off**. Ledger and cases still fully readable. |
| No JavaScript | Full HTML: hero, ledger rows as links/anchors, cases, path, skills index, contact. Sticky may degrade to static; that is fine. |
| Save-Data | Tier **off**. No optional atmosphere image if it is large. |
| No WebGL / no graphics API | N/A — nothing requires WebGL. |
| Motion script fails to load | Inline failsafe: never hide content in CSS for intro; if a script hides intro lines, a 2.5s timer restores them (Signal lesson). |

### Accessibility

WCAG 2.2 AA. Visible focus rings. Ledger rows and case links keyboard-reachable. Skills index uses real in-page links. No decorative canvas.

### Stage 4 gate

**Closed.** Owner continued into Stage 5.

---

## Stage 5 — Direction sign-off

**Status:** Mix M mock revised — awaiting approve. Stage 6 blocked.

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

[`onestop/hero-mock.html`](onestop/hero-mock.html) — Mix M. Draft `DESIGN.md` matches.

### 3D aspirations (owner ask, 2026-11-28)

Mix M kept as the HTML desk baseline; owner wants more modern / 3D-looking direction. New candidates (IA unchanged; WebGL budget may reopen):

| ID | World | 3D job |
|---|---|---|
| **A** | Radius Field | Blast-radius volume keyed to severity metrics |
| **B** | Capacity Terrain | Heightfield that eases with résumé before→after |
| **C** | Glass Rack | Shallow infra diorama + status LEDs |
| **D** | Orbital Desk | Mix M desk over a clipped orbital field (UI over 3D) |
| **E** | Case Stage | Per-system morph stages (Signal craft, matte materials) |

Recommended bridges: **D+A** (desk + radius field) or **E+ledger** (Signal morph + Hybrid D queue).

Choosing any 3D option reopens Stage 4: heavy chunk ≤ ~260 KB gzip, tiers high/low/off, still fallback, field must not overlap type.

### Stage 5 gate (revised)

Pick a 3D aspiration (**A–E** or a mix like **D+A**). Then revise Stage 4 if needed and ship a new hero mock. Do not scaffold Stage 6 until that mock is approved.

---

## Options archive (not selected)

- **A Proof path** — absorbed as case spine + visuals.
- **B Living skill map** — dropped as centrepiece; index links only.
- **C Outcome ledger** — absorbed as post-hero hook.

---

## What carries over

Résumé facts; public résumé PDF and favicon; Vercel URL; privacy and source rules; GSAP-only motion; static export by default; content/privacy tests.

## Concept

**Hybrid D — Ledger → Proof.** Metrics ledger hooks; proof cases carry skills on the fly; no skill map; no 3D.

### Visual direction

Light-first graphite + deep teal; mono metrics; sticky skill rail on cases; no WebGL. Details in Stage 3.

## Resources

Frozen list in Stage 3.

## Performance and fallbacks

See Stage 4. Page JS ≤ 240 KB gzip; no WebGL chunk; LCP ≤ 2.5 s; motion tiers full / light / off; WCAG 2.2 AA.

## Steps (gates)

1. **Constraints** — rebuild. Done.
2. **Product truth** — `PRODUCT.md`. Done.
3. **Concept** — Hybrid D. Done.
4. **Budgets and fallbacks** — accepted. Done.
5. **Direction sign-off** — Mix M mock ready. **← gate open.** Owner approves → lock `DESIGN.md`.
6. **Scaffold** — branch, types, lint, CI. Empty app builds; re-measure empty JS.
7. **Content layer** — typed content + privacy/source tests.
8. **Static page** — every section, no motion; finished at 375 / 768 / 1280, both themes.
9. **Motion layer** — one library; reduced motion + no-JS answers.
10. **Heavy visual layer** — skip for Hybrid D unless a later decision reopens it.
11. **Polish and checks** — meta, share image, Lighthouse, budgets; report gaps.
12. **Ship** — preview, PR, merge on approval, live check, docs.

## Decisions

- **2026-11-28** — Stage 1: **Rebuild**.
- **2026-11-28** — Stage 2 approved.
- **2026-11-28** — Stage 3: **Hybrid D — Ledger → Proof** locked (owner started Stage 4).
- **2026-11-28** — Stage 4 accepted: ≤ 240 KB gzip page JS, no WebGL chunk, LCP ≤ 2.5 s, motion tiers full/light/off.
- **2026-11-28** — Stage 5: Mix M proposed; owner then asked for more modern / 3D aspirations. Options A–E added; Stage 4 WebGL=0 may reopen.
- **2026-11-12 (Signal, prior)** — Lessons in `docs/design-playbook.md` still apply.
