# Portfolio – Nishant

Personal portfolio and interactive résumé for Nishant, Technical Team Lead. It is a single page in a monochrome poster style: the name as the headline, a flip ID card, measured results, a milestones reel, experience, selected work, a periodic table of skills, and contact details.

## Tech stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router, static export), React 19, TypeScript |
| Styling | Tailwind CSS 3 with Control Room CSS variable color tokens |
| Typography | Big Shoulders (headings), Instrument Sans (body), and JetBrains Mono (labels) via `next/font/google` |
| Motion | CSS transitions and animations. GSAP ScrollTrigger pins the milestones reel on wide screens, and loads only then |
| Visuals | Canvas-based network visualization, project architecture flows |
| Icons | React Icons |
| Testing | Jest, React Testing Library, `jest-axe`, and Playwright site verification |
| Linting | ESLint 9 with `eslint-config-next` |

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
| `npm test` | Runs the Jest tests, including accessibility checks |
| `npm run check:site` | Checks the built site in a browser: page size, first screen, menu, motion, theme, and printed pages (run `npm run build` first) |
| `npm run make:og` | Regenerates the social sharing image |
| `npm run make:resume` | Replaces `public/resume.pdf` with the site's 3-page print layout (run `npm run build` first). This overwrites the current 1-page résumé |

`next start` is not available because the site is a static export.

## Project structure

```
portfolio/
├── app/
│   ├── components/    # Page sections and shared UI
│   ├── data/          # All site content
│   ├── hooks/         # useTheme
│   ├── types/         # Shared TypeScript types
│   ├── globals.css    # Color tokens, component classes, print styles
│   ├── layout.tsx     # Fonts, metadata, theme script, header and footer
│   ├── not-found.tsx  # 404 page
│   └── page.tsx       # Home page
├── __tests__/         # Jest tests
├── doc/               # Planning, progress, and review documents
├── docs/              # How-to guides
├── public/            # Favicon and social sharing image
├── scripts/           # Browser checks and sharing image generator
├── next.config.js     # Static export settings
└── tailwind.config.ts # Theme tokens and fonts
```

## Edit the content

All text lives in `app/data/`:

| File | Content |
|------|---------|
| `config.ts` | Name, role, hero tagline, lede and stats, optional `portrait` for the ID card, summary, email, site address, social links, navigation |
| `experience.ts` | Measured results, company, roles, earlier work, education, awards, languages, milestones |
| `projects.ts` | Projects, including optional `liveDemo` and `repo` links |
| `skills.ts` | Skill groups, tile symbols, and tile families |

The [Content Guide](docs/Content-Guide.md) explains how to edit roles, results, and projects.

## Contact

The site has no form. Visitors can use the email link or copy the address with **Copy email**.

## Motion

Blocks below the screen reveal as they're reached (300 ms fade, 400 ms transform), and the hero network runs calmly above. Animations respect `prefers-reduced-motion` and are stopped automatically off-screen. Static HTML holds all content so nothing is hidden without JavaScript.

## Site address

The site's public address is `siteUrl` in `app/data/config.ts`. Sharing images, `robots.txt`, and `sitemap.xml` all use it. To override it for a build, such as when adding a custom domain, set `NEXT_PUBLIC_SITE_URL`.

## Résumé PDF

"Download résumé" downloads `public/resume.pdf` as `Nishant_Sharma_Resume.pdf`. That file is a 1-page résumé made separately from the site, so update it by hand when the content changes. `npm run check:site` fails if it's missing one of the roles listed in the script, and that list also needs updating by hand.

The print stylesheet in `app/globals.css` formats the page into a 3-page A4 document. `npm run make:resume` writes that layout over `public/resume.pdf`, so run it only to replace the 1-page version.

`NishantResume.pdf` is ignored by git because it contains private contact details. Do not place it in `public/`, because anything there is published. `npm run check:site` reads the text and links of every published PDF, and fails on a phone number.

## Deployment

The build fetches fonts from Google Fonts, so the build machine needs internet access. The result is plain static files in `out/`.

Vercel is connected to this repository. Each push to `main` builds a production deployment, and other branches get previews. Check that `iamnishant14.vercel.app` updated after each merge, because some earlier builds didn't reach it. The [deployment guide](docs/Deploy.md) has the check and the settings.

## Documentation

- [Getting Started](docs/Getting-Started.md)
- [Deploy](docs/Deploy.md)
- [FAQ](docs/FAQ.md)
- [Content Guide](docs/Content-Guide.md)
- [Accessibility](docs/Accessibility.md)
- [Contributing](CONTRIBUTING.md)
- [Next steps](docs/Next-Steps.md)
- [Launch plan](doc/launch_plan.md)
- [Implementation plan](implementation_plan.md)
- [Control Room redesign guide](doc/redesign/control-room.md)
- [Implementation review](doc/implementation_review.md)
- [Step tracker](doc/step_tracker.md)
- [Planning materials](doc/planning_materials.md)

## License

This project, including its content in `app/data/`, is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.
