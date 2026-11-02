# Implementation Review

Reviewed 2026-11-02 against `implementation_plan.md`, `doc/planning_materials.md`, `doc/step_tracker.md`, and `NishantResume.pdf`.

## Status

**Updated 2026-11-02: the site is redesigned, but a few things remain before launch.**

The redesign is a single page with hero, experience, projects, skills, and contact sections, built from `NishantResume.pdf`. It adds a dark default theme with a light option, a mobile menu, and a "Save résumé as PDF" button that prints a light, phone-free version. These earlier findings are now resolved: placeholder content, the résumé section, skill charts (replaced by grouped skills), the blog (removed until there are posts), layout and contact form bugs, heading and label accessibility issues, and the theme flash. You confirmed that the email address and JPMorgan Chase figures can be public; the internal project name stays out.

Still open:

- **Your content:** links and images for AI Desk and Feed K, and a Formspree URL. Without that URL, the contact form opens the visitor's email app.
- **Launch work:** `metadataBase`, `robots.txt`, and `sitemap.xml` (these need your domain), CI, deployment, analytics, and Lighthouse and axe audits.
- **Documents:** `README.md` and the plan documents still describe Vite.
- **Development tools:** `npm audit` still lists low and moderate issues in them; production dependencies show none.

Sections below are the original review and may describe problems that have since been fixed.

## Original verdict

**Yes, the implementation needs further work. It cannot be deployed yet.**

- `npm run build`, `npm run lint`, and `npm test` all failed at the time of the review.
- The code has moved to Next.js, but every plan still describes Vite. Two half-finished apps shared the repo.
- Even once it builds, the site shows placeholder content and leaves out the résumé, which is one of the three goals of the project.
- The plan itself needs correcting: it names one package that does not exist and one that has not been updated since 2023.

## Decisions needed

| # | Decision | Recommendation | Why |
|---|----------|----------------|-----|
| 1 | Next.js or Vite? | **Decided: Next.js with static export** (`output: 'export'`) | `app/` is the most complete code, and pages are pre-rendered for SEO. A static export stays free on either host and runs no server. |
| 2 | Keep the radial skill charts? | **Replace them with grouped skill tags** | Self-rated percentages are not evidence of skill. Recharts adds about 94 kB to `/about`. The résumé's measured results make a stronger case. |
| 3 | Ship the blog now? | **Hide it until the first post is ready** | An empty "placeholder" page looks unfinished to clients and recruiters. |

The rest of this document assumes these recommendations. If you choose otherwise, P0 items 1 and 2 and the plan corrections will change.

## P0: Blocks the build (all fixed)

All ten items below are fixed in the project. The table describes the problems as they were found. Item 9 now uses ESLint 9 with `eslint.config.mjs`, as Next 16 requires. Item 10 has a starter set of 10 tests, not the full list under P2.

| # | Problem | Where | Fix |
|---|---------|-------|-----|
| 1 | Two apps coexist. Next also turns `src/pages/` into stray routes (`/About`, `/Home`, and others). `src/` no longer compiles and has Next imports mixed in. | `src/`, `index.html`, `dist/` | Delete all three once decision 1 is made, after moving anything worth keeping. |
| 2 | `paths` and `baseUrl` sit outside `compilerOptions`, so they are ignored and no `@/` import resolves. `src` is also type-checked. | `tsconfig.json` | Move them inside, map `@/*` to `app/*` only, and remove `src` from `include`. |
| 3 | Pages import `metadata` and also export `metadata`, so the name is defined twice. | All 5 `app/**/page.tsx` | Remove the import and spread. Next merges layout metadata itself. |
| 4 | JSX in a `.ts` file. | `app/hooks/useTheme.ts` | Rename to `.tsx`. |
| 5 | `react-icons` is imported but not installed. | `app/components/Header.tsx:6` | Install it or use inline SVG. |
| 6 | The Contact page uses `useState` in a Server Component and exports `metadata`. Next does not allow both in one file. | `app/contact/page.tsx` | Move the form to a `ContactForm` client component and keep `page.tsx` as a server component. |
| 7 | `navLinks` is used but is not on the `SiteConfig` type. | `app/types/index.ts`, `app/data/config.ts` | Add it to the type. |
| 8 | Default import of a module that only has a named export. | `app/about/page.tsx:6` | Use `import { config }`. |
| 9 | Lint cannot start because `@typescript-eslint/*` is not installed. Its arrow-function rule also contradicts the `function` components used in `app/`. | `package.json`, `.eslintrc.cjs` | Switch to `eslint-config-next` and drop that rule. |
| 10 | `npm test` fails because there are no tests, and Jest has no config. | `package.json` | Configure `next/jest` and add the tests listed under P2. |

## P1: Fix before going live

### Security and privacy

- **Vulnerable Next.js: fixed.** `npm audit` reported 1 critical (`next` 14.2.35) and 1 high (`postcss`, bundled with Next). Upgrading to Next 16.4.3 cleared both.
- **Open image proxy: fixed.** `hostname: '**'` in `next.config.js` let anyone use the site to fetch images from any host. The pattern is gone, and `/_next/image` now returns 404 on the exported site.
- **Résumé contains your phone number and email.** Placing it in `public/` publishes both, and it could also be indexed. Use a web copy without the phone number.
- **Employer details.** The résumé names JPMorgan Chase projects with figures such as the $500K savings. Check that they are cleared for a public site, and leave internal project names out of case studies if unsure.
- **`.gitignore`: fixed.** It now covers `.next`, `out`, `.env*.local`, `*.tsbuildinfo`, and `coverage`.

### Wrong or placeholder content

| Site today | Should be | Where |
|------------|-----------|-------|
| LinkedIn `in/nishantsharma` | `in/iamnishant14` (from the résumé) | `app/data/config.ts` |
| GitHub and Twitter `nishantsharma` | Your real handles (not confirmed by any project file) | `app/data/config.ts`, `app/data/projects.ts` |
| "designer, and open-source enthusiast" | Technical Team Lead, full-stack, AI-powered observability, 8+ years | `app/layout.tsx`, `app/page.tsx`, `app/data/config.ts` |
| Only project is this site, linked to `portfolio.example.com` | AI Desk, Feed K, and cleared work projects | `app/data/projects.ts` |
| Skills include Framer Motion, which the site does not use, and omit Python and Django | The résumé skills, grouped | `app/data/skills.ts` |
| Generic "numerous projects" paragraph | Measured results, such as MTTD cut by 50% and memory use cut by 65% | `app/about/page.tsx` |

### Missing features from the original goals

- **Résumé section:** experience timeline, achievements, and a PDF download. This is a primary goal, but `implementation_plan.md` has no task for it.
- **`public/` folder:** it does not exist, so `/assets/profile.png` and `/assets/portfolio.png` return 404 and show as broken images.
- **Social links:** `config.social` is never displayed, although the plan puts contact links in the footer.
- **SEO:** no Open Graph or Twitter tags, `metadataBase`, `robots.txt`, or `sitemap.xml`. Next can generate these from `app/robots.ts` and `app/sitemap.ts`.
- **Contact form setup:** there is no `.env.example`, and `NEXT_PUBLIC_FORMSPREE_URL!` will be undefined if the variable is not set. Fail visibly with a fallback email link, send `Accept: application/json`, and add a honeypot field.

### Layout and behavior bugs

- **Skill charts overlap.** Each 150 px chart sits in a 128 px box with its label inside, so charts cover the labels. The remainder slice is also bright cyan, so it reads as data. Removed if decision 2 is accepted.
- **Dark mode persistence: fixed.** A saved `dark` value used to be overwritten with `light` on reload in development. `useTheme` now reads the saved value with `useSyncExternalStore` and writes only on toggle. A Strict Mode test covers this, and the exported site keeps the theme across reloads. Pages are still pre-rendered as light, so expect a brief flash until the inline script below is added.
- **The plan says dark theme, but the default is light.** Default to `dark` (or the system preference), and set the class with a small inline script before first paint to stop the flash.
- **Mobile header.** There is no mobile menu and the row does not wrap. It overflowed at 375 px (394 px wide), though my text stand-in for the missing icon added some width, so recheck with the real icon.
- **Contact fields are unreadable in dark mode.** They keep a white background but inherit light text (measured), so typed text is almost invisible. Add `dark:` background and text classes to the fields in `app/components/ContactForm.tsx`.
- **Contact page touches the screen edges on mobile.** `container` has no horizontal padding. Home and Blog use the same class.

### Accessibility

- `/about` and `/contact` have no `<h1>` (measured), and the shared `Section` title is an `<h2>`, so `/projects` has none either. Only Home has one.
- `/about` has two nested `<main>` elements (measured). Remove the one in the page.
- Contact fields have no labels, only placeholders (measured). Add `<label>`s and announce form status with `aria-live`.
- Project images link to `#` in a new tab when there is no demo. Render no link in that case.
- Add a skip link, visible focus styles, and `aria-current` in the nav. Respect `prefers-reduced-motion` for any animation.

## P2: Quality and cleanup

- **Dependencies:**
  - Remove `@tanstack/react-query`, which is unused because all data is static.
  - Remove `recharts` if decision 2 is accepted.
  - Remove `babel-jest` and `@babel/preset-react`, which `next/jest` makes unnecessary.
  - Move `@types/*` and `@testing-library/*` to `devDependencies`.
- **Animation:** `framer-motion` is not used in `app/`, and `useScrollAnimation` is unused and adds a CSS class that has no styles. Either add the planned hero and card animations or remove both.
- **Duplicate types:** `Skill` is defined three times and `Project` twice. Keep `app/types/index.ts` only, and delete `app/types/skill.ts`.
- **Folder layout:** move `components`, `data`, `hooks`, and `types` out of `app/` into a sibling folder, leaving `app/` for routes.
- **Small fixes:**
  - Use `next/link` for the Home button, which currently does a full page reload.
  - Set `priority` only on the first project image, not on every card.
  - Remove the conflicting `<body>` background classes.
  - Remove the Tailwind teal override. It matches the defaults except `teal-50`, which is wrong.
- **Missing pages:** add a custom `not-found.tsx`.
- **Tests:** add a render test for each page and for `ProjectCard`, a theme toggle test, contact form success and error tests, and an axe check.
- **CI and deployment:** add `.github/workflows/ci.yml` for lint, type check, test, and build. Add Vercel or Cloudflare Pages configuration.
- **Analytics:** add Plausible or similar, tracking résumé downloads and form submissions. Plausible's hosted plan is paid, so choose a free option or revise the $0 budget below.

## Corrections to the plans

### `implementation_plan.md`

| Plan says | Problem | Change to |
|-----------|---------|-----------|
| Vite, React Router, `react-helmet-async`, `vite.config.ts` | The code uses Next.js | Next App Router and its Metadata API |
| `@contentlayer/vite` plugin | Not on npm (404) | Remove |
| `contentlayer` ^0.3 | Last published June 2023 | `@next/mdx` when the blog ships |
| `@tanstack/react-query`, `fetchProjects()` | No remote data to fetch | Import the data directly |
| `useSkillChart()` | Never built, and not needed under decision 2 | Remove |
| Tests for "Home → Projects → Project detail" | No detail route exists or is planned | Add case-study pages as a task, or remove the test |
| Vitest (Cypress in the planning doc) | Jest is what is installed | Use one runner, Jest with `next/jest` |
| No résumé, sitemap, Open Graph, or analytics tasks | These are in the original goals | Add tasks for each |

### `doc/planning_materials.md`

- The roadmap marks Content Layer as done, and Husky as part of the scaffold, but neither is installed.
- Lines 86 onward contain pasted line numbers (`86 |`). Remove them.
- The stack and deployment sections still describe Vite and a `dist` output folder. With static export the folder is `out`.
- The "$0 per month" budget lists Vercel as "free forever". Vercel's free Hobby plan is for non-commercial use, so check its terms if the site promotes freelance work. Cloudflare Pages is the safer default.

### `doc/step_tracker.md`

- Routing and Layout shows "Not Started", although it exists.
- Every due date passed in October with most of the work unfinished, so it needs new dates.
- The table has no separator row, so it will not render as a table.
- It references `getStaticProps`, `vite-plugin-mdx`, and `react-masonry-css`, which do not fit the App Router plan. Masonry layout can be done with CSS columns.

### `README.md`

- It says Node 18 or later, but Next 16 needs Node 20.9 or later.
- It documents a Vite project, including `public/`, `scripts/`, `.github/`, and `vite.config.ts` (none exist), and a `dist` output folder (now `out`).
- It states an MIT license, but the repo has no `LICENSE` file.

## Suggested order of work

1. **Make it build.** Mostly done. Still to do: settle decisions 2 and 3, and commit, because the repo's only commit so far is the initial one.
2. **Make it true.** Replace placeholder content, add `public/` assets, and build the résumé section.
3. **Make it work for everyone.** Fix layout, theme, and accessibility issues, and finish the contact form.
4. **Make it discoverable and safe to change.** Add SEO files, tests, and CI.
5. **Launch.** Deploy a preview, run Lighthouse and axe on it (the plan's target is 90+), test on a real phone, then go live.
6. **After launch.** Add the blog, case studies, project filtering, and analytics.

Update the plan documents during step 1 so they match the code from then on.

## How this was checked

**Run during the review:** `tsc`, `next build`, ESLint, and Jest on a scratch copy, plus `npm audit`. I also requested each route and inspected `/about` and `/contact` in a browser at desktop and 375 px widths.

**Run after the fixes and the Next 16 upgrade:** `tsc`, `npm run build`, `npm run lint`, and `npm test` on the project, all passing, plus `npm audit`. I then served `out/` locally and checked the five pages, the 404 page, in-site navigation, the skill charts, and the dark mode toggle across a page change and a reload.

**Not run:**
- Lighthouse or an axe audit
- A real deployment
- A real Formspree submission (form findings come from reading the code, and the tests mock the request)

The Vercel Hobby terms and Plausible pricing are from memory and should be confirmed on their sites.
