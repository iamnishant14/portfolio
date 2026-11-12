<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Design work

- Read `DESIGN.md` (the look) and `PRODUCT.md` (the facts and content rules) before changing any UI. Update `DESIGN.md` in the same commit as a design change.
- For a redesign or a new surface, follow `docs/design-playbook.md`. It is a twelve-stage plan with one approval gate per stage. Agents that support skills can load the same plan as the `unified-design-plan` skill.
- All content lives in `content/site.ts`. Never publish the phone number or `NishantResume.pdf`.
