# Portfolio – Nishant

Personal portfolio and interactive résumé for Nishant, Full-Stack Engineering Leader. It is a single page with measured impact, work experience, projects, skills, and contact details.

## Tech stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router, static export), React 19, TypeScript |
| Styling | Tailwind CSS 3 with CSS variable color tokens |
| Animation | CSS, with one shared `IntersectionObserver` for scroll reveals |
| Icons | React Icons |
| Testing | Jest and React Testing Library, plus Playwright checks on the built site |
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
| `npm run make:resume` | Regenerates `public/resume.pdf` from the site's print layout (run `npm run build` first) |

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
| `config.ts` | Name, role, headline, summary, email, site address, social links, navigation |
| `experience.ts` | Measured results, company, roles, earlier work, education, awards, languages |
| `projects.ts` | Projects, including optional `liveDemo` and `repo` links |
| `skills.ts` | Skill groups |

The [Content Guide](docs/Content-Guide.md) explains how to edit roles, results, and projects.

## Contact

The site has no form. Visitors can use the email link or copy the address with **Copy email**.

## Motion

Blocks below the screen fade in as they're reached, 90 ms apart, and the top of the page eases in on load. Content stays visible if JavaScript fails, and visitors who turn off animation see everything instantly.

## Site address

The site's public address is `siteUrl` in `app/data/config.ts`. Sharing images, `robots.txt`, and `sitemap.xml` all use it. To override it for a build, such as when adding a custom domain, set `NEXT_PUBLIC_SITE_URL`.

## Résumé PDF

"Download résumé" downloads `public/resume.pdf`. `npm run make:resume` generates that file from the built site, using the print styles in `app/globals.css`, so it holds only what the site shows. Run it after any content change, and commit the new file. `npm run check:site` fails if the PDF is missing a current role.

`NishantResume.pdf` is ignored by git because it contains private contact details. Do not place it in `public/`, because anything there is published. `npm run check:site` reads every published PDF and fails on a phone number or the internal project name.

## Deployment

The build fetches fonts from Google Fonts, so the build machine needs internet access. The result is plain static files in `out/`.

Vercel is connected to this repository. Each push to `main` builds a production deployment, and other branches get previews. Recent builds haven't reached `iamnishant14.vercel.app`, as the [deployment guide](docs/Deploy.md) explains. The [deployment guide](docs/Deploy.md) has the settings.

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
