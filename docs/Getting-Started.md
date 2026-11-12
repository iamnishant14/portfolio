# Getting Started

This document walks through how to clone, set up, and run the portfolio locally.

## Prerequisites
* **Node.js** ≥ 20.9 – you can install it with [nvm](https://github.com/nvm-sh/nvm) or the official installer.
* **Git** – to clone the repository and manage branches.

## Setup
```bash
git clone https://github.com/iamnishant14/portfolio.git
cd portfolio
npm ci
```

## Running the Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000`.

## Building for Production
```bash
npm run build
```
The static files are emitted to the `out/` directory.

## Running Tests
```bash
npm test
```
All tests should pass. Run them after `npm run build` as well, because the private-data test scans `out/` when it exists.

## Type Check
```bash
npm run build
npm run typecheck
```
The build creates `next-env.d.ts`, which the type check needs.

## Browser Checks
```bash
npm run build
npx playwright install chromium
npm run e2e
```
These load the built site in a real browser at 390, 768 and 1280 px, in both themes and with reduced motion. The [Accessibility guide](Accessibility.md) lists what they cover.

## Linting
```bash
npm run lint
```
Fix any linting issues before committing. `npm run format` fixes formatting.

## Design Work
Read [DESIGN.md](../DESIGN.md) before changing the look, and update it in the same commit. For a larger redesign, follow the [Unified Design Plan](design-playbook.md).