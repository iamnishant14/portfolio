# Portfolio – Nishant

Personal portfolio for Nishant Sharma, Technical Team Lead. **One-Stop / Mix N (Orbital Radius Desk):** a dark ops desk in front of a clipped blast-radius field. Recruiters skim amber outcome metrics, open proof cases with skills on the fly, then email — the site replaces a résumé PDF share for first-pass screening.

The look is in [DESIGN.md](DESIGN.md); product facts in [PRODUCT.md](PRODUCT.md). The rebuild follows the [Unified Design Plan](docs/design-playbook.md); progress is in [docs/redesign/onestop-plan.md](docs/redesign/onestop-plan.md).

## Tech stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router, static export), React 19, TypeScript (strict) |
| Styling | Tailwind CSS 4 with Mix N tokens in `app/globals.css` |
| Typography | IBM Plex Sans Condensed (display), IBM Plex Sans (body), IBM Plex Mono (metrics) via `next/font/google` |
| Motion | GSAP + ScrollTrigger in a dynamic chunk after hydration |
| 3D | three.js via React Three Fiber — clipped radius field, own chunk after interactive |
| Testing | Jest (content, privacy, field tiers); Playwright smoke tests |
| Linting | ESLint 9 + Prettier |

## Getting Started

### Prerequisites
* **Node.js** ≥ 20.9
* **Git**

### Setup
```bash
git clone https://github.com/iamnishant14/portfolio.git
cd portfolio
npm ci
```

### Run the development server
```bash
npm run dev
```
Open `http://localhost:3000`.

## Scripts

| Command | What it does |
|---------|--------------|
| `npm run dev` | Development server |
| `npm run build` | Static site into `out/` |
| `npm run preview` | Serve `out/` locally |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Jest (also scans `out/` for private data when present) |
| `npm run e2e` | Playwright smoke against `out/` (build first) |
| `npm run format` / `format:check` | Prettier |

`next start` is not available — static export only.

## Project structure

```
portfolio/
├── app/
│   ├── components/    # Sections, header, theme, field shell, motion
│   ├── field/         # Mix N radius scene, tiers, field state
│   ├── motion/        # GSAP startMotion
│   ├── fonts.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── content/           # site.ts + types (single content source)
├── __tests__/
├── e2e/
├── docs/
├── public/            # favicon, og.png, resume.pdf
├── DESIGN.md
├── PRODUCT.md
└── next.config.ts
```

## Edit the content

All text lives in `content/site.ts`. Highlights:

| Export | Content |
|--------|---------|
| `person` | Name, role, path line, lede, email, résumé, site URL, social |
| `outcomes` | Ledger metrics (résumé-backed) → project + skills + field radius |
| `projects` | Proof cases with `systemCode` and field `shape` |
| `roles` / `earlierRoles` | Path |
| `skillGroups` / `skillLens` | Skills index + desk lens |
| `sections` / `nav` | Section chrome and header links |

See the [Content Guide](docs/Content-Guide.md).

## Contact

No form. Email button + social links. Résumé is secondary (`/resume.pdf`).

## Motion and the field

Letter settle on the name when motion is allowed. Ledger rows light the skill lens and ease the field radius/shape. Phones get a lighter field; reduced motion / Save-Data / no WebGL2 keep the still amber wash and never download the field chunk. Content is HTML and works without JavaScript.

## Site address

`person.siteUrl` in `content/site.ts` (currently `https://iamnishant14.vercel.app`).

## Privacy

Never publish the phone number or `NishantResume.pdf`. `npm test` fails if either appears in content or `out/`.

## Deployment

Static files in `out/` on Vercel. Confirm `iamnishant14.vercel.app` after merges. See [Deploy](docs/Deploy.md).

## Documentation

- [Unified Design Plan](docs/design-playbook.md)
- [One-Stop plan](docs/redesign/onestop-plan.md)
- [Design](DESIGN.md) · [Product](PRODUCT.md)
- [Getting Started](docs/Getting-Started.md) · [Deploy](docs/Deploy.md) · [FAQ](docs/FAQ.md)
- [Content Guide](docs/Content-Guide.md) · [Accessibility](docs/Accessibility.md)
- [Next steps](docs/Next-Steps.md)

## License

MIT — see [LICENSE](LICENSE).
