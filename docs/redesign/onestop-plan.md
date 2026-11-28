# Portfolio Design Plan: One-Stop (working title)

Drafted 2026-11-28. Refine or rebuild: **Rebuild**.

This plan follows the [Unified Design Plan](../design-playbook.md). Stages 1–2 are in review; later stages stay draft until each gate is approved.

## Goal (owner brief)

Overhaul the portfolio so recruiters and hiring managers stay engaged, can see skills in context as they scroll, and treat the site as the primary artifact instead of a PDF résumé share.

---

## Stage 1 — Constraints

**Status:** approved 2026-11-28 — **Rebuild**.

### What exists today

| Layer | Current state |
|---|---|
| Product | Single-page portfolio **Signal** at `iamnishant14.vercel.app`. |
| Look | Dark network-node field (cyan ↔ violet). Documented in `DESIGN.md` (Signal). |
| Sections | Hero → Selected work → Experience → Skills (bento) → Contact → Footer |
| Content | All facts in `content/site.ts`, traced to `public/resume.pdf`. |
| Stack | Next.js 16 static export on Vercel; Tailwind 4; GSAP + ScrollTrigger + Lenis; React Three Fiber. No second animation library. |
| Evidence gaps | No project links or screenshots. No portrait, testimonials, talks, or awards beyond “97th percentile in Algorithms”. |

### What carries over (rebuild)

- Résumé facts and a typed content file (retype/extend `content/site.ts` as needed).
- `public/resume.pdf`, favicon, and the live URL / Vercel project.
- Content and privacy rules: résumé-backed claims only; never phone or `NishantResume.pdf`.
- Test approach: content ↔ PDF check + private-data leak scan.
- GSAP as the only DOM animation library; static hosting unless Stage 6 reopens it with a reason.

### What does not carry over

- Signal components, styles, motion setup, and 3D field code as the product identity.
- Signal’s look as a brand commitment (cyan/violet field, Anybody hero world). Usable as reference only.
- “Download résumé” as the primary CTA.

### Stage 1 gate

**Closed.** Owner chose **2 — Rebuild**.

---

## Stage 2 — Product truth

**Status:** drafted 2026-11-28 — waiting on owner confirm.

`PRODUCT.md` now states:

| Topic | Truth |
|---|---|
| Purpose | One shareable URL for first-pass screening; résumé PDF secondary |
| First screen | Who / where / what; then a clear path into proof and work |
| Skills on the fly | Skills appear in the flow of work and experience, not only a late list |
| Hook | Progressive proof (metrics, stack, role path) — not decoration |
| Rebuild | Keep content, assets, hosting, rules; leave Signal look and components |
| Still forbidden | Invented figures, testimonials, logos, phone, `NishantResume.pdf` |
| Still required | Readable without JS; WCAG 2.2 AA; one animation library (GSAP) |

### Stage 2 gate

Confirm or correct `PRODUCT.md` (facts, purpose, content rules). Reply **“start Stage 3”** (or list edits) when the product truth is right. Do not start concept work until then.

---

## Draft Stage 3 preview — Concept directions (pick one later)

Rebuild-native options (working titles). Owner picks one in Stage 3 after product truth is locked.

1. **Proof path**  
   A guided vertical story: problem → build → result for 3–5 cases, with stack and role tags that stay visible as you scroll. Centrepiece is typography and structure; heavy 3D optional / light.

2. **Living skill map**  
   Interactive map of skills ↔ projects ↔ metrics as the centrepiece; the portfolio behaves like a queryable system. Heavier interaction; needs strong mobile and no-JS fallbacks (static lists underneath).

3. **Outcome ledger**  
   Recruiter-first scan of headline results (from the résumé only), each result linked into the project or role that produced it, with skills riding along those links. Feels like a living scorecard, not a blog.

Stage 3 will also set visual direction and resource picks. Skip anything that needs a sign-in or a paid plan. Signal’s field may inform a new centrepiece only if the chosen concept gives it a job.

---

## What carries over

Résumé facts; public résumé PDF and favicon; Vercel URL; privacy and source rules; GSAP-only motion; static export by default; content/privacy tests.

## Concept

*(Stage 3.)*

### Visual direction

*(Stage 3.)*

## Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js static export (default keep) | Live Vercel setup; measure empty-app size before budgets |
| Styling | Tailwind 4 + CSS variables (rebuild tokens in Stage 5) | Fresh tokens with the new look |
| DOM motion | GSAP + ScrollTrigger (+ Lenis if needed) | Already the one allowed library |
| Heavy visual | TBD in Stage 3 | Only if the concept needs it |

## Resources

- Picked: *(Stage 3)*
- Read for ideas only: *(Stage 3)*
- Skipped (with reason): *(Stage 3)*

## Performance and fallbacks

- Budgets: measure framework empty-app JS first; then set page JS and any heavy-chunk ceilings above that. Keep LCP target under 2.5 s on phone unless Stage 4 revises it.
- Loading: content first; heavy visuals after interactive, own chunk.
- Fallbacks: reduced motion, no JS, Save-Data, no WebGL — page must still read as a complete résumé-quality document.
- Runtime: pause heavy loops when tab hidden; cap DPR if WebGL stays.
- Accessibility: WCAG 2.2 AA.

## Steps (gates)

1. **Constraints** — rebuild chosen. Done.
2. **Product truth** — `PRODUCT.md` updated. **← gate open.** Owner confirms.
3. **Concept** — pick one idea; visual direction; resources. Owner picks the concept.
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

- **2026-11-28** — Stage 1: **Rebuild**. Signal look and components do not carry over; content, assets, hosting, GSAP-only, and privacy rules do.
- **2026-11-28** — Stage 2 drafted in `PRODUCT.md`: one-stop URL, skills on the fly, résumé secondary. Awaiting owner confirm.
- **2026-11-12 (Signal, prior)** — Previous rebuild shipped as PR 15; cursor ring removed PR 16. Lessons in `docs/design-playbook.md` still apply.
