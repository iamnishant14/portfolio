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
All tests should pass, including the automated [accessibility checks](Accessibility.md).

## Browser Checks
```bash
npm run build
npx playwright install chromium
npm run check:site
```
These check the built site in a real browser. To use installed Chrome instead, set `PW_CHANNEL=chrome`.

## Linting
```bash
npm run lint
```
Fix any linting issues before committing.