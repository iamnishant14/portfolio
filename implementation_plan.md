# Implementation Plan

## Overview
This plan details the construction of a **Vite‑React‑TS portfolio website** that showcases a full‑stack developer’s skills, projects, and UX‑centric design. The site will use **Tailwind CSS** with a **dark theme and teal accents**, feature **radial skill charts**, and integrate **Framer Motion** for smooth animations. Content will be sourced through **Contentlayer/MDX** for a flexible, type‑safe content layer, and **react‑helmet‑async** will handle dynamic SEO metadata.

The overall approach follows a feature‑driven architecture, separating concerns into *components*, *pages*, *data*, *hooks*, *lib*, *routes*, *styles*, and *types*. Tests will be written with **Vitest** and **React Testing Library**. CI/CD is set up via GitHub Actions, and the site will be deployed to Vercel for free hosting.

## Types
Define a set of TypeScript interfaces that model the core data entities. These are placed in `src/types/index.ts`.

```ts
export interface Skill {
  id: string;
  name: string;
  proficiency: number; // 0–100
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string; // path or URL
  liveDemo?: string;
  repo?: string;
  techStack: string[];
  featured?: boolean;
}

export interface SiteConfig {
  name: string;
  bio: string;
  social: Record<string, string>; // name → url
}
```

## Files
### New files
| Path | Purpose |
|------|---------|
| `src/types/index.ts` | Core interfaces (see above). |
| `src/data/config.ts` | Static site configuration (name, bio, socials). |
| `src/data/skills.ts` | Array of `Skill` objects. |
| `src/data/projects.ts` | Array of `Project` objects. |
| `src/components/Layout.tsx` | Layout wrapper with Header, Footer, and `Outlet`. |
| `src/components/Header.tsx` | Navigation bar with dark‑mode toggle. |
| `src/components/Footer.tsx` | Footer with contact links. |
| `src/components/SkillChart.tsx` | Radial chart component using `recharts` (or `chart.js`). |
| `src/components/ProjectCard.tsx` | Card component for project items. |
| `src/components/Section.tsx` | Reusable section wrapper with title and optional subtitle. |
| `src/pages/Home.tsx` | Hero section with animated tagline. |
| `src/pages/About.tsx` | Personal bio and skills showcase. |
| `src/pages/Projects.tsx` | Masonry grid of `ProjectCard`. |
| `src/pages/Blog.tsx` | MDX blog page (stub – to be populated by Contentlayer). |
| `src/pages/Contact.tsx` | Contact form using Formspree or custom endpoint. |
| `src/routes/AppRoutes.tsx` | React Router v6 route definitions. |
| `src/hooks/useTheme.ts` | Hook for dark‑mode persistence (localStorage). |
| `src/hooks/useScrollAnimation.ts` | Hook that returns intersection observer data for Framer Motion animations. |
| `src/lib/utils.ts` | Helper functions (e.g., `formatDate`, `sanitizeURL`). |
| `src/styles/global.css` | Tailwind base imports and global overrides. |
| `tailwind.config.ts` | Tailwind configuration with dark mode, custom teal palette, and content paths. |
| `postcss.config.cjs` | PostCSS pipeline for Tailwind + Autoprefixer. |
| `src/App.tsx` | Root component rendering `<Router>` and `<AppRoutes>`. |
| `src/main.tsx` | Entry point, rendering `<App>` into the root element. |

### Existing files to modify
| Path | Change |
|------|--------|
| `package.json` | Add dependencies (Tailwind, autoprefixer, postcss, recharts, react‑helmet‑async, @tanstack/react-query, contentlayer, mdx, framer-motion, types, vitest, @testing-library/react). |
| `vite.config.ts` | Ensure `@vitejs/plugin-react` is loaded; add `@contentlayer/vite` plugin. |
| `tsconfig.json` | Extend `include` to `src/**/*`. |
| `README.md` | Update usage instructions to include Contentlayer commands (`npx contentlayer dev` / `contentlayer build`). |

## Functions
* `useSkillChart(proficiency: number)`: Returns data structure suitable for the radial chart.
* `fetchProjects()`: Async function that loads project data (from static file or Contentlayer). |

## Classes
None required; component functions and hooks will handle logic.

## Dependencies
| Package | Version | Purpose |
|---------|---------|---------|
| `react` | ^18.2.0 | Core library |
| `react-dom` | ^18.2.0 | Rendering |
| `react-router-dom` | ^6.23.0 | Routing |
| `@tanstack/react-query` | ^5.0.0 | Data fetching & caching |
| `tailwindcss` | ^3.3.0 | Utility‑first CSS |
| `autoprefixer` | ^10.4.0 | PostCSS plugin |
| `postcss` | ^8.4.0 | PostCSS pipeline |
| `@vitejs/plugin-react` | ^4.0.0 | Vite React support |
| `vite` | ^5.0.0 | Build tool |
| `framer-motion` | ^10.12.0 | Animation library |
| `react-helmet-async` | ^1.3.0 | SEO metadata |
| `contentlayer` | ^0.3.0 | Static content source |
| `@mdx-js/mdx` | ^2.1.0 | MDX support |
| `recharts` | ^2.7.0 | Radial skill charts |
| `vitest` | ^1.0.0 | Unit testing |
| `@testing-library/react` | ^14.0.0 | Test utilities |
| `@testing-library/jest-dom` | ^6.0.0 | Jest matchers |

## Testing
* **Component tests** for `Layout`, `Header`, `SkillChart`, and `ProjectCard`. |
* **Integration tests** for routing (Home → Projects → Project detail). |
* **Accessibility tests** using `jest-axe` or `@testing-library/jest-dom` assertions. |
* Run tests via `npm test` (Vitest). |

## Implementation Order
1. **Project scaffolding** – Ensure `src/` exists, create `README.md` and basic `index.html` placeholder. |
2. **Configure build** – Install Vite plugins, add `tailwind.config.ts`, `postcss.config.cjs`. |
3. **Set up Tailwind** – Add base, components, and utilities imports; enable dark mode and teal palette. |
4. **Add core types** – `src/types/index.ts`. |
5. **Create global styles** – `src/styles/global.css` and import in `main.tsx`. |
6. **Implement Layout & Routing** – `Layout.tsx`, `AppRoutes.tsx`, `App.tsx`, `main.tsx`. |
7. **Build page skeletons** – `Home.tsx`, `About.tsx`, `Projects.tsx`, `Blog.tsx`, `Contact.tsx`. |
8. **Add data layer** – `config.ts`, `skills.ts`, `projects.ts`; later replace with Contentlayer. |
9. **Implement components** – `Header`, `Footer`, `Section`, `SkillChart`, `ProjectCard`. |
10. **Hook integration** – `useTheme`, `useScrollAnimation`. |
11. **Add Framer Motion** – animate hero, skill chart, project cards. |
12. **SEO** – `react-helmet-async` in each page. |
13. **Testing** – write unit & integration tests. |
14. **CI/CD** – add GitHub Actions workflow for lint, test, build. |
15. **Deployment** – Vercel configuration. |
16. **Polish & QA** – accessibility audit, performance profiling, content validation. |

## Deliverables
* Fully functional Vite‑React‑TS portfolio with dark‑mode, teal accents, radial skill charts.
* Test suite covering core components and routing.
* GitHub Actions workflow for CI.
* Documentation in `README.md` and `implementation_plan.md`.

---
**Note:** All file paths are absolute from the repository root (`/Users/nishantsharma/github/portfolio`).