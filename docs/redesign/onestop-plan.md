# Portfolio Design Plan: One-Stop — Ledger → Proof

Drafted 2026-11-28. Refine or rebuild: **Rebuild**. Concept: **Hybrid D — Ledger → Proof** (pending owner confirm).

This plan follows the [Unified Design Plan](../design-playbook.md). Stages 1–2 approved; Stage 3 hybrid proposed from owner reply “hybrid”.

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

**Status:** Hybrid D proposed 2026-11-28 from owner “hybrid” — confirm or edit before Stage 4.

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

Confirm **Hybrid D — Ledger → Proof** (keep/drop table above), or name edits. Reply **confirm D** or **start Stage 4** when locked. Do not write Stage 4 budgets until then.

---

## Options archive (not selected)

- **A Proof path** — absorbed as case spine + visuals.
- **B Living skill map** — dropped as centrepiece; index links only.
- **C Outcome ledger** — absorbed as post-hero hook.

---

## What carries over

Résumé facts; public résumé PDF and favicon; Vercel URL; privacy and source rules; GSAP-only motion; static export by default; content/privacy tests.

## Concept

**Hybrid D — Ledger → Proof** (pending confirm). Metrics ledger hooks; proof cases carry skills on the fly; no skill map; no 3D.

### Visual direction

Light-first graphite + deep teal; mono metrics; sticky skill rail on cases; no WebGL. Details above.

## Resources

Frozen list in Stage 3.

## Performance and fallbacks

*(Stage 4 — after Hybrid D confirm. Measure empty-app JS first.)*

## Steps (gates)

1. **Constraints** — rebuild. Done.
2. **Product truth** — `PRODUCT.md`. Done.
3. **Concept** — Hybrid D proposed. **← confirm gate.**
4. **Budgets and fallbacks** — numbers written here. Owner accepts.
5. **Direction sign-off** — one-screen mock + `DESIGN.md`. Owner approves mock (every optional extra shown).
6. **Scaffold** — branch, types, lint, CI. Empty app builds.
7. **Content layer** — typed content + privacy/source tests.
8. **Static page** — every section, no motion; finished at 375 / 768 / 1280, both themes.
9. **Motion layer** — one library; reduced motion + no-JS answers.
10. **Heavy visual layer** — skip for Hybrid D unless a later decision reopens it.
11. **Polish and checks** — meta, share image, Lighthouse, budgets; report gaps.
12. **Ship** — preview, PR, merge on approval, live check, docs.

## Decisions

- **2026-11-28** — Stage 1: **Rebuild**.
- **2026-11-28** — Stage 2 approved.
- **2026-11-28** — Owner chose hybrid; proposed **Hybrid D — Ledger → Proof** (C hook + A spine; drop B map and Signal 3D). Awaiting confirm.
- **2026-11-12 (Signal, prior)** — Lessons in `docs/design-playbook.md` still apply.
