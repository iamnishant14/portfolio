# Portfolio – Nishant Sharma

Personal portfolio and interactive résumé for Nishant Sharma, Technical Team Lead. It is a single page with measured impact, work experience, projects, skills, and contact details.

## Tech stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router, static export), React 19, TypeScript |
| Styling | Tailwind CSS 3 with CSS variable color tokens |
| Animation | Framer Motion and CSS |
| Icons | React Icons |
| Testing | Jest and React Testing Library |
| Linting | ESLint 9 with `eslint-config-next` |

## Prerequisites

- Node.js 20.9 or later
- npm

## Get started

```bash
git clone https://github.com/iamnishant14/portfolio.git
```

```bash
cd portfolio
```

```bash
npm install
```

```bash
npm run dev
```

Then open <http://localhost:3000>.

## Scripts

| Command | What it does |
|---------|--------------|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the static site into `out/` |
| `npm run preview` | Serves `out/` locally (run `npm run build` first) |
| `npm run lint` | Runs ESLint |
| `npm test` | Runs the Jest tests |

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
├── next.config.js     # Static export settings
└── tailwind.config.ts # Theme tokens and fonts
```

## Edit the content

All text lives in `app/data/`:

| File | Content |
|------|---------|
| `config.ts` | Name, role, headline, summary, email, social links, navigation |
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

## Résumé PDF

"Save résumé as PDF" opens the browser's print dialog, and the print styles in `app/globals.css` lay the page out as a light résumé.

`NishantResume.pdf` is ignored by git because it contains private contact details. Do not place it in `public/`, because anything there is published.

## Deployment

The build fetches fonts from Google Fonts, so the build machine needs internet access. The result is plain static files in `out/`.

### Cloudflare Pages (recommended)

1. In the Cloudflare dashboard, create a Pages project and connect this GitHub repository.
2. Choose the **Next.js (Static HTML Export)** framework preset.
3. Set the build command to `npm run build` and the output directory to `out`.
4. Add `NEXT_PUBLIC_FORMSPREE_URL` if you use Formspree, then deploy.

### Vercel

Import the repository at <https://vercel.com>. Vercel detects Next.js and its static export. Check that its plan terms fit your use if the site promotes paid freelance work.

## Documentation

- [Implementation plan](implementation_plan.md): architecture and remaining work
- [Implementation review](doc/implementation_review.md): current status and open items
- [Step tracker](doc/step_tracker.md): milestone progress
- [Planning materials](doc/planning_materials.md): goals and technical decisions

## License

No license has been chosen yet, so default copyright applies. Add a `LICENSE` file if you want others to reuse this code.
