# Launch Plan

Written 2026-11-02. This plan turns [`docs/Next-Steps.md`](../docs/Next-Steps.md) and the open items in the [implementation plan](../implementation_plan.md) into one ordered list.

**Status:** The site is live at <https://iamnishant14.vercel.app>. Phase 1 and tasks 2.1, 3.1 to 3.4 are done, and 3.6 is done, with `v0.1.0` tagged, except for adding the release to `CHANGELOG.md`. Tasks 2.2, 3.5, and 3.7 remain, and 2.3 is dropped because the redesign removes the form. The [first redesign](redesign/spec.md) never reached the live address, and the [Control Room redesign](redesign/control-room.md) replaced it. Control Room went live on 2026-11-04 from `a01ee38`.

Lighthouse scores on the live home page (performance, accessibility, best practices, SEO): mobile 95/100/100/100, desktop 100/100/100/100.

## Findings

The table records what the first review of the CI workflow, `docs/`, license, and placeholder assets found:

| Problem | Evidence | Fixed in |
|---------|----------|----------|
| `npm run lint:axe` doesn't run | `could not determine executable to run`, because `axe-core` is a library with no command | 1.1 |
| Sharing links point at the wrong site | The build outputs `og:image` as `https://example.com/og.png` | 1.3 |
| Placeholder images are empty | `public/og.png` and `public/favicon.ico` are 0 bytes | 1.2 |
| The license isn't the full MIT text | `LICENSE` leaves out the clause requiring the copyright notice to be kept | 1.4 |
| Copyright statements conflict | `CONTRIBUTING.md` ends with "All rights reserved", but the README says MIT | 1.4 |
| `docs/Content-Guide.md` shows fields that don't exist | `summary`, `image`, and `tags` aren't in the `Project` type, and fields aren't rendered as Markdown | 1.5 |
| `docs/Accessibility.md` describes things the site doesn't have | It mentions modals and focus traps, and states contrast as fact before any audit | 1.5 |
| `CONTRIBUTING.md` gives the wrong test location | It says next to components, but all tests are in `__tests__/` | 1.5 |
| Planning docs are out of date | The review and implementation plan still say no license or CI exists | 1.5 |

`docs/Next-Steps.md` also needed three corrections, which are now made:

- **Step 3:** the code block shows an escape code instead of an ampersand.
- **Step 5:** pushing a branch doesn't start CI. It runs only on pull requests to `main` and pushes to `main`.
- **Step 7:** tagging comes before the PR in step 10, but the tag should go on the merged commit.

## Decisions

**Decided:**

- **A:** MIT covers the whole repository, including the content in `app/data/`.
- **B:** the site is hosted on Vercel at `iamnishant14.vercel.app`, chosen to match the GitHub username.
- **D:** no form. The redesign removes it, so Formspree isn't needed.

| # | Decision | Recommendation | Blocks |
|---|----------|----------------|--------|
| C | Links and images for AI Desk and Feed K | Provide whatever exists; cards without them still work | 2.2 |
| E | Add a contributing link to the footer (Next-Steps step 9)? | README only; the footer is seen by recruiters and clients | 1.5 |
| F | Add `husky` commit hooks (Next-Steps step 6)? | Skip them; CI already runs the same checks | 1.6 |

## Phase 1: Fix what's there

None of this needs outside accounts.

| # | Task | Files | Done when |
|---|------|-------|-----------|
| 1.1 | Replace the broken axe script with `jest-axe` tests, so accessibility is checked in CI. Remove `axe-core` and `lint:axe`. | `package.json`, `__tests__/`, `README.md`, `docs/` | Tests fail on an injected violation and pass on the real page |
| 1.2 | Make a favicon that matches the site and a 1200×630 sharing image. Delete the empty `favicon.ico`. | `public/`, `app/layout.tsx` | Both images display correctly, and no 0-byte files remain |
| 1.3 | Read the site address from `NEXT_PUBLIC_SITE_URL`, and remove `example.com`. Fix the indentation in the `<head>`. | `app/layout.tsx`, `.env.example` | The build contains no `example.com` |
| 1.4 | Restore the full license text, apply decision A, and remove "All rights reserved". | `LICENSE`, `CONTRIBUTING.md`, `README.md` | The license text matches the standard MIT wording |
| 1.5 | Correct the docs listed above, remove the README's duplicate prerequisites, and link `CONTRIBUTING.md` and `Next-Steps.md` from it. Update the tracker, review, and implementation plan. | `README.md`, `docs/`, `doc/`, `implementation_plan.md`, `CONTRIBUTING.md` | Every documented command and field exists, and all relative links resolve |
| 1.6 | Add a type check step to CI. | `.github/workflows/ci.yml` | The workflow runs `tsc` as well as lint, test, and build |
| 1.7 | Remove `babel-jest` and `@babel/preset-react`, and move `@types/*` and `@testing-library/*` to `devDependencies`. | `package.json`, `package-lock.json` | All checks still pass after a clean `npm ci` |

**Commit at the end of this phase**, once you've asked for it.

## Phase 2: Add the new details and features

| # | Task | Files | Done when |
|---|------|-------|-----------|
| 2.1 | Add `app/robots.ts` and `app/sitemap.ts`, built from the site address. | `app/` | `out/robots.txt` and `out/sitemap.xml` contain the real address |
| 2.2 | Add project links, plus an optional `image` field shown on project cards. | `app/types/index.ts`, `app/data/projects.ts`, `app/components/ProjectCard.tsx`, `public/`, `__tests__/` | Cards display correctly with and without an image at desktop and 375 px widths, and in print |
| 2.3 | Dropped: connect Formspree. | None | The redesign removes the form |

## Phase 3: Ship

Steps 3.1, 3.3, and 3.6 change things outside this machine, so each needs your go-ahead when it's reached.

| # | Task | Done when |
|---|------|-----------|
| 3.1 | Push the branch and open a PR to `main`. The `gh` command isn't installed here, so use the app's PR button or GitHub. | The PR is open |
| 3.2 | Check CI on the PR. This is the first real run of the workflow. | All steps pass |
| 3.3 | Check that Vercel builds a preview of the branch. The [deployment guide](../docs/Deploy.md) has the settings. | The preview address loads when signed in to Vercel |
| 3.4 | Run Lighthouse and axe in a browser on the preview, including contrast in both themes, and fix what they find. | Scores are 90+ with no serious axe issues, and `docs/Accessibility.md` reports the results |
| 3.5 | Test on a real phone: navigation, theme, transitions, copying the email, and résumé save. | No blocking issues |
| 3.6 | Merge the PR, go live, tag `v0.1.0` on the merged commit, and add the release to `CHANGELOG.md`. | The live site matches the tag |
| 3.7 | Add a CI status badge to the README. | The badge shows the status of `main` |

## After launch

These stay out of the first release, in this order:

1. Analytics for résumé saves and email copies, using a free privacy-friendly option to keep the $0 budget.
2. Case-study pages, starting with AI Desk.
3. A blog with `@next/mdx`, when the first post is ready.
4. Project filtering, if the list grows well beyond five projects.
5. Moving `components`, `data`, `hooks`, and `types` out of `app/`, and merging `doc/` into `docs/`. Neither affects visitors, so both can wait.
