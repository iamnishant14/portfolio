# Nishant's Room: web layer v1 design

Date: 2026-12-01. Branch `feat/nishants-room`. Task list: `docs/redesign/room-plan.md`. Look: `DESIGN.md`. Facts and content rules: `PRODUCT.md`.

## Intent

Nishant's portfolio becomes one realistic room that he renders himself in Blender. It goes out with job applications, so it has to stand out from the usual portfolio and still give a recruiter on a phone what they need in seconds: who he is, where he works, his results, the résumé and how to reach him. Explorers scroll through the room; recruiters jump with the controller.

The web layer is built now against placeholder frames, so it ships the moment the real renders exist. The room replaces the current live site (Signal) only when the real renders are in. The 48-hour target can move with progress; Signal stays live until then.

## Goals

- Scroll scrubs a fixed camera path through pre-rendered frames of the room.
- Five stations, each with an HTML overlay pixel-aligned on an object in the frame.
- A docked controller jumps to any station and downloads the résumé.
- Every word of content is also real HTML text, readable without JavaScript.
- Placeholder frames can be swapped for real renders without code changes.

## Non-goals (v1)

- Live 3D stations (v2, React Three Fiber).
- The skills graph with nearest neighbours (v1.1). v1 shows the skill groups as a list.
- A contact form, server code or analytics.
- The Blender scene and render scripts (a separate plan, next).
- Day and night lighting variants.

## Anti-goals (a failure even if it works)

- A recruiter on a phone cannot find the résumé or email within a few seconds.
- The page claims anything the résumé does not support (for example NetGenie, which is not on the résumé).
- The phone number or `NishantResume.pdf` ships.
- The controller looks like a PlayStation controller (Sony branding, exact shape) or the TV looks like a real sitcom.
- Content exists only inside the canvas or only after JavaScript runs.
- The first view takes longer than 3 s on 4G.

## Constraints

- Next.js 16 static export (`output: 'export'`) on Vercel. No server.
- All content comes from `content/site.ts`, which `__tests__/content.test.ts` checks against `public/resume.pdf`. No new content file.
- GSAP with ScrollTrigger and Lenis are the only animation stack.
- Jest (node environment, `__tests__/**/*.test.ts`) for pure modules. Playwright (`e2e/`, served from `out/`) for behaviour. No jsdom or Testing Library.
- Budgets: phone first view under 3 s on 4G; initial download under 5 MB including frames; Lighthouse mobile performance 85 or more.
- `prefers-reduced-motion`: no scrub, instant jumps.
- WCAG 2.2 AA: visible focus ring on every control, the canvas `aria-hidden`.
- Free render assets only; CC-BY assets credited on the page.

## Approaches considered

1. **WebP image sequence drawn to a canvas (picked).** Scroll position maps to a frame index; the frame is drawn on a `<canvas>`. Exact frame for every scroll position, smooth on iPhone Safari, overlays never drift. Costs about 100 small files per orientation, handled by loading the station frames first and streaming the rest.
2. **Scrubbed MP4.** One smaller file, but seeking is jerky on iPhone Safari, smooth seeking needs a keyframe on every frame (which removes most of the size gain), and overlays drift while the video decodes.
3. **Five station stills with CSS transitions.** Fits a 48-hour deadline, but loses the camera move. Nishant chose the full scrub and a movable deadline.

Overlays stay HTML (not drawn into the canvas) so screen readers and search engines see the content.

## Decided

- Contact: hitting the shuttle opens `mailto:` to `person.email`; LinkedIn and GitHub links (`person.social`) sit beside it.
- Stations in scroll order: 0 couch (intro), 1 TV (experience), 2 desk monitor (projects), 3 whiteboard (skills), 4 door with racket (contact).
- TV: experience as seasons. Season 1 Software Engineer II, Season 2 Associate, Season 3 Technical Team Lead, JPMorgan Chase & Co., 2018 to now. Episodes are each role's `highlights`. An original sitcom feel.
- Monitor: projects as Kafka messages on topics; tapping a message consumes it and opens its details. Projects are the five in `content/site.ts`.
- Controller: a generic game controller, no Sony branding, docked in a corner. △ Experience, ○ Projects, □ Skills, ✕ Contact, Options downloads `/resume.pdf`. Keys 1 to 4 mirror △ ○ □ ✕, except while focus is in an `input`, `textarea`, `select` or `contenteditable` element.
- Phones get a portrait frame set.
- The room goes live only with the real renders. Until then it lives on `feat/nishants-room`, unmerged; each pushed commit gets a Vercel preview deployment for Nishant to review. Signal on `main` stays untouched. The merge to `main` needs his approval.

## How it works

### Frames and the manifest

Each orientation has one numbered sequence: `public/room/{landscape,portrait}/0000.webp` and on. A manifest, `public/room/manifest.json`, describes both:

```json
{
  "landscape": { "width": 1920, "height": 1080, "count": 100 },
  "portrait": { "width": 1080, "height": 1920, "count": 100 },
  "stations": [
    {
      "id": "couch",
      "frame": { "landscape": 0, "portrait": 0 },
      "quad": {
        "landscape": [[x, y], [x, y], [x, y], [x, y]],
        "portrait": [[x, y], [x, y], [x, y], [x, y]]
      }
    }
  ],
  "credits": [{ "title": "…", "author": "…", "license": "CC-BY 4.0", "url": "…" }]
}
```

- `frame` is the frame where the camera rests at that station. Station frames rise in scroll order.
- `quad` is the overlay surface (TV screen, monitor, whiteboard, door area, couch area) in frame pixels, corners clockwise from top-left. The Blender plan will export these by projecting each surface through the camera at the station frame.
- The placeholder script (`scripts/placeholder-frames.mjs`) writes numbered frames that show the frame number and station name, plus a manifest with hand-placed quads, for both orientations. Real renders replace the folder and the manifest; no code changes.
- Orientation is picked on load and on resize: portrait only when height is greater than width and the width is 900 px or less (my call), so a narrow desktop window keeps the landscape set with cover-fit cropping.

My calls, open to change: 1920×1080 and 1080×1920, about 100 frames per orientation (about 24 per transition), WebP. The render plan sets the final resolution and quality.

**Budget meaning (my call):** "initial download under 5 MB" covers everything loaded before the visitor's first scroll or tap: page code, the first frame, the other four station frames and the first transition. The full streamed set is capped at 10 MB per orientation; the render plan cuts resolution or quality to fit. With `Save-Data` on, only the five station frames load and transitions crossfade.

### Scroll track and holds

The page has a tall scroll track behind a fixed full-viewport stage (canvas plus overlays). The track is split into segments: a hold at each station, and a transition between neighbours. During a hold, the frame index stays on the station frame and the overlay is visible and interactive. During a transition, the frame index runs linearly from one station frame to the next and the overlay fades out. Overlays therefore only need a quad at the station frame. (My call: overlays on a moving camera would need a quad per frame and would be hard to read.)

`lib/stations.ts` and `lib/frames.ts` hold this math as pure functions: scroll progress to frame index, frame index to the active station, station to its scroll position, and frame URLs per orientation.

### Drawing and loading

- The first station frame is also a plain `<img>` with `fetchpriority="high"`, so it is the first paint and the largest paint. The canvas takes over once its first frame is drawn.
- Load order: the five station frames first (so every jump lands on a real frame), then the in-between frames in scroll order from the first station outward.
- If a frame is not loaded yet, the canvas draws the nearest loaded frame.
- The canvas draws with cover fit (fills the viewport, crops the overflow, centred) and a device pixel ratio capped at 2.
- ScrollTrigger drives the frame index on the Lenis-driven GSAP ticker, as the current `app/motion/startMotion.ts` does for the field.

### Overlays

`lib/overlay.ts` applies the same cover-fit transform to the station's quad (frame pixels to viewport pixels), then turns the projected quad into a CSS `matrix3d` that maps a fixed-size HTML box onto it. Each overlay is a real DOM element with its station's content. It recomputes on resize and orientation change.

- **Couch (0):** name, title, lede, the résumé button.
- **TV (1):** a title card, then the seasons. Picking a season lists its episodes (highlights, with the metric). Original sitcom styling: title card, season and episode numbers, warm palette inside the screen only.
- **Monitor (2):** a consumer view. Topics are derived from each project's `kind`; each project is one message with an offset. Tapping (or Enter) consumes the message and opens its details: description, outcome, stack.
- **Whiteboard (3):** the skill groups and skills as a list.
- **Door (4):** the shuttle. Activating it opens `mailto:`; LinkedIn and GitHub links beside it.

Overlay text never projects below 14 px. When a quad is too small for that, the overlay shows only a short label ("Seasons", "Topics") and activating it opens its content in a full-width panel. On phones this panel is the expected path for the TV and monitor, not an edge case. (My call; the builder sets the box sizes.)

Overlays outside their hold are `inert` and faded out, so keyboard and screen-reader users only meet the active one.

### Controller

A fixed SVG controller docked bottom-right, every button at least 44 px. Each button is a real `<button>` with a text label for screen readers ("Experience", "Projects", "Skills", "Contact", "Download résumé"). A jump scrolls (Lenis `scrollTo`, animated, about 1.2 s, so the camera visibly flies) to the middle of the station's hold, drawing the nearest loaded frame on the way, and moves focus into its overlay when the scroll ends. (My call.) Options is a link to `/resume.pdf` with `download="Nishant_Sharma_Resume.pdf"` (from `person.resume`). There is no couch button; scrolling to the top or the skip link returns there.

### Reduced motion

No Lenis, no scrub. The stage shows the current station's still frame. Scrolling snaps between stations; controller jumps are instant. Only the five station frames load.

### Text fallback

The full content renders as plain HTML after the room: intro, experience (all roles, including `earlierRoles`), projects, skills, education, languages, recognition and contact. It reuses the existing section components (`Experience`, `Work`, `Skills`, `Contact`), restyled where needed. It is visible (a "plain version" readers can scroll or skip to; the skip link reads "Skip to plain version") and is what search engines, screen readers and visitors without JavaScript get. Without JavaScript, the stage shows the first station frame as a static image and the plain version follows. (My call: visible rather than hidden, because a recruiter who prefers plain text gets it too.)

### Page changes

- `app/page.tsx`: skip link, the room (stage, scroll track, controller), the plain version, the footer with asset credits.
- The current `Hero`, `Header` and `Field` leave the page. `Field` and `app/field/` stay in the repo for v2; `Hero` and `Header` are removed.
- The theme toggle stays for the plain version. The room has one lighting setup.
- Metadata in `app/layout.tsx` stays; the share image is updated once real renders exist.

## Testing

- **Jest:** `lib/room-content.ts` (seasons in order, episodes match highlights, topics and messages cover every project, nothing outside `content/site.ts`), `lib/stations.ts` and `lib/frames.ts` (boundaries, holds, clamping, both orientations), `lib/overlay.ts` (cover-fit projection for wider and taller viewports, `matrix3d` maps the box corners onto the quad within 0.5 px), the manifest shape (station frames rising, quads inside the frame).
- **Playwright on 390×844 and 1280×800:** keys 1 to 4 jump and are ignored while typing; controller buttons jump and focus the overlay; Options downloads `/resume.pdf`; the shuttle link is `mailto:`; reduced motion jumps instantly with no scrub; no sideways scroll; no console errors; the plain version holds every role, project and skill.
- The existing `__tests__/build-leaks.test.ts` keeps guarding the phone number and `NishantResume.pdf`.
- Lighthouse mobile performance 85 or more on the built site.

## Left to the builder

- Component and file names beyond those above, CSS details within `DESIGN.md`.
- The placeholder frames' look.
- Hold and transition lengths in the scroll track.
- The exact frame streaming strategy, within the load order above.
- The small-quad threshold for the full-width panel.
