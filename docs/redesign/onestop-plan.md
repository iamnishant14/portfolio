# Portfolio Design Plan: One-Stop (working title)

Drafted 2026-11-28. Refine or rebuild: **pending Stage 1 gate**.

This plan follows the [Unified Design Plan](../design-playbook.md). Only Stage 1 is complete. Later stages stay draft until each gate is approved.

## Goal (owner brief)

Overhaul the portfolio so recruiters and hiring managers stay engaged, can see skills in context as they scroll, and treat the site as the primary artifact instead of a PDF résumé share.

---

## Stage 1 — Constraints

### What exists today

| Layer | Current state |
|---|---|
| Product | Single-page portfolio **Signal** at `iamnishant14.vercel.app`. Purpose in `PRODUCT.md`: who / where / what in the first screen, then résumé download or email. |
| Look | Dark network-node field (cyan ↔ violet), Anybody + Hanken Grotesk + JetBrains Mono. Documented in `DESIGN.md`. |
| Sections | Hero → Selected work → Experience → Skills (bento) → Contact → Footer |
| Content | All facts in `content/site.ts`, traced to `public/resume.pdf`. Tests block phone number and `NishantResume.pdf`. |
| Stack | Next.js 16 static export on Vercel; Tailwind 4; GSAP + ScrollTrigger + Lenis; React Three Fiber field. No second animation library. |
| Platform | Web only. No server, no contact form, no analytics. |
| Motion / 3D | One animation library (GSAP). Field morphs by section/project. Tiers: high / low / off. |
| Evidence gaps | No project links or screenshots yet. No portrait, testimonials, talks, or awards beyond “97th percentile in Algorithms”. Do not invent any. |
| Known tech gaps | Page JS ~174 KB gzip vs 120 KB target (Next+React alone ~171 KB). Skip link exists; axe automation and CI e2e still open per `docs/Next-Steps.md`. |

### Recruiter / hiring-manager reality (from PRODUCT + content)

- Primary users: recruiters and hiring managers, often on a phone; secondary: engineers and freelance clients.
- First screen today answers identity (name, title, employer, lede) and offers **Download résumé** as the primary CTA — which reinforces the PDF as the source of truth rather than the site.
- Skills appear late, as a flat bento of tool names, not tied to outcomes as someone skims work or experience.
- Strong résumé-backed proof already exists in content (MTTD −50%, downtime −60%, $500K, memory −65%, etc.) but is buried in experience bullets and project outcomes; the hero does not surface proof.
- Work rows show stack pills per project, but there is no way to scan “React / Django / OpenAI / CI/CD” across the whole page without scrolling to Skills.

### Platform, budgets, and libraries that bind either path

- Hosting: Vercel static export. Keep unless Stage 6 explicitly changes it.
- Animation: **GSAP only**. Do not add Motion, Framer, or a second library.
- 3D: R3F field may stay, change role, or be dropped in Stage 3 — but if kept, existing tier / budget rules in `DESIGN.md` still apply until rewritten.
- Content rules carry over in both refine and rebuild: résumé-backed claims only; never publish phone or `NishantResume.pdf`.
- Accessibility: WCAG 2.2 AA; content readable without JavaScript; reduced-motion answers for every effect.

### What carries over (either refine or rebuild)

- Résumé facts and `content/site.ts` structure (or a retyped equivalent).
- `public/resume.pdf`, favicon, and the live URL / Vercel project.
- Content and privacy rules above.
- Test approach: content ↔ PDF check + private-data leak scan.

### Refine vs rebuild

| Path | Meaning here | Fits this brief when… |
|---|---|---|
| **Refine** | Keep Signal identity (field, tokens, type, section spine). Change product job, information architecture, and interaction so skills and proof appear “on the fly” and the site replaces résumé-sharing as the default share. | The network-field world still feels like the brand; the gap is recruiter scan path and skills-in-context, not the whole look. |
| **Rebuild** | Keep only content, assets, hosting, and rules. Treat Signal look and components as something to leave. New concept in Stage 3. | The field-first dark portfolio is no longer the right hook, or the one-stop job needs a different world (e.g. interactive case study / skill map as the centrepiece). |

**Carry-over decision for Stage 1:** identity and 3D are negotiable; content, privacy rules, GSAP-only, and static hosting are not (unless Stage 6/3 reopens hosting with a reason).

### Stage 1 gate

Confirm one of:

1. **Refine** — keep Signal’s look and field; overhaul IA, CTAs, and skills-in-context.
2. **Rebuild** — new concept; Signal becomes reference only.
3. **Refine with one hard break** — e.g. keep tokens/type but drop or demote the 3D field (record which break).

Reply with the choice (and any hard breaks). Do not start Stage 2 until then.

---

## Draft Stage 2 preview — Product truth (not started)

Update `PRODUCT.md` only after Stage 1. Likely shifts to validate with the owner:

- **Purpose:** one shareable URL that replaces sending a résumé for first-pass screening; résumé remains available, not primary.
- **First screen:** still who / where / what — plus a recruiter-readable proof signal and a path into work/skills without leaving the page.
- **“Skills on the fly”:** skills appear in the flow of work and experience (and optionally a filter/highlight), not only in a late list.
- **Hook:** keep attention with progressive revelation of proof (metrics, stack, role progression), not with decoration.
- **Constraints unchanged:** no invented evidence; no phone; no private PDF.

---

## Draft Stage 3 preview — Concept directions (owner picks one later)

Three directions to choose among in Stage 3 (after product truth). Names are working titles only.

1. **Signal, recruiter-tuned (refine-native)**  
   Keep the field. Change the job of the page: hero CTA pair becomes “See selected work” + email (résumé secondary); sticky skill lens or in-row stack highlighting as projects scroll; experience metrics lift into a scannable spine; skills section becomes proof index, not a dump.

2. **Proof path**  
   A guided vertical story: problem → build → result for 3–5 cases, with stack and role tags that stay visible. 3D optional / lighter. Best if the field is demoted.

3. **Living skill map**  
   Interactive map of skills ↔ projects ↔ metrics as the centrepiece; portfolio is a queryable system. Heavier interaction budget; needs careful mobile and no-JS fallbacks.

Stage 3 will also set visual direction and resource picks (via project kit / choosing-ui-resources patterns). Skip anything that needs sign-in or a paid plan.

---

## What carries over

*(Fill after Stage 1 gate.)*

## Concept

*(Stage 3.)*

### Visual direction

*(Stage 3.)*

## Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js static export (default keep) | Live Vercel setup; measure empty-app size before budgets |
| Styling | Tailwind 4 + CSS variables (default keep) | Tokens in `DESIGN.md` / `globals.css` |
| DOM motion | GSAP + ScrollTrigger (+ Lenis if still needed) | Already installed; no second library |
| 3D | TBD in Stage 3 | Keep / lighten / remove with the concept |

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

1. **Constraints** — this document. **← you are here.** Owner: refine / rebuild / refine+break.
2. **Product truth** — update `PRODUCT.md` for one-stop + skills-on-the-fly. Owner confirms facts and content rules.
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

- **2026-11-28** — Opened Stage 1 for a recruiter-hooked, skills-on-the-fly, one-stop overhaul. Refine vs rebuild pending.
- **2026-11-12 (Signal, prior)** — Rebuild shipped as PR 15; cursor ring removed PR 16. Lessons in `docs/design-playbook.md` still apply (measure framework before JS budget; show every extra in the mock; measure before fixing slowdowns).
