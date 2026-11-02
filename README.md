# Portfolio – Nishant

Personal portfolio and interactive résumé for Nishant, Technical Team Lead. It is a single page with measured impact, work experience, projects, skills, and contact details.

## Tech stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router, static export), React 19, TypeScript |
| Styling | Tailwind CSS 3 with CSS variable color tokens |
| Animation | Framer Motion and CSS |
| Icons | React Icons |
| Testing | Jest and React Testing Library |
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
├── next.config.js     # Static export settings
└── tailwind.config.ts # Theme tokens and fonts
```

## Edit the content

All text lives in `app/data/`:

| File | Content |
|------|---------|
| `config.ts` | Name, role, headline, summary, email, site address, social links, navigation |
| `experience.ts` | Impact metrics, company, roles, education, languages |
| `projects.ts` | Projects, including optional `liveDemo` and `repo` links |
| `skills.ts` | Skill groups |

The impact bars use `remaining`, the percentage of the original value left after the improvement. For example, a 60% reduction has `remaining: 40`.

## Contact form

The form sends through [Formspree](https://formspree.io) when `NEXT_PUBLIC_FORMSPREE_URL` is set. Without it, submitting opens the visitor's email app with the message filled in.

To set it locally, copy the example file and add your form URL:

```bash
cp .env.example .env.local
```

Set the same variable on your hosting provider. It is read at build time, so rebuild after changing it.

## Site address

The site's public address is `siteUrl` in `app/data/config.ts`. Sharing images, `robots.txt`, and `sitemap.xml` all use it. To override it for a build, such as when adding a custom domain, set `NEXT_PUBLIC_SITE_URL`.

## Résumé PDF

"Save résumé as PDF" opens the browser's print dialog, and the print styles in `app/globals.css` lay the page out as a light résumé.

`NishantResume.pdf` is ignored by git because it contains private contact details. Do not place it in `public/`, because anything there is published.

## Deployment

The build fetches fonts from Google Fonts, so the build machine needs internet access. The result is plain static files in `out/`.

### Cloudflare Pages (recommended)

1. In the Cloudflare dashboard, create a Pages project and connect this GitHub repository.
2. Choose the **Next.js (Static HTML Export)** framework preset.
3. Set the build command to `npm run build` and the output directory to `out`.
4. Name the project `nishant` to get `nishant.pages.dev`. If you get a different address, update `siteUrl` in `app/data/config.ts`.
5. Add `NEXT_PUBLIC_FORMSPREE_URL` if you use Formspree, then deploy.

### Vercel

Import the repository at <https://vercel.com>. Vercel detects Next.js and its static export. Check that its plan terms fit your use if the site promotes paid freelance work.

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
- [Implementation review](doc/implementation_review.md)
- [Step tracker](doc/step_tracker.md)
- [Planning materials](doc/planning_materials.md)

## License

This project, including its content in `app/data/`, is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.
