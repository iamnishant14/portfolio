# Implementation Plan

Last updated 2026-11-02. This plan replaces the original Vite plan and matches the code in the repository.

## Overview

The site is a single-page portfolio and interactive résumé built with Next.js and exported as static files. All content comes from typed data files, so no server, database, or content system is needed.

## Architecture

| Decision | Choice | Why |
|----------|--------|-----|
| Framework | Next.js 16 App Router with `output: 'export'` | Pre-rendered pages for SEO, free static hosting, no server to maintain |
| Page structure | One page with anchored sections | Recruiters and clients can scan everything without changing pages |
| Content | TypeScript files in `app/data/` | Type-checked and simple for a small amount of content |
| Styling | Tailwind CSS with CSS variable tokens | Light and dark themes share the same class names |
| Theme | Dark by default, saved in `localStorage` | An inline script applies the saved theme before first paint |
| Motion | CSS for the hero, Framer Motion elsewhere | The first screen doesn't wait for JavaScript, and animations respect reduced-motion settings |
| Résumé PDF | Browser print with a print stylesheet | Needs no separate file, and the private résumé PDF stays unpublished |
| Contact | Formspree, falling back to the visitor's email app | The form still works before a form service is configured |
| Section links | Plain `<a href="/#section">` anchors | Next's `Link` hash scrolling conflicted with CSS smooth scrolling |

## Files

| Path | Purpose |
|------|---------|
| `app/layout.tsx` | Fonts, metadata, theme script, skip link, header, and footer |
| `app/page.tsx` | Assembles the page sections |
| `app/not-found.tsx` | 404 page |
| `app/globals.css` | Color tokens, component classes, animation, print styles |
| `app/types/index.ts` | Shared types |
| `app/data/config.ts` | Identity, social links, navigation |
| `app/data/experience.ts` | Impact metrics, roles, education, languages |
| `app/data/projects.ts` | Projects |
| `app/data/skills.ts` | Skill groups |
| `app/hooks/useTheme.tsx` | Theme provider and hook |
| `app/components/Header.tsx` | Sticky navigation, section tracking, theme toggle, mobile menu |
| `app/components/Hero.tsx`, `ImpactPanel.tsx` | Introduction and measured results |
| `app/components/Experience.tsx` | Role timeline |
| `app/components/Projects.tsx`, `ProjectCard.tsx` | Project grid |
| `app/components/Skills.tsx` | Skills, education, languages |
| `app/components/Contact.tsx`, `ContactForm.tsx` | Contact details and form |
| `app/components/Section.tsx`, `Reveal.tsx`, `MotionProvider.tsx` | Section layout and scroll animation |
| `app/components/SaveResumeButton.tsx` | Opens the print dialog |
| `app/components/Footer.tsx` | Copyright and social links |
| `__tests__/` | Jest tests |

## Types

Defined in `app/types/index.ts`:

- `SiteConfig` and `NavLink`: identity and navigation
- `ImpactMetric`: a result shown in the hero panel
- `Role` and `Highlight`: experience entries
- `Project`: project cards, with optional links
- `SkillGroup`: named lists of skills

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `next` | ^16.4.3 | Framework and static export |
| `react`, `react-dom` | ^19.3.1 | UI |
| `tailwindcss` | ^3.3.0 | Styling |
| `postcss`, `autoprefixer` | ^8.4.0, ^10.4.0 | CSS pipeline |
| `framer-motion` | ^14.9.0 | Scroll and bar animation |
| `react-icons` | ^5.7.0 | Icons |
| `jest`, `jest-environment-jsdom` | ^29.7.0 | Tests |
| `@testing-library/react`, `dom`, `jest-dom` | ^16.3.3, ^10.4.2, ^6.4.0 | Test utilities |
| `eslint`, `eslint-config-next`, `eslint-config-prettier` | ^9.39.5, ^16.4.3, ^10.1.8 | Linting |

## Testing

There are 13 tests, run with `npm test`:

- **Home page:** one main heading, a section for each nav link, every role listed, no phone number published
- **Header:** links to every section
- **Contact form:** success, failure with an email fallback, and spam field handling
- **Project card:** shows only the links a project has
- **Theme:** dark default, saved theme kept under Strict Mode, toggle saves and applies

## Remaining work

### Needs your input

1. Add links and images for AI Desk and Feed K.
2. Create a Formspree form and set `NEXT_PUBLIC_FORMSPREE_URL`.
3. Choose a domain.
4. Choose a license, or leave the code unlicensed.

### Before launch

5. Add `metadataBase`, a social sharing image, `app/robots.ts`, and `app/sitemap.ts` once the domain is known.
6. Add a favicon.
7. Add `.github/workflows/ci.yml` for lint, type check, test, and build.
8. Add an automated axe check, then run Lighthouse and axe on a preview deployment. The target is 90+.
9. Deploy a preview, test on a real phone, and go live.

### Cleanup

10. Remove `babel-jest` and `@babel/preset-react`, which `next/jest` makes unnecessary.
11. Move `@types/*` and `@testing-library/*` to `devDependencies`.
12. Move `components`, `data`, `hooks`, and `types` out of `app/`, leaving it for routes.

### After launch

13. Add privacy-friendly analytics for résumé saves and form submissions.
14. Add case-study pages.
15. Add a blog with `@next/mdx` when the first post is ready.
16. Add project filtering if the list grows.
