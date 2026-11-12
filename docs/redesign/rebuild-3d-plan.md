# Portfolio Rebuild Plan: 3D and Motion

Drafted 2026-11-12. This plan replaces the site with a new build. It reuses no existing components, styles, hooks or tests. If approved, it replaces `overhaul-plan.md` in this folder.

**Status (2026-11-12):** built and live. It merged as pull request 15. The cursor ring from step 5 was removed afterwards in pull request 16. The reusable version of this process is the [Unified Design Plan](../design-playbook.md).

## What carries over

Only content and assets carry over, not code:

- Facts from the résumé and `app/data/*.ts`: roles, dates, projects, skills. These get retyped into one new content file.
- `public/resume.pdf`, `public/favicon.svg`. The OG image gets remade to match the new look.
- The Vercel project and the `iamnishant14.vercel.app` URL.
- Content rules: no invented figures, no phone number, never publish `NishantResume.pdf`.

## Concept: "Signal"

Nishant's work runs from network engineering to full-stack AI tools. The 3D centrepiece is a **field of network nodes**: a few thousand glowing points joined by faint links. The field changes shape as the visitor scrolls.

- **Hero.** The nodes form a slowly turning sphere that leans toward the cursor. Pulses travel along the links. The name sits in front in huge kinetic type that splits into letters and settles in on load.
- **Work.** At each project, the field morphs into that project's shape:
  - AI Desk: three stacked planes (image, audio, video)
  - Blast Radius: rings spreading out from one node
  - Capacity Management: a bar landscape
  - Network Infrastructure: a server rack lattice
  - Feed K: a keyboard grid
- **Experience.** The nodes stretch into a timeline line, with one lit node for each role.
- **Contact.** The field gathers into one bright point behind the email button.

There is one canvas for the whole page, fixed behind the content. The 3D has a job: it shows "networks to products" without words. It does not float around as decoration.

### Visual direction

- Dark first, near-black (`#0B0B0F` range) with one electric accent (cyan-to-violet). Light theme second.
- Display font: a wide grotesk (Clash Display, Space Grotesk or similar, free licence). Body: Inter or Geist. Mono for labels and dates.
- Layout: big type, glass cards with a thin border and backdrop blur over the 3D, and a bento grid for skills.
- Trend references to check before building: Httpster and Land-book "portfolio" and "3D" tags, Awwwards-style dev portfolios.

## Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 16, static export, App Router | Keeps the Vercel setup. Read `node_modules/next/dist/docs/` first (AGENTS.md) |
| Styling | Tailwind CSS 4 + CSS variables | Fresh start, tokens from DESIGN.md |
| 3D | three + @react-three/fiber + @react-three/drei | React app with a custom scene. Spline gives less control and a heavier runtime |
| Shaders | Custom GLSL points/lines material, @react-three/postprocessing bloom | The glow look. Bloom only on desktop |
| DOM motion | GSAP + ScrollTrigger + SplitText | One DOM animation library. Drives the scroll timeline that the 3D reads from |
| Smooth scroll | Lenis | Smooth, synced scroll for ScrollTrigger. Off for reduced motion |
| Icons | lucide-react or simple-icons for tech logos | Tree-shaken |

## Resources from `choosing-ui-resources`

- **Picked:**
  - GSAP and SplitText for the hero name and section reveals.
  - Realtime Colors for the palette and fonts, exported as CSS variables.
  - getdesign.md as a starting point for `DESIGN.md`.
  - Uiverse for button and toggle micro-interactions, rewritten in Tailwind.
  - Httpster, Land-book and Component Gallery for references and accessible patterns.
  - Haikei for the static SVG fallback background.
- **Read for ideas only:**
  - React Bits (text and cursor effects)
  - Aceternity UI and Magic UI (bento grid, spotlight cards)
- **Skipped:**
  - Motion and Motion Primitives: a second DOM animation library on top of GSAP.
  - Spline: R3F gives more control for the morphing field.
  - 3dicons and unDraw: they clash with the glow style.
  - mapcn: heavy, and there is no map need.
  - Mobbin and Refero: need sign-in.

## Performance and fallbacks

- **Budgets.** Page JS before 3D: 120 KB gzip at most. The 3D chunk loads separately after first paint, 260 KB gzip at most. LCP under 2.5 s on mobile 4G. Points: 4,000 on desktop, 1,500 on phones.
- **Loading.** The 3D loads with `next/dynamic` (`ssr: false`) after the page is interactive. Until then, a still render of the hero field shows (a WebP made from the scene).
- **Fallbacks.** These cases get the still image and plain CSS reveals, no WebGL:
  - `prefers-reduced-motion`
  - no WebGL2
  - `navigator.connection.saveData`
  - 4 CPU cores or fewer on a phone

  The page must read fully without JavaScript.
- **Runtime.** Device pixel ratio capped at 1.5. The render loop pauses when the tab is hidden or the canvas is off screen. No bloom on phones. Aim for 60 fps on desktop and 30 fps or more on a mid-range phone.
- **Accessibility.** The canvas is `aria-hidden`. All content is real HTML on top. Visible focus, WCAG AA contrast on glass cards, and Lenis off when the keyboard moves focus.

## Steps

1. **Direction sign-off.** Make a one-screen hero mock (still image plus palette and fonts) and get approval before building. Write `DESIGN.md` with tokens, type scale, spacing, motion timings and the content rules.
2. **Fresh scaffold.** New branch `rebuild/signal` from `main`. Remove the old `app/`, `__tests__/` and `scripts/` in one commit. Create the new Next.js 16 app, Tailwind 4, ESLint, TypeScript strict. Keep `public/` assets only.
3. **Content layer.** One typed `content/site.ts` with every fact traced to the résumé. Add a test that fails if the phone number or `NishantResume.pdf` appears in the build.
4. **Static page.** All sections in plain HTML and CSS, with no motion and no 3D:
   - Hero
   - Selected work (5 projects)
   - Experience timeline
   - Skills bento
   - Contact
   - Footer

   It must look finished at 375, 768 and 1280 px in both themes.
5. **Motion layer.**
   - Lenis, plus a GSAP master ScrollTrigger timeline.
   - SplitText name intro, line-by-line text reveals and pinned work sections.
   - Magnetic buttons and a custom cursor ring on desktop only.
   - Every effect checks reduced motion.
6. **3D layer.**
   - Points-and-links field with a custom shader, plus cursor attraction.
   - Morph targets for each section, driven by scroll progress from step 5.
   - Bloom on desktop, a quality tier per device, the still fallback and pause when hidden.
7. **Polish.**
   - Page-load sequence under 1.2 s.
   - Hover states and the theme switch.
   - New OG image, favicon check and meta tags.
8. **Checks.**
   - `tsc`, ESLint, Jest unit tests for the content and fallback logic.
   - Playwright smoke test at 3 widths, in both themes and with reduced motion.
   - Lighthouse at 90 or higher for performance on mobile, 100 for accessibility.
   - Bundle sizes within budget.
   - FPS spot check in the browser.
9. **Ship.**
   - Vercel preview from `rebuild/signal`, reviewed by Nishant.
   - Merge to `main` only on approval.
   - Confirm that `iamnishant14.vercel.app` moved to the new build (see `docs/Deploy.md`).

## Decisions (2026-11-12)

- Concept: the "Signal" node field. Approved.
- Palette: dark first with a cyan-to-violet accent. The light theme comes second.
- Hero: 3D only, no portrait photo.
- The work-chapters changes get committed on `overhaul/work-chapters` so nothing is lost. The rebuild starts on its own branch.
