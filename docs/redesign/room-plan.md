# Portfolio Design Plan: Nishant's Room

The plan file for the room redesign, in the shape of `docs/design-playbook.md`. Branch `feat/nishants-room`, worktree of its own. One commit per task. Stop after each task and wait for Nishant's go. No merge to `main` without his approval.

## Where this sits in the playbook

| Playbook stage | Status |
|---|---|
| 1 Constraints | Done: notes under "What carries over". |
| 2 Product truth | `PRODUCT.md` updated in task 0. |
| 3 Concept | Approved by Nishant (2026-12-01). |
| 4 Budgets and fallbacks | Numbers below. |
| 5 Direction sign-off | Concept approved. The look of the room comes from Nishant's Blender renders, so the visual sign-off is the first render set, not an HTML mock. |
| 6 Scaffold | Existing app: Next.js 16 static export, strict TypeScript, ESLint, Prettier, Jest, Playwright. Nothing to add. |
| 7 Content layer | `content/site.ts`, unchanged. Task 1 derives the room's views from it. |
| 8 to 12 | Tasks 4 to 8. |

## What carries over

- **Content:** `content/site.ts` stays the only content source, checked against `public/resume.pdf` by `__tests__/content.test.ts`. No new content file.
- **Never publish** the phone number or `NishantResume.pdf`. The résumé link is `/resume.pdf`.
- **No server, no contact form, no analytics.** Contact is a `mailto:` link plus LinkedIn and GitHub (confirmed 2026-12-01).
- **Motion:** GSAP with ScrollTrigger and Lenis stay the only animation stack. ScrollTrigger scrubs the frames.
- **Tokens:** colour, type and space tokens in `app/globals.css` stay. Overlays use them.
- **Tests:** Jest runs in the `node` environment on `__tests__/**/*.test.ts`. The pure modules (`lib/*.ts`) are tested there. Component behaviour (controller keys, overlays, reduced motion, text fallback) is tested in Playwright, so no jsdom or Testing Library is added.
- **3D field:** the R3F field leaves the page in v1 but stays in the repo for the v2 live stations.

## Concept

One realistic room, pre-rendered in Blender by Nishant (free assets only: Poly Haven and ambientCG CC0; Sketchfab CC-BY only if needed, credited on the page). Scroll scrubs a fixed camera path through the rendered frames. HTML overlays sit pixel-aligned on screens and objects in the frame.

Stations, in scroll order:

0. **Couch and controller:** name, title, lede.
1. **TV, sitcom style:** experience as seasons (Software Engineer II, Associate, Technical Team Lead; JPMorgan 2018 to now). Episodes are the role highlights. An original sitcom feel, not any real show's look.
2. **Desk monitor, Kafka:** projects as messages on topics. Tap a message to consume it and open its details. Projects are the five in `content/site.ts`: AI Desk, Blast Radius, Capacity Management Tool, Network Infrastructure Service, Feed K. NetGenie is not in the résumé, so it is out until the résumé has it.
3. **Whiteboard:** v1 is the skills list from `skillGroups`. v1.1 adds the graph with nearest neighbours, in both frames and live mode.
4. **Badminton racket by the door:** contact. A shuttle hit opens `mailto:`; LinkedIn and GitHub sit beside it.

**Controller (jump device):** a generic game controller with no Sony branding, docked in a corner. △ Experience, ○ Projects, □ Skills, ✕ Contact, Options downloads `/resume.pdf`. Keys 1 to 4 mirror the four buttons, except while focus is in a text input.

## Budgets and fallbacks

- First view on a phone under 3 s on 4G. Initial download under 5 MB.
- Frames: a landscape set and a portrait set for phones. Only the frames near the first station load before first paint; the rest stream in.
- Lighthouse mobile performance 85 or more.
- **Measured 2026-12-01 (placeholder frames, Task 8):** Lighthouse mobile performance 96; 1.8 MB loaded before interaction; FCP and LCP 2.2 s, TBT 0 ms, CLS 0. Re-measure once the Blender renders replace the placeholders.
- **Measured 2026-12-03 (Cycles renders, quality 80):** Lighthouse mobile performance 98; 1.9 MB loaded before interaction; FCP and LCP 0.8 s, TBT 140 ms, CLS 0. Frames total 2.2 MB landscape and 1.5 MB portrait.
- **Reduced motion:** no scrub. The controller and links jump straight to each station's still frame.
- **No JavaScript, search engines, screen readers:** the full content renders as plain HTML text. The frames canvas is `aria-hidden`.

## Tasks (web layer v1, test first, one commit each)

0. Branch `feat/nishants-room`, this plan, `PRODUCT.md` and `DESIGN.md` updated for the room. Jest baseline green.
1. `lib/room-content.ts`: seasons (from `roles`) and topics/messages (from `projects`) derived from `content/site.ts`. Jest tests.
2. `lib/stations.ts` and `lib/frames.ts`: station list, scroll progress to frame index, frame index to station, frame URLs per orientation. Jest tests.
3. `lib/overlay.ts`: cover-fit projection of a quad given in frame pixels to viewport pixels, and quad to CSS `matrix3d`. Jest tests.
4. `RoomCanvas`: scroll-scrubbed frame player on a canvas, plus `scripts/placeholder-frames` to generate numbered placeholder frames for both orientations.
5. `Controller`: the jump device, buttons and keys 1 to 4, Options downloads the résumé.
6. Station overlays (TV, monitor, whiteboard, door) and the full text fallback.
7. Shuttle contact: `mailto:` plus LinkedIn and GitHub.
8. Assemble the page. Playwright on 390×844 (keys, overlays, reduced motion, no sideways scroll, no console errors). Lighthouse mobile 85 or more. Vercel preview. Docs current.

Next, a separate plan: the Blender room and its render scripts.

## Blender room (plan 2026-12-02)

Tasks:

1. `quads.py` plus tests.
2. `render.py`.
3. `fixture.py`.
4. `encode-lib.ts`, `credits.json` and tests.
5. `encode.mjs`.
6. README plus the fixture end-to-end run.
7. Gated real render set and release.

Decisions:

- The room is hand-built by Nishant in Blender.
- `blender/` is gitignored.
- Scene contract: `RoomCam`, five ordered markers, five four-vertex `quad.*` planes, 97 frames (see `scripts/room/README.md`).
- 97 frames and the size caps stay.
- Quality search runs 80 down to 50.
- Credits live in `scripts/room/credits.json`.
- Night mood: warm lamp key light plus screen glow.

## Decisions (2026-12-01)

- Contact is `mailto:` plus LinkedIn and GitHub. No form.
- The uncommitted edits on `feat/livelier-field` in the main checkout stay there, untouched. This work lives in its own worktree off `origin/main` (`a6c8aca`).
- `PRODUCT.md` and `DESIGN.md` are rewritten for the room in task 0.
- Projects come from `content/site.ts` only. NetGenie is left out until the résumé lists it.

## Live room (v2) plan 2026-12-03

The live room is an upgrade over the frames: a baked GLB drawn with React Three Fiber on `high`-tier landscape devices. Behaviour is specified in `DESIGN.md` under "Live room (v2)".

### Tasks

1. Remove `app/field`; keep only the tier check (`lib/tier.ts`) and the seeded random helper (`lib/seeded.ts`).
2. Skill graph (`lib/skill-graph.ts`).
3. Live helpers (`lib/live.ts`).
4. Blender export (`scripts/room/export.py`).
5. Placeholder GLB and Basis transcoder.
6. Room state and the swap (`app/room/roomState.ts`).
7. Overlay markup.
8. Live CSS (`html[data-room-mode='3d']`).
9. Scene core and mount.
10. Station planes.
11. Budget script and CI (`npm run budget:live`).
12. End-to-end tests.
13. Docs.
14. Real export and measurement (Nishant, manual, gated on his OK).

### Decisions (planning rounds with Nishant, 2026-12-03)

- Full live room as an upgrade over frames.
- TV, monitor and whiteboard get live content; the TV and monitor are animated.
- The live whiteboard is the v1.1 skills graph, with edges from shared projects.
- `app/field` is removed except the tier check and the seeded random helper.
- The model is exported from the same Blender scene with baked lighting.
- Load on idle, with a crossfade. The swap is allowed at the couch.
- Scroll drives the camera.
- Taps go into 3D, and the overlays become screen-reader text. Dialogs show details.
- Visible open buttons for keyboard users, and 24 px hit areas.
- The couch and door are also drawn in 3D. Their taps click the real links, and the links show on keyboard focus.
- Canvas textures draw the text.

### Planner rulings

- Live mode is landscape only.
- Skills in a project stack but not in `skillGroups` are ignored.
- Monitor pulses take 6 s.
- Corners in the GLB are in glTF axes (Y up).
- The real export shipped 2026-12-04: 256 px lightmaps, `room.glb` 1.56 MB.
- `toktx` (the KTX-Software .pkg from github.com/KhronosGroup/KTX-Software/releases) is needed for `npm run room:glb`.

### Measurements

**Measured 2026-12-04 (real room.glb, Lighthouse 12, local static build served by `serve`, median of 3 runs):**

- Mobile (frames, live code not loaded): performance 91 (runs 96, 91, 91). LCP 2.7 to 3.5 s, TBT 0 ms, CLS 0. Target 85 met.
- Desktop `?live=1`, hardware WebGL (`--use-angle=metal`): performance 100. LCP 0.6 s, TBT 50 ms. Target 90 met.
- Desktop `?live=1`, software WebGL (SwiftShader): performance 83 (83, 83, 84). TBT about 350 ms, from one 308 ms task when the software GL context starts. Desktop `?live=0` on SwiftShader scores 96, so that task is the live room's cost without a GPU. Real `high`-tier devices have a GPU.
- Live loads 4.4 MB in total: `room.glb` 1.1 MB over the wire, live chunk 298 KB, `basis_transcoder.wasm` 246 KB.
- Not measured on the Vercel preview: Deployment Protection puts it behind a login.
- Still to do: the 55 fps check on a real `high`-tier laptop, by hand.
