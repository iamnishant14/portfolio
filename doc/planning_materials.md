# Portfolio Website Planning Materials

## 1. Goal Definition & Feature List

### Primary Objectives
- **Freelancing Showcase**: Demonstrate technical skills and past work for potential clients
- **Job-Ready Résumé**: Present qualifications in an engaging, interactive format
- **Personal Brand**: Establish professional online presence with consistent messaging

### Key Features
| Purpose | Primary Feature | Secondary / Optional Features |
|---------|-----------------|--------------------------------|
| **Freelancing showcase** | Project portfolio gallery (Masonry grid, case-study cards) | Filter by tech, client logos, live demo links |
| **Job-ready résumé** | Interactive résumé section + downloadable PDF | Skill-tags, endorsements, work-timeline |
| **Personal brand** | Short bio, mission statement | Blog / knowledge share (MDX) |
| **SEO & Social** | Open Graph / Twitter cards, sitemap, robots.txt |
| **Analytics** | Plausible (privacy-friendly) or Google Analytics | Event tracking for downloads & form submissions |
| **Accessibility** | WCAG 2.1 AA compliance: semantic HTML, aria-labels, focus order |

## 2. Suggested Tech Stack

| Layer | Tech | Rationale |
|-------|------|-----------|
| **Framework** | React 18 (Vite) + TypeScript | Fast dev server, type safety |
| **Styling** | Tailwind CSS + Headless UI | Utility-first CSS, accessible primitives |
| **Routing** | React Router v6 | Declarative routing, nested routes |
| **State** | Zustand (or React Context) | Tiny global store for theme, analytics state |
| **Content** | MDX + Contentlayer | Static content, editor support, type-safe schema |
| **SEO** | react-helmet-async | Dynamic meta tags & structured data |
| **Analytics** | Plausible (or Google Analytics) | Lightweight & privacy-respecting |
| **Deployment** | Vercel | CI/CD, preview URLs, Edge Functions |
| **CI / Testing** | GitHub Actions (lint, test, build), Vitest (unit) + Cypress (E2E) |
| **Version Control** | GitHub | Collaboration, issue tracking |

## 3. Architecture & Folder Structure

```
portfolio/
├─ public/                  # Static assets: favicons, robots.txt, sitemap.xml
├─ src/
│  ├─ components/          # Reusable UI elements (Header, Footer, Card, Button, etc.)
│  ├─ pages/               # Route-specific components
│  │  ├─ index.tsx
│  │  ├─ about.tsx
│  │  ├─ projects.tsx
│  │  ├─ blog.tsx
│  │  └─ contact.tsx
│  ├─ data/                # Markdown / MDX files or API fixtures
│  ├─ hooks/               # Custom hooks (useAnalytics, useTheme, useContent)
│  ├─ lib/                 # Utility functions, API wrappers, type-helpers
│  ├─ routes/              # Route definitions (index, nested routes)
│  ├─ styles/              # Tailwind config, global CSS, dark-mode styles
│  └─ types/                # Shared TypeScript interfaces/types
├─ scripts/                 # Helper scripts (generate-sitemap, build-docs)
├─ .gitignore
├─ vite.config.ts
├─ tailwind.config.ts
├─ postcss.config.cjs
├─ tsconfig.json
└─ README.md
```

## 4. Roadmap & Milestones

| # | Milestone | Owner | Start | Due | Status | Notes |
|---|-----------|-------|-------|-----|--------|-------|
| 1 | Project Scaffold | dev | 2026-10-02 | 2026-10-02 | ✅ | Vite + TS, Tailwind, Router, Husky pre-commit |
| 2 | Routing & Layout | dev | 2026-10-04 | 2026-10-04 | ✅ | BrowserRouter + Persisted layout |
| 3 | Content Layer | dev | 2026-10-06 | 2026-10-06 | ✅ | Contentlayer schema + MDX sample |
| 4 | Projects Page | dev | 2026-10-08 | 2026-10-08 | ⏳ | Masonry grid, filter, connect data |
| 5 | Blog | dev | 2026-10-10 | 2026-10-10 | ⏳ | MDX blog rendering, pagination |
| 6 | Contact Form | dev | 2026-10-12 | 2026-10-12 | ⏳ | Formspree integration, validation |
| 7 | Polish & SEO | dev | 2026-10-14 | 2026-10-14 | ⏳ | Accessibility audit, meta tags |
| 8 | Deploy | dev | 2026-10-15 | 2026-10-15 | ⏳ | Vercel config, preview envs |
| 9 | Final QA | qa | 2026-10-17 | 2026-10-17 | ⏳ | UX review, performance | 

## 5. Next Steps
1. Commit scaffolded repo to GitHub.
2. Push `main` to trigger Vercel preview.
3. Start implementing Header & Hero section.
4. Create first project card (static) as demo.
5. Schedule weekly syncs to review progress.

---
*This plan is living. Update as tasks move or scope changes.*
 86 |
 87 | ## 6. Deployment & Hosting
 88 | The portfolio will be deployed using **Cloudflare Pages** or **Vercel**, both free for static sites.
 89 | 
 90 | **Cloudflare Pages**
 91 | - Connect the GitHub repo via the Cloudflare dashboard.
 92 | - Select **Vite** as the framework preset.
 93 | - Set the build command to `npm run build` and output directory to `dist`.
 94 | - Deploy and add a custom domain if desired.
 95 | 
 96 | **Vercel**
 97 | - Push to GitHub.
 98 | - Import the repo on Vercel.
 99 | - Vercel automatically detects Vite and deploys.
100 | 
101 | ## 7. Costs & Sustainability
102 | All components used have free tiers sufficient for a personal portfolio:
103 | - GitHub (repo, Actions): Free
104 | - Cloudflare Pages / Vercel: Free forever for static sites
105 | - Formspree (contact form): Free tier (50 messages/month)
106 | - Custom domain: User‑provided (optional)
107 | Total monthly cost: **$0**
108 | 
109 | *This plan ensures a fully functional, publicly‑available portfolio with no recurring costs.*
