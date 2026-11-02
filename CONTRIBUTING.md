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

The project uses **Jest** and **React Testing Library**.  All tests should pass before you submit a pull request.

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
4. The CI workflow will automatically run lint, tests, a build, a type check, and browser checks.  Please ensure all checks pass.
5. After review, the PR can be merged.

## Code style & conventions

* **TypeScript** is the default language; use type‑checked code.
* **React** components live under `app/components/`.
* All styling is done with **Tailwind CSS** and CSS variables defined in `app/globals.css`.
* Prefer functional components and hooks over class components.
* Tests live in `__tests__/`, e.g. `__tests__/ProjectCard.test.tsx`.

## Adding Tests

When adding new features, please write at least one unit or integration test that:

* Mounts the component using `@testing-library/react`.
* Interacts with the UI the same way a real user would.
* Asserts that the component renders correctly and behaves as expected.

## Issues & Feature Requests

If you find a bug or think of an improvement, feel free to open an issue.  Provide a clear title and a concise description, and if possible a repro or screenshots.

---

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).