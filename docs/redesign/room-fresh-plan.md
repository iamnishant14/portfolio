# Portfolio Design Plan: Nishant's Room (fresh)

Greenfield rebuild of the homepage as **Nishant's Room**. Branch `cursor/nishants-room-fresh-825b`, cut from `origin/main` (`a6c8aca`, Signal). One commit per stage (or per numbered task inside a large stage). Stop after each stage and wait for Nishant's go. No merge to `main` without his approval.

This plan follows `docs/design-playbook.md`. It does **not** continue `feat/nishants-room` (PR #23), Mix N (PR #22), or Playwright-on-Signal (PR #24). Those PRs stay **parked**. No TypeScript or CSS is copied from PR #23. Binary room assets (Cycles frames / `room.glb`) may be reused later with Nishant's OK.

## Stage 1 — Constraints

**Status:** done (`1d204b5`). Owner started Stage 2 on 2026-12-05.

### Platform and repo

- Next.js 16 App Router, `output: 'export'` → `out/`, Vercel → `https://iamnishant14.vercel.app`.
- React 19, Tailwind 4, TypeScript strict, ESLint, Prettier, Jest (node), Playwright e2e.
- Read Next guides under `node_modules/next/dist/docs/` before writing Next code (`AGENTS.md`).
- Living files: `PRODUCT.md` (facts), `DESIGN.md` (look), this plan (stages + decisions).

### What carries over from `main`

- **Content:** `content/site.ts` is the only content source; checked against `public/resume.pdf`. Never publish the phone number or `NishantResume.pdf`. Public résumé link is `/resume.pdf`.
- **Motion libraries already installed:** GSAP + ScrollTrigger + Lenis. No second animation library.
- **3D libraries already installed:** `@react-three/fiber`, `three` (and postprocessing packages today — live Room will drop bloom/postprocessing unless a later stage proves a budget-safe need).
- **Theme:** dark default, system/light with persisted `localStorage` choice; no custom cursor.
- **Hosting / privacy:** no server, no contact form, no analytics.

### What we rebuild

- Homepage identity: **Signal field → Nishant's Room** (rebuild, not refine).
- Navigation: header links → generic controller jump device.
- Contact: email button → shuttle `mailto:` plus LinkedIn and GitHub.
- Heavy visual: R3F network field → pre-rendered room frames, then optional live GLB on `high` tier landscape.

### Budgets (draft for Stage 4 sign-off)

| Budget | Target |
|---|---|
| First view on phone (4G) | under 3 s |
| Initial download (frames included) | under 5 MB |
| Lighthouse mobile performance | ≥ 85 |
| Lighthouse desktop performance | ≥ 90 |
| Live JS chunk (gzip) | ≤ 350 KB; no 3D on the initial page |
| `room.glb` | ≤ 8 MB |
| Hold frame rate (manual, real GPU) | ≥ 55 fps |

Fallbacks: portrait frame set on phones; `prefers-reduced-motion` → still frames + instant jumps; no JS → `#plain` HTML; save-data / low tier → frames only, never download live chunk.

### Animation and interaction stack

- Scroll scrub only (Lenis on the GSAP ticker). No autoplay through the room.
- Controller + keys 1–4 jump to stations; Options downloads `/resume.pdf`.
- Live mode (Stage 10): R3F + baked `room.glb`, idle load, crossfade at a hold.

### Branch and PR hygiene

| Branch / PR | Action |
|---|---|
| `cursor/nishants-room-fresh-825b` | Active build |
| PR #23 `feat/nishants-room` | Parked (reference / binary source only) |
| PR #22 Mix N | Parked |
| PR #24 Playwright first pass | Parked |
| `feat/livelier-field` local edits | Untouched |

### Decision: refine or rebuild

**Rebuild** the homepage to Nishant's Room. Keep content, résumé PDF, hosting, and the installed motion/3D packages. Treat Signal's look and field as something to move away from.

**Gate:** passed by “start stage 2”.

## Stage 2 — Product truth

**Status:** done (`1c39dbf`). Owner started Stage 3 on 2026-12-05.

Rewrote `PRODUCT.md` for Nishant's Room: users (incl. application links), purpose, positioning, operating context, contact, budgets draft, stations, NetGenie exclusion, accessibility, and brand hybrid lock. Content source and privacy rules unchanged.

**Gate:** passed by “start stage 3”.

## Stage 3 — Concept (this commit)

### The idea (two sentences)

Nishant's Room is a realistic apartment you scroll through on a fixed camera path: each object (couch, TV, monitor, whiteboard, door) holds one part of his résumé story. Recruiters jump with a docked controller; explorers scrub the path; everyone can read the same facts as plain HTML without JavaScript.

### Visual direction (locked hybrid)

| Layer | Choice |
|---|---|
| World | Night Ops Lounge — warm lamp key + cool screen glow (Direction A lighting) |
| Overlays | Material Channel — each station UI matches the object (Direction C) |
| Colour strategy | Near-black ground; cyan single CTA; violet selection/hover. No cyan↔violet gradient text or buttons |
| Type (Stage 5 will pin faces) | Wide display for the name; clean grotesque body; mono only for Kafka/episode codes |
| Layout | Full-viewport cover-fit frames; overlays projected onto object quads; couch never a card grid |
| Motion | Scroll scrub only; hold gravity (200ms); controller face lights on active station; reduced motion = cuts |

### Stations (scroll order)

0. **Couch + controller** — intro: name as brand signal, title, lede; résumé (cyan) + email (ghost); first-visit coach once.
1. **TV** — experience as original sitcom seasons/episodes (no real-show IP).
2. **Desk monitor** — projects as Kafka messages; consume opens details.
3. **Whiteboard** — skills graph (shared-project edges, top-3 neighbours); labels ≥12px.
4. **Door + racket** — shuttle card → `mailto:`; LinkedIn + GitHub.

### Ambient glue

Scroll progress ↔ frame index ↔ station hold. Controller face buttons mirror the held station. Live GLB (later) follows the same path. No metric strip, floating badges, or glass cards on the first view.

### Resources

| Status | Item | Why |
|---|---|---|
| **Picked** | GSAP + ScrollTrigger + Lenis | Already in repo; scrub + smooth scroll |
| **Picked** | R3F + three (live v2 only) | Already in repo; tier-gated upgrade |
| **Picked** | Blender Cycles frames + optional `room.glb` binaries | Owner OK to reuse; free CC0/CC-BY assets with credits |
| **Picked** | `content/site.ts` | Only content source; résumé-tested |
| **Ideas only** | Motion-driven / parallax storytelling patterns | Confirmed scrub+holds, not multi-layer parallax |
| **Ideas only** | PR #23 Room behaviour notes | Behaviour reference; **no code copy** |
| **Skipped** | Mix N (amber ledger / IBM Plex desk) | Competing homepage; parked |
| **Skipped** | Signal network field as hero | Replaced by the room |
| **Skipped** | Daylight re-light (Direction B alone) | Extra Blender pass; hybrid keeps night lighting |
| **Skipped** | Framer Motion / second animation lib | Playbook + PRODUCT forbid |
| **Skipped** | Contact form / analytics / server | PRODUCT constraints |

### Alternatives considered

- **A alone** — night chrome uniform overlays: faster, less distinctive per object.
- **B alone** — daylight flat: warmer for recruiters; needs new lighting.
- **C alone** — material UIs without locking night mood: risk of mismatched frame grade.
- **Hybrid (chosen)** — C UIs + A lighting: distinct interaction, shippable with existing night renders.

**Gate:** Nishant confirms this concept. Then Stage 4 locks budget numbers.

---

## Locked decisions (2026-12-05)

| Topic | Decision |
|---|---|
| Look | **Hybrid:** Direction C interaction language (material-matched station UIs) + Direction A night lighting (warm lamp + cool screen glow). |
| Assets | OK to reuse Cycles WebP frames and `room.glb` binaries later; no code copy from PR #23. |
| Open PRs #22 / #23 / #24 | Park for now. |
| First-visit coach | Yes — one-time line “1–4 jump · scroll explores”, then `localStorage` so it does not return. |
| Contact | Shuttle → `mailto:` + LinkedIn + GitHub. |
| NetGenie | Out until the résumé lists it. |
| Skills | v1.1 graph (shared-project edges, top-3 neighbours); readable labels (≥12px), not sub-9px. |

### Look hybrid (detail for Stage 5)

- **World lighting:** night apartment (Ops Lounge mood) for Blender frames / GLB.
- **Overlays by material:**
  - Couch — large type only; name is the brand signal.
  - TV — original sitcom slate / episode card (no real-show IP).
  - Monitor — Kafka consumer CLI (topic, partition, offset, key).
  - Whiteboard — dry-erase ink + magnet-like graph nodes.
  - Door — sports-retail shuttle card → `mailto:`; LinkedIn / GitHub ghost buttons.
- **Controller:** generic, no console branding; active face button lights when that station is held.
- **Tokens:** near-black ground, cyan CTA, violet selection (full token table in Stage 5 `DESIGN.md`). Ban gradient text, glass blur, drop shadows, emoji icons, custom cursor.

---

## Playbook status

| Stage | Status |
|---|---|
| 1 Constraints | Done |
| 2 Product truth | Done |
| 3 Concept | Done in this commit — awaiting owner gate |
| 4 Budgets and fallbacks | Draft table in Stage 1; formal gate next |
| 5 Direction sign-off | Mock + `DESIGN.md` |
| 6–12 | Scaffold → content → static → motion → heavy → polish → ship |

---

## Tasks after Stage 3 gate

4. Lock budget numbers.
5. HTML mock + `DESIGN.md`.
6. Scaffold: strip Signal field from this branch; tokens; CI green shell.
7. Content helpers + tests.
8. Static stations + `#plain` + controller markup.
9. Motion + placeholder frames + jumps + coach line.
10. Real frames / live GLB behind tiers; `budget:live`.
11. Polish + Lighthouse + 55 fps.
12. PR ready; merge only on Nishant's OK; live URL check.
