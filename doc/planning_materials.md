# Portfolio Website Planning Materials

Last updated 2026-11-02. See the [implementation plan](../implementation_plan.md) for architecture and remaining work.

## 1. Goals and features

### Primary objectives

- **Freelancing showcase:** demonstrate technical skills and past work for potential clients
- **Job-ready résumé:** present qualifications in an engaging, interactive format
- **Personal brand:** establish a professional online presence with consistent messaging

### Features

| Purpose | Feature | Status |
|---------|---------|--------|
| Freelancing showcase | Project cards | Done, needs links and images |
| Freelancing showcase | Case studies, project filtering, client logos | After launch |
| Job-ready résumé | Experience timeline, measured impact, skills, PDF export | Done |
| Personal brand | Headline and summary | Done |
| Personal brand | Blog | After launch |
| SEO and social | Page metadata, Open Graph and Twitter tags | Done |
| SEO and social | Sharing image, sitemap, `robots.txt` | Needs a domain |
| Analytics | Résumé save and form submission tracking | After launch |
| Accessibility | Semantic HTML, form labels, skip link, focus styles, reduced motion | Done, audit pending |

## 2. Tech stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | Next.js 16 with static export, React 19, TypeScript | Pre-rendered pages, type safety, free hosting |
| Styling | Tailwind CSS | Fast to build with, and works well with theme tokens |
| Routing | Next.js App Router | Built in |
| State | React state and `useSyncExternalStore` for the theme | No global store is needed |
| Content | TypeScript data files, with `@next/mdx` when the blog ships | Simple and type-checked |
| SEO | Next.js Metadata API | Built in |
| Analytics | To be chosen, with a privacy-friendly option preferred | Must fit the budget below |
| Deployment | Cloudflare Pages | Free static hosting |
| Testing | Jest and React Testing Library | Installed and configured |
| CI | GitHub Actions | Not added yet |

### Replaced from the original plan

| Original | Replacement | Reason |
|----------|-------------|--------|
| Vite and React Router | Next.js App Router | Pre-rendering for SEO, and the code had already moved |
| `react-helmet-async` | Metadata API | Built into Next.js |
| Contentlayer | Data files, later `@next/mdx` | Last published in June 2023, and its Vite plugin isn't on npm |
| Vitest and Cypress | Jest | One runner is enough for now |
| Radial skill charts | Grouped skills | Self-rated percentages are not evidence of skill |
| Zustand, Headless UI, React Query | Removed | Not needed for a static page |

## 3. Folder structure

```
portfolio/
├── app/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── types/
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── __tests__/
├── doc/
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## 4. Roadmap

See the [step tracker](step_tracker.md) for progress.

## 5. Deployment and hosting

Cloudflare Pages is the default. Use the **Next.js (Static HTML Export)** preset, with `npm run build` as the build command and `out` as the output directory. The [README](../README.md#deployment) has the full steps.

Vercel also works. Its free Hobby plan is, as far as I recall, for non-commercial use, so confirm its terms if the site promotes freelance work.

## 6. Costs

| Item | Cost |
|------|------|
| GitHub repository and Actions | Free for this size of project |
| Cloudflare Pages | Free tier |
| Formspree | Free tier, about 50 messages a month (confirm the current limit) |
| Analytics | Free option to be chosen; Plausible's hosted plan is paid |
| Custom domain | Optional, paid separately |

Apart from an optional domain, the target monthly cost is **$0**. Prices and limits should be checked against each provider's site before launch.
