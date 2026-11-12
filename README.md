# Portfolio – Nishant

Personal portfolio for Nishant Sharma, Technical Team Lead. It is a single dark page called **Signal**: a live 3D field of network nodes sits behind the content and changes shape for each section. The sections are the hero, selected work, experience, skills and contact.

The look is documented in [DESIGN.md](DESIGN.md), and the product facts are in [PRODUCT.md](PRODUCT.md). The [Unified Design Plan](docs/design-playbook.md) records the staged process used to build it, written so any app can reuse it.

## Tech stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router, static export), React 19, TypeScript (strict) |
| Styling | Tailwind CSS 4 with colour tokens as CSS variables in `app/globals.css` |
| Typography | Anybody (display), Hanken Grotesk (body) and JetBrains Mono (dates and counts) via `next/font/google` |
| Motion | GSAP with ScrollTrigger, and Lenis smooth scroll. Loaded after hydration in its own chunk |
| 3D | three.js through React Three Fiber, with bloom from `postprocessing`. Loaded when the browser is idle, in its own chunk |
| Icons | Inline SVG in `app/components/icons.tsx` |
| Testing | Jest for content, private-data and 3D geometry tests; Playwright for browser smoke tests |
| Linting | ESLint 9 with `eslint-config-next`, and Prettier |

## Getting Started

### Prerequisites
* **Node.js** ≥ 20.9 (recommended via nvm or the official installer)
* **Git** – to clone the repository and push branches.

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

| Command | What it does |
|---------|--------------|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the static site into `out/` |
| `npm run preview` | Serves `out/` locally (run `npm run build` first) |
| `npm run lint` | Runs ESLint |
| `npm run typecheck` | Runs the TypeScript compiler without writing files (run `npm run build` first, which creates `next-env.d.ts`) |
| `npm test` | Runs the Jest tests. The private-data test also scans `out/` when a build exists |
| `npm run e2e` | Runs the Playwright smoke tests against `out/` at 390, 768 and 1280 px, in both themes and with reduced motion (run `npm run build` first) |
| `npm run format` | Formats every file with Prettier |
| `npm run format:check` | Checks formatting without changing files |

`next start` is not available because the site is a static export.

## Project structure

```
portfolio/
├── app/
│   ├── components/    # Page sections, header, footer, theme switch
│   ├── field/         # The 3D field: scene, shapes, device tiers
│   ├── motion/        # GSAP and Lenis setup, shared scroll state
│   ├── fonts.ts       # Font loading
│   ├── globals.css    # Colour tokens and component classes
│   ├── layout.tsx     # Metadata, theme script, header and footer
│   └── page.tsx       # Home page
├── content/           # All site content (site.ts) and its types
├── __tests__/         # Jest tests
├── e2e/               # Playwright smoke tests
├── doc/               # Planning documents from earlier designs
├── docs/              # How-to guides, the design plan and the rebuild plan
├── public/            # Favicon, share image and résumé PDF
├── scripts/           # PDF text reader used by the tests
├── DESIGN.md          # The look: colour, type, motion, 3D field
├── PRODUCT.md         # Product facts and content rules
└── next.config.ts     # Static export settings
```

## Edit the content

All text lives in `content/site.ts`, typed by `content/types.ts`:

| Export | Content |
|--------|---------|
| `person` | Name, role, hero lines, summary, email, résumé link, site address, social links |
| `employer`, `roles`, `earlierRoles` | Company, each role with its highlights and skills, and earlier work |
| `projects` | Selected work. Each project names the `shape` the 3D field takes beside it |
| `skillGroups` | Skill groups |
| `education`, `languages`, `recognition` | Education, languages and awards |
| `nav` | Header links |

The [Content Guide](docs/Content-Guide.md) explains how to edit roles and projects.

## Contact

The site has no form. Visitors use the email button or the social links.

## Motion and the 3D field

The name animates in on load, and each section title rises as it scrolls into view. The 3D field spins slowly in the hero and morphs into a shape for each section. Phones get a lighter field, and low-end devices get a still glow and never download the 3D code. With `prefers-reduced-motion`, the motion is off and the field holds still. All content is real HTML and shows without JavaScript. [DESIGN.md](DESIGN.md) has every timing and rule.

## Site address

The site's public address is `person.siteUrl` in `content/site.ts`. The metadata, the share image link and the footer use it.

## Résumé PDF

"Résumé" links to `public/resume.pdf`, a 1-page résumé made separately from the site. Update it by hand when the content changes.

`NishantResume.pdf` is ignored by git because it contains private contact details. Do not place it in `public/`, because anything there is published. `npm test` fails if the phone number or that file name appears in the content or in the built site, and it reads the text of `public/resume.pdf` for a phone number.

## Deployment

The build fetches fonts from Google Fonts, so the build machine needs internet access. The result is plain static files in `out/`.

Vercel is connected to this repository. Each push to `main` builds a production deployment, and other branches get previews. Check that `iamnishant14.vercel.app` updated after each merge, because some earlier builds didn't reach it. The [deployment guide](docs/Deploy.md) has the check and the settings.

## Documentation

- [Unified Design Plan](docs/design-playbook.md): the reusable staged process for a design or redesign
- [Design](DESIGN.md) and [Product](PRODUCT.md)
- [Signal rebuild plan](docs/redesign/rebuild-3d-plan.md)
- [Getting Started](docs/Getting-Started.md)
- [Deploy](docs/Deploy.md)
- [FAQ](docs/FAQ.md)
- [Content Guide](docs/Content-Guide.md)
- [Accessibility](docs/Accessibility.md)
- [Contributing](CONTRIBUTING.md)
- [Next steps](docs/Next-Steps.md)

Earlier designs (kept for history):

- [Launch plan](doc/launch_plan.md)
- [Implementation plan](implementation_plan.md)
- [Control Room redesign guide](doc/redesign/control-room.md)
- [Implementation review](doc/implementation_review.md)
- [Step tracker](doc/step_tracker.md)
- [Planning materials](doc/planning_materials.md)

## License

This project, including its content in `content/`, is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.
