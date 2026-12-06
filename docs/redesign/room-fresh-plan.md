# Portfolio Design Plan: Nishant's Room (fresh)

Greenfield rebuild of the homepage as **Nishant's Room**. Branch `cursor/nishants-room-fresh-825b`, cut from `origin/main` (`a6c8aca`, Signal). One commit per stage (or per numbered task inside a large stage). Stop after each stage and wait for Nishant's go. No merge to `main` without his approval.

This plan follows `docs/design-playbook.md`. It does **not** continue `feat/nishants-room` (PR #23), Mix N (PR #22), or Playwright-on-Signal (PR #24). Those PRs stay **parked**. No TypeScript or CSS is copied from PR #23. Binary room assets (Cycles frames / `room.glb`) may be reused later with Nishant's OK.

**Agents:** from Stage 5 (and earlier if Nishant wants), each stage uses the Orchestrate → Plan → Review → Act loop in `docs/redesign/room-fresh-agents.md`. The Orchestrator plans the task list and which agents to spin, then checks the result is as expected. Planner / Reviewer / Actor stay on three other models. Orchestrator does not implement Room UI.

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
- Navigation: header links → DualSense (PS5) face buttons (keys 1–4).
- Contact: email button → shuttle `mailto:` plus LinkedIn and GitHub.
- Heavy visual: R3F network field → pre-rendered room frames, then optional live GLB on `high` tier landscape.

### Budgets

Draft table retired. Canonical numbers: **Stage 4**.

### Animation and interaction stack

- Scroll scrub pans into the room then back to the shoulder (Lenis on the GSAP ticker). No autoplay.
- DualSense + keys 1–4 change room look and TV channel; Options downloads `/resume.pdf`.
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

Nishant's Room is a realistic apartment whose home camera sits over Nishant's shoulder on the couch, DualSense in his hands. Scroll pans into a room object then back to that shoulder; face buttons restyle the room and swap the TV channel. Everyone can read the same facts as plain HTML without JavaScript.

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
| **Picked** | Anybody + Hanken Grotesk + JetBrains Mono | Already self-hosted; JetBrains fits Kafka CLI; Anybody width axis for the name |
| **Ideas only** | Canvas WebP image-sequence + cover-fit + nearest-loaded | Industry pattern for Apple-style scrub; see Research |
| **Ideas only** | Homography → CSS `matrix3d` (Heckbert / Franklin) | Pin HTML to object quads; no extra `perspective` |
| **Ideas only** | Motion-driven / parallax storytelling patterns | Confirmed scrub+holds, not multi-layer parallax |
| **Ideas only** | PR #23 Room behaviour notes | Behaviour reference; **no code copy** |
| **Ideas only** | ui-ux-pro-max Terminal CLI + dark cinema pairings | Confirms JetBrains on monitor; skip Orbitron/cyberpunk |
| **Skipped** | Mix N (amber ledger / IBM Plex desk) | Competing homepage; parked |
| **Skipped** | Signal network field as hero | Replaced by the room |
| **Skipped** | Daylight re-light (Direction B alone) | Extra Blender pass; hybrid keeps night lighting |
| **Skipped** | Framer Motion / second animation lib | Playbook + PRODUCT forbid |
| **Skipped** | Contact form / analytics / server | PRODUCT constraints |
| **Skipped** | `<video>` currentTime scrub | Overlay quads harder to keep pixel-true; iOS inline quirks |
| **Skipped** | Cyberpunk glitch / scanlines / neon green | Recruiter-hostile; fights WCAG and DESIGN bans |
| **Skipped** | `@react-three/postprocessing` bloom on live room | Signal taught bloom cost; live budget ~three+R3F already |
| **Owner override 2026-12-05** | DualSense (PS5) jump pad | Owner asked for the actual PS5 controller in the Stage 5 mock |

### Alternatives considered

- **A alone** — night chrome uniform overlays: faster, less distinctive per object.
- **B alone** — daylight flat: warmer for recruiters; needs new lighting.
- **C alone** — material UIs without locking night mood: risk of mismatched frame grade.
- **Hybrid (chosen)** — C UIs + A lighting: distinct interaction, shippable with existing night renders.

**Gate:** passed by “start stage 4”. Concept stands. Numbers locked in Stage 4 (research table copied, no new figures).

---

## Locked decisions (2026-12-05)

| Topic | Decision |
|---|---|
| Look | **Hybrid:** Direction C interaction language (material-matched station UIs) + Direction A night lighting (warm lamp + cool screen glow). |
| Assets | OK to reuse Cycles WebP frames and `room.glb` binaries later; no code copy from PR #23. |
| Open PRs #22 / #23 / #24 | Park for now. |
| First-visit coach | Yes — one-time line “△○□✕ changes the TV · scroll pans then returns”, then `localStorage`. |
| Contact | Shuttle → `mailto:` + LinkedIn + GitHub. |
| NetGenie | Out until the résumé lists it. |
| Skills | v1.1 graph (shared-project edges, top-3 neighbours); readable labels (≥12px), not sub-9px. |
| Agents | Orchestrate → Plan → Review → Act (`docs/redesign/room-fresh-agents.md`). Orchestrator `grok-4.7-high`, Planner `composer-2.5-fast`, Reviewer `grok-4.7-medium`, Actor `composer-2.5`. Mandatory from Stage 5. |
| Stage 4 budgets | Locked 2026-12-05 from the research recommended table and tier draft. No number changes. First-view 3 s on 4G kept. Tiers stay high / low / off. |

### Look hybrid (detail for Stage 5)

- **World lighting:** night apartment (Ops Lounge mood) for Blender frames / GLB.
- **Overlays by material:**
  - Couch — large type only; name is the brand signal.
  - TV — original sitcom slate / episode card (no real-show IP).
  - Monitor — Kafka consumer CLI (topic, partition, offset, key).
  - Whiteboard — dry-erase ink + magnet-like graph nodes.
  - Door — sports-retail shuttle card → `mailto:`; LinkedIn / GitHub ghost buttons.
- **Controller:** DualSense Cosmic White in his hands, camera at the shoulder. Face buttons △○□✕ restyle the room and swap the TV (Experience / Projects / Skills / Contact). Keys 1–4 match. Scroll pans into the room then back to the shoulder. No PlayStation wordmark or Sony logo. Active face fills cyan.
- **Tokens:** keep Signal's near-black / cyan / violet (already WCAG-tuned, including light-theme `--accent` `#006B85`). Full table in Stage 5 `DESIGN.md`. Ban gradient text, glass blur, drop shadows, emoji icons, custom cursor, scanlines, glitch.
- **Overlay fill:** opaque or ≥92% `--bg` behind text. Semi-transparent glass over a bright TV/monitor fails WCAG 1.4.3 (contrast is measured after compositing).
- **Type on objects:** Anybody for couch name; Hanken for prose; JetBrains **only** on the Kafka monitor and episode codes — not on couch or door.

---

## Research (2026-12-05) — locked unchanged in Stage 4

Deep pass after Stage 3. Sources: Next.js 16 static-export + lazy-loading docs; playbook Signal lessons; current `main` PRODUCT/DESIGN/CI; WCAG 2.2; WebAIM contrast; image-sequence and `matrix3d` literature; bundlephobia three@0.187; ui-ux-pro-max style/type/motion; taste-skill house rules for a **software** page. **No TypeScript copied from PR #23.**

### Platform (Next 16, this repo)

- `output: 'export'` → static `out/`. No Route Handlers that read the request, no Image Optimization, no redirects/headers in Next config. `images.unoptimized` stays.
- Live room and GSAP must be `next/dynamic` from a **Client** component. A Server Component `dynamic()` of a Client child does **not** code-split.
- CI today: lint, build, typecheck, Jest. **No Playwright, no live-budget script.** Stage 6 should add both when Room code exists.
- Signal lesson: Next + React ≈ **171 KB gzip**. A 120 KB page-JS budget is impossible. Room must budget **above** that empty-app floor.
- Signal page JS landed ~174 KB before 3D; 3D chunk cap was 260 KB (with bloom). Room live includes three (~186 KB gzip whole library) + R3F (~55 KB) + GLTF/KTX2/meshopt — **350 KB gzip live is tight but realistic if bloom/postprocessing stay out**.

### Frames vs video

| Approach | Verdict |
|---|---|
| WebP image sequence on canvas | **Pick.** Per-frame quads stay in a JSON manifest; cover-fit matches overlay math; works with static export |
| `<video>` `currentTime` scrub | Skip. Overlay corners drift; iOS autoplay/inline; seeking is coarser |
| CSS background-image swap | Skip. 97 layers / decode storms |

Proven sequence rules (independent write, not a code port):

1. Two sets: **landscape** + **portrait**. Cropping landscape on a phone throws the TV/whiteboard out of the overlay.
2. **97 frames** is a known-good length for a short camera path at ~24 fps (same count as a 4 s clip). Keep it unless art changes.
3. Load **coarse-first** (every 16th, then 8, 4, 2, 1). Draw the **nearest loaded** frame; never a blank canvas.
4. Scroll writes a target index; **one rAF draw** only when the drawable frame changed. Idle = zero `drawImage`.
5. Cover-fit: `scale = max(cw/iw, ch/ih)`, centre. Cap `devicePixelRatio` at **2**.
6. First paint: station-0 frame only (plus a tiny placeholder). Rest stream after.

### Memory (decoded ≠ download)

WebP on disk can be ~2–4 MB per orientation. **Decoded RGBA is `width × height × 4` bytes.** A 1920×1080 frame is ~8.3 MB decoded; 97 of those would be ~800 MB. Strategy:

- Keep compressed bytes / `HTMLImageElement` as the browser allows.
- Decode an **ImageBitmap window** around the playhead (about ±4 frames) and `bitmap.close()` on eviction.
- Save-Data / reduced-motion: load **hold frames only** (five stills), not the full 97.
- Portrait set never downloads on landscape, and vice versa.

### Overlay projection

Map the overlay box (axis-aligned) onto the object's four corners in frame pixels (TL→TR→BR→BL), after the same cover-fit used to draw the canvas. Solve the 3×3 homography, emit CSS `matrix3d` **column-major**, `transform-origin: 0 0`. **Do not** put `perspective` on an ancestor — the divide is already in the matrix.

When 16px text would project below **14px**, switch to **compact**: a large label button that opens a native `<dialog>` (min 1rem type, 85vh max, dimmed backdrop). Couch **never** compact. Inactive overlays `inert`.

### Look and feel (hybrid, research-backed)

Taste-skill classifies this as **software / tech**: a cinematic scene is allowed; the Blender room **is** the product photograph. One station per viewport. Credits in **one footer line**. No captions under the frames. No glass, no metric hero strip.

| Surface | Material language | Type | Motion |
|---|---|---|---|
| Couch | Large ink on night air, no card | Anybody 125 width | Name may settle; **lede visible immediately** (LCP) |
| TV | Original sitcom slate (safe-title, season/episode) | Hanken + mono codes | Episode change 200ms colour; live cycle 4s, freeze if reduced motion |
| Monitor | Kafka consumer CLI | JetBrains 14/16 only | Consume = open details; live pulse 6s |
| Whiteboard | Dry-erase + magnet nodes | Hanken ≥12px | Pick lights node + top-3 neighbours; 200ms; none if reduced motion |
| Door | Shuttle product tile | Hanken | 300ms ease-out hit if motion allowed |
| Controller | Original generic pad | Labels always | Face cyan when that hold is active |

**Do not** use cyberpunk scanlines, Orbitron, or neon green. ui-ux-pro-max lists those for games/crypto; this page goes to hiring managers.

### Controller (legal + a11y)

Owner overrode the generic-pad lock on 2026-12-05: jump device is a DualSense silhouette with original (not Sony-supplied) art, no PlayStation wordmark or Sony logo. Face-button colours follow DualSense. Keyboard 1–4 is the equivalent control (WCAG 2.5.8). Visible focus 2px cyan / 3px offset. Face targets ≥44px.

### Accessibility (WCAG 2.2 AA)

- Contrast 4.5:1 for body (14px is not “large text”). Overlay text sits on solid `--bg`, not on the photograph.
- Canvas + WebGL `aria-hidden`; content duplicated in HTML overlays + `#plain`.
- Skip link → `#plain` (recruiters / SR). One `h1` (name) on the couch.
- Reduced motion: no Lenis, no scrub; jump to still hold frames; live animations freeze; coach still shows once.
- Native `<dialog>` for compact panels; restore focus on close.
- Coach is a live region, dismissible, never covers the name.

### Device tiers (locked unchanged in Stage 4)

| Tier | Who | What they get |
|---|---|---|
| **off** | No WebGL2, Save-Data, or `deviceMemory` ≤ 2 | Frames only; hold-frames if reduced-motion/Save-Data; **never** fetch live JS or `room.glb` |
| **low** | Phones, portrait, coarse pointer | Portrait or landscape frames; no live |
| **high** | Desktop landscape, WebGL2, not Save-Data | Frames first; idle-load live GLB; crossfade at next hold |

`?live=0` blocks live. `?live=1` forces it only if tier ≠ `off`.

### Live v2 (Stage 10)

- Same camera path as frames (`RoomCam`). No free look.
- Unlit baked GLB, KTX2 + meshopt. Cap 8 MB file (reuse asset OK).
- Drop Signal bloom/postprocessing. Pause `frameloop` when `document.hidden`.
- Failure: one `console.warn`, stay on frames, no retry.
- Taps raycast the **active** station plane only; ≥24px hits; they click real overlay controls (dialogs/links stay source of truth).

### Recommended budgets (locked unchanged in Stage 4)

| Budget | Recommend | Why |
|---|---|---|
| Page JS before live (gzip) | ≤ **240 KB** | Empty app ~171 KB + GSAP/Lenis/room runtime; Signal's 120 KB target was below the floor |
| Live JS chunk (gzip) | ≤ **350 KB** | three ~186 KB + R3F ~55 KB + loaders; no bloom |
| `room.glb` | ≤ **8 MB** | Owner asset; existing export ~1.6 MB is well under |
| Frames on disk (per orientation) | ≤ **2.5 MB** landscape, ≤ **2.0 MB** portrait | First-view &lt;5 MB total with JS |
| First view download | ≤ **5 MB** | Couch frame + page JS + fonts; not the full 97 |
| Lighthouse mobile | ≥ **85** | Recruiter phones |
| Lighthouse desktop | ≥ **90** | Live GPU path |
| Hold FPS (manual GPU) | ≥ **55** | Live at a station hold |
| Overlay readable type | ≥ **14px** projected, else compact | WCAG + DESIGN |
| Skill labels | ≥ **12px** | Prior graph accepted 8.75px; we do not |

### Implementation order (unchanged playbook)

Measure empty-app gzip in Stage 6 before arguing the 240 KB cap. Stage 5 mock must include: OTS couch, DualSense in hands, TV channels, pan-then-return, coach, both themes.

---

## Stage 4 — Budgets and fallbacks (this commit)

**Status:** locked 2026-12-05. Numbers copied from research; none changed. Awaiting owner accept (playbook gate).

First view on a phone stays **under 3 s on 4G** (already in Stage 1 / PRODUCT; not in the research table). Accessibility: **WCAG 2.2 AA**.

### Locked budgets

| Budget | Target | Why |
|---|---|---|
| Page JS before live (gzip) | ≤ **240 KB** | Empty app ~171 KB + GSAP/Lenis/room runtime; Signal's 120 KB target was below the floor |
| Live JS chunk (gzip) | ≤ **350 KB** | three ~186 KB + R3F ~55 KB + loaders; no bloom |
| `room.glb` | ≤ **8 MB** | Owner asset; existing export ~1.6 MB is well under |
| Frames on disk (per orientation) | ≤ **2.5 MB** landscape, ≤ **2.0 MB** portrait | First-view &lt;5 MB total with JS |
| First view download | ≤ **5 MB** | Couch frame + page JS + fonts; not the full 97 |
| First view on phone (4G) | under **3 s** | Recruiter phones; already in PRODUCT |
| Lighthouse mobile | ≥ **85** | Recruiter phones |
| Lighthouse desktop | ≥ **90** | Live GPU path |
| Hold FPS (manual GPU) | ≥ **55** | Live at a station hold |
| Overlay readable type | ≥ **14px** projected, else compact | WCAG + DESIGN |
| Skill labels | ≥ **12px** | Prior graph accepted 8.75px; we do not |

### Locked device tiers

| Tier | Who | What they get |
|---|---|---|
| **off** | No WebGL2, Save-Data, or `deviceMemory` ≤ 2 | Frames only; hold-frames if reduced-motion/Save-Data; **never** fetch live JS or `room.glb` |
| **low** | Phones, portrait, coarse pointer | Portrait or landscape frames; no live |
| **high** | Desktop landscape, WebGL2, not Save-Data | Frames first; idle-load live GLB; crossfade at next hold |

`?live=0` blocks live. `?live=1` forces it only if tier ≠ `off`.

### Locked fallbacks

- **Reduced motion:** still hold frames and instant jumps; no Lenis, no scrub; live motion freezes; coach still once.
- **No JavaScript:** full content in `#plain`.
- **Save-Data:** hold frames only; never the live chunk.
- **No WebGL2:** tier `off` — frames only; never fetch live JS or `room.glb`.

**Gate:** Nishant accepts these numbers. Then Stage 5 mock + `DESIGN.md`.

---

## Playbook status

| Stage | Status |
|---|---|
| 1 Constraints | Done |
| 2 Product truth | Done |
| 3 Concept | Done (`d62c3f6`) |
| 3b Research | Done — tables locked unchanged in Stage 4 |
| 4 Budgets and fallbacks | Locked this commit — awaiting owner accept |
| 5 Direction sign-off | Mock accepted 2026-12-05 (OTS + DualSense + TV channels). `DESIGN.md` this pass. |
| 6 Scaffold | Done — Signal field gone; tokens; CI, e2e, budget:live |
| 7–12 | Content → static → motion → heavy → polish → ship |

---

## Tasks after Stage 4 gate

5. HTML mock + `DESIGN.md` (OTS couch + DualSense in hands + TV channels + pan-then-return + coach + both themes).
6. Scaffold: strip Signal field; tokens; CI + e2e + `budget:live` hooks.
7. Content helpers + tests (seasons, topics, graph).
8. Static stations + `#plain` + controller markup.
9. Motion + placeholder frames + jumps + coach.
10. Real frames / live GLB behind tiers.
11. Polish + Lighthouse + 55 fps.
12. PR ready; merge only on Nishant's OK; live URL check.
