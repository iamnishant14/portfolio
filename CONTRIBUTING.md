# Contributing to the Portfolio Project

Thank you for your interest in improving this portfolio site!  This guide explains how to set up a local development environment, run the test suite, and submit pull requests.

## Prerequisites

* **Node.js** ≥ 20.9 (used by the project scripts).  The easiest way to install it is with [nvm](https://github.com/nvm-sh/nvm) or the official installer.
* **Git** – clone the repository and push your feature branches.

## Getting Started

```bash
git clone https://github.com/iamnishant14/portfolio.git
cd portfolio
npm ci
```

> The `npm ci` command installs the exact dependency versions recorded in `package-lock.json`.  If you prefer to install normally, `npm install` works as well.

### Run the development server

```bash
npm run dev
```

Open your browser to `http://localhost:3000` and you should see the site.

### Run the test suite

```bash
npm test
```

The project uses **Jest** for unit tests and **Playwright** for browser smoke tests (`npm run build`, then `npm run e2e`).  All tests should pass before you submit a pull request.

### Lint the code

```bash
npm run lint
```

This runs **ESLint** with the configuration bundled by `eslint-config-next`.  Fix any linting errors before committing.

## Branching strategy

* All work should happen on a feature branch named descriptively, e.g. `feature/add-case-study`.
* Keep the `main` branch clean – it should always be deployable.

## Pull requests

1. Push your branch to GitHub.
2. Open a pull request against `main`.
3. Provide a clear description of the change and any relevant context.
4. The CI workflow will automatically run lint, a build, a type check, and the Jest tests.  Run `npm run e2e` yourself, because CI does not run the browser tests.  Please ensure all checks pass.
5. After review, the PR can be merged.

## Code style & conventions

* **TypeScript** is the default language; use type‑checked code.
* **React** components live under `app/components/`, the room under `app/room/` (the live 3D room is in `app/room/live/`), and the motion code under `app/motion/`.
* All content lives in `content/site.ts`.
* All styling is done with **Tailwind CSS** and CSS variables defined in `app/globals.css`.
* The look is specified in `DESIGN.md`.  Update it in the same commit as any design change.
* For a larger redesign, follow the [Unified Design Plan](docs/design-playbook.md).
* Prefer functional components and hooks over class components.
* Unit tests live in `__tests__/`, e.g. `__tests__/tier.test.ts`.  Browser tests live in `e2e/`.

## Adding Tests

When adding new features, please write at least one unit or integration test that:

* Covers pure logic (content, device tiers, geometry) with a Jest test in `__tests__/`.
* Covers what a visitor sees with a Playwright test in `e2e/`, interacting with the page the same way a real user would.

## Issues & Feature Requests

If you find a bug or think of an improvement, feel free to open an issue.  Provide a clear title and a concise description, and if possible a repro or screenshots.

---

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).