# Portfolio – Nishant

Personal portfolio for Nishant Sharma, Technical Team Lead. It is one dark page called **Nishant's Room**. Scrolling moves a fixed camera through pre-rendered Blender frames of a room, and HTML overlays sit on the objects in each frame. Each object holds one part of the story: the couch (name and title), the TV (experience as sitcom seasons), the desk monitor (projects as Kafka messages), the whiteboard (skills) and the door with a badminton racket (contact). A game controller in the corner jumps between them.

The look is documented in [DESIGN.md](DESIGN.md), and the product facts are in [PRODUCT.md](PRODUCT.md). The [room plan](docs/redesign/room-plan.md) records the tasks and decisions. The [Unified Design Plan](docs/design-playbook.md) records the staged process used to build it, written so any app can reuse it.

## Tech stack

| Layer      | Technology                                                                                                                                                        |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework  | Next.js 16 (App Router, static export), React 19, TypeScript (strict)                                                                                             |
| Styling    | Tailwind CSS 4 with colour tokens as CSS variables in `app/globals.css`                                                                                           |
| Typography | Anybody (display), Hanken Grotesk (body) and JetBrains Mono (dates and counts) via `next/font/google`                                                             |
| Motion     | GSAP with ScrollTrigger, which scrubs the frames, and Lenis smooth scroll. Loaded after hydration in its own chunk                                                |
| Room       | WebP frames drawn on a canvas. Rendered with Blender (Cycles) and encoded by `scripts/room`                                                                       |
| Live room  | three.js through React Three Fiber, drawing a baked GLB (KTX2 textures, meshopt). Loaded when the browser is idle, only on `high`-tier landscape devices           |
| Icons      | Inline SVG in `app/components/icons.tsx`                                                                                                                          |
| Testing    | Jest for content, private data and room math; Python `unittest` for the Blender scripts; Playwright for the built site, including the live room in software WebGL |
| Linting    | ESLint 9 with `eslint-config-next`, and Prettier                                                                                                                  |

## Getting Started

### Prerequisites

- **Node.js** ≥ 20.9 (recommended via nvm or the official installer)
- **Git** – to clone the repository and push branches.
- **Python 3** – only for `npm run test:py`.
- **Blender** 4.2 or newer and `toktx` (install the KTX-Software .pkg from github.com/KhronosGroup/KTX-Software/releases) – only to render frames or export the live room.

### Setup

```bash
git clone https://github.com/iamnishant14/portfolio.git
cd portfolio
npm ci
```

### Run the development server

```bash
npm run dev
```

Open your browser at `http://localhost:3000`.

## Scripts

| Command                        | What it does                                                                                                                                         |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`                  | Starts the development server                                                                                                                        |
| `npm run build`                | Builds the static site into `out/`                                                                                                                   |
| `npm run preview`              | Serves `out/` locally (run `npm run build` first)                                                                                                    |
| `npm run lint`                 | Runs ESLint                                                                                                                                          |
| `npm run typecheck`            | Runs the TypeScript compiler without writing files (run `npm run build` first, which creates `next-env.d.ts`)                                        |
| `npm test`                     | Runs the Jest tests. The private-data test also scans `out/` when a build exists                                                                     |
| `npm run test:py`              | Runs the Python tests for the Blender scripts in `scripts/room`                                                                                      |
| `npm run e2e`                  | Runs the Playwright tests against `out/` at 390, 768 and 1280 px in both themes, plus the live room at 1280 px (run `npm run build` first)           |
| `npm run budget:live`          | Checks that the live-room chunk is at most 350 KB gzip and that no 3D code loads with the first page (run `npm run build` first)                      |
| `npm run frames:encode`        | Encodes Blender renders into WebP frames and `manifest.json` in `public/room`                                                                        |
| `npm run frames:placeholder`   | Restores numbered placeholder frames, for work without renders                                                                                       |
| `npm run room:glb`             | Compresses the Blender export into `public/room/room.glb` and fails if the file is over 8 MB                                                         |
| `npm run room:placeholder-glb` | Writes a placeholder `room.glb` that stands in until the real export                                                                                 |
| `npm run format`               | Formats every file with Prettier                                                                                                                     |
| `npm run format:check`         | Checks formatting without changing files                                                                                                             |

`next start` is not available because the site is a static export. CI runs lint, typecheck, the tests, the build, `budget:live` and `e2e`.

## Project structure

```
portfolio/
├── app/
│   ├── components/    # Plain version sections, footer, theme switch, motion setup
│   ├── room/          # The room: frame player, overlays, controller, stations
│   │   ├── stations/  # Couch, TV, monitor, whiteboard and door overlays
│   │   └── live/      # The live 3D room (v2)
│   ├── motion/        # GSAP and Lenis setup, shared scroll state
│   ├── fonts.ts       # Font loading
│   ├── globals.css    # Colour tokens and component classes
│   ├── layout.tsx     # Metadata and theme script
│   └── page.tsx       # Home page
├── content/           # All site content (site.ts) and its types
├── lib/               # Pure, tested room logic: stations, frames, overlays, tiers, skill graph
├── __tests__/         # Jest tests
├── e2e/               # Playwright tests
├── docs/              # How-to guides, the design plan and the room plan
├── public/            # Favicon, share image, résumé PDF, room frames and GLB, Basis transcoder
├── scripts/           # Room render and encode pipeline, placeholders, budget check, PDF text reader
├── DESIGN.md          # The look: colour, type, motion, room and live room
├── PRODUCT.md         # Product facts and content rules
└── next.config.ts     # Static export settings
```

## Edit the content

All text lives in `content/site.ts`, typed by `content/types.ts`. The room derives its seasons, messages and skills graph from it.

| Export                                  | Content                                                                                   |
| --------------------------------------- | ----------------------------------------------------------------------------------------- |
| `person`                                | Name, role, employer, lede, summary, email, résumé link, site address, social links       |
| `employer`, `roles`, `earlierRoles`     | Company, each role with its highlights and skills, and earlier work. Roles are TV seasons |
| `projects`                              | Selected work. Each project is a message on the desk monitor                              |
| `skillGroups`                           | Skill groups, listed on the whiteboard                                                    |
| `education`, `languages`, `recognition` | Education, languages and awards                                                           |

The [Content Guide](docs/Content-Guide.md) explains how to edit roles and projects.

## The room

**Frames (v1).** Nishant builds the room by hand in Blender from free assets: Poly Haven and ambientCG (CC0), and Sketchfab CC-BY only when needed, credited in the footer. `scripts/room` renders 97 frames along one camera path, in a landscape set and a portrait set for phones, then encodes them to WebP. Frames near the couch load first; the rest stream in. ScrollTrigger maps scroll to a frame, and each station's overlay follows its projected quad. [scripts/room/README.md](scripts/room/README.md) has the scene contract and every command.

**Live room (v2).** On `high`-tier landscape devices, the page loads a baked GLB of the same room when the browser is idle. At the next station hold it crossfades in over the frames, and scroll then drives the camera. The TV, monitor and whiteboard draw live content, and the whiteboard becomes a skills graph. Phones, portrait screens and the `low` and `off` tiers keep the frames and never download 3D code. `?live=1` forces live mode unless the tier is `off`; `?live=0` blocks it. If loading fails, the page logs one warning and stays on frames.

**Controller.** △ Experience, ○ Projects, □ Skills and ✕ Contact jump to their station; Options downloads the résumé. Keys 1 to 4 do the same.

**Access.** All content is also real HTML. The `#plain` section below the room repeats every fact, and "Skip to plain version" leads there. The frames canvas and the WebGL layer are hidden from assistive technology. With `prefers-reduced-motion`, scroll does not scrub, and jumps go straight to each station's still frame. [DESIGN.md](DESIGN.md) has every timing and rule.

## Contact

The site has no form. Visitors hit the shuttle by the door to email, or use the LinkedIn and GitHub links beside it.

## Site address

The site's public address is `person.siteUrl` in `content/site.ts`. The metadata, the share image link and the footer use it.

## Résumé PDF

The résumé link and the controller's Options button point to `public/resume.pdf`, a 1-page résumé made separately from the site. Update it by hand when the content changes.

Never place a résumé with private contact details in `public/`, because anything there is published. `npm test` fails if a phone number appears in the content, in the built site or in the text of `public/resume.pdf`.

## Deployment

The build fetches fonts from Google Fonts, so the build machine needs internet access. The result is plain static files in `out/`.

Vercel is connected to this repository. Each push to `main` builds a production deployment, and other branches get previews. Check that `iamnishant14.vercel.app` updated after each merge, because some earlier builds didn't reach it. The [deployment guide](docs/Deploy.md) has the check and the settings.

## Documentation

- [Unified Design Plan](docs/design-playbook.md): the reusable staged process for a design or redesign
- [Design](DESIGN.md) and [Product](PRODUCT.md)
- [Room plan](docs/redesign/room-plan.md)
- [Room frames and live export](scripts/room/README.md)
- [Getting Started](docs/Getting-Started.md)
- [Deploy](docs/Deploy.md)
- [FAQ](docs/FAQ.md)
- [Content Guide](docs/Content-Guide.md)
- [Accessibility](docs/Accessibility.md)
- [Contributing](CONTRIBUTING.md)
- [Next steps](docs/Next-Steps.md)

## License

This project, including its content in `content/`, is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.
