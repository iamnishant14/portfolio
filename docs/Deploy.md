# Deployment

The portfolio is a **static Next.js export**.  After building it produces a set of plain HTML/CSS/JS files that can be served from any static hosting provider.

## Vercel

The Vercel project `nishant` is connected to the GitHub repository and builds the site itself:

| Event | Result |
|-------|--------|
| Push to `main` | Builds a production deployment, which should update `iamnishant14.vercel.app` |
| Push to any other branch | Deploys a preview, which requires signing in to Vercel to view |

### Check the live address after each merge

A production build can finish without receiving `iamnishant14.vercel.app`. This happened to several builds before November 2026, and the cause was never confirmed. The three merges on 2026-11-12 (pull requests 15, 16 and 17) each moved the address by themselves.

After a merge, open the newest production build under **Deployments**, and confirm `iamnishant14.vercel.app` is listed under its domains. From a terminal, `vercel inspect <deployment-url>` lists the same domains under Aliases.

If the address isn't listed, check that production domains are assigned automatically under **Settings → Environments → Production**, and look for a past rollback under **Deployments**. Promoting a deployment to production also moves the address, so that publishes whatever it contains.

### Project settings

* **Framework preset:** Next.js
* **Node.js version:** 24.x
* **Deployment protection:** Vercel Authentication for previews only, so the live site stays public

### Changing the address

If you change the site's address or add a custom domain, update `person.siteUrl` in `content/site.ts`. The metadata, the share image link and the footer use it.

### Tests and deployment

Vercel's build doesn't run the tests, and it deploys even if CI fails. Merge to `main` through pull requests, after CI passes.

### Plan terms

The project is on Vercel's free Hobby plan, which is limited to non-commercial use. Check [Vercel's terms](https://vercel.com/legal/terms) before promoting paid freelance work on the site.

## Other hosts

Build with `npm run build`, then serve the `out/` directory from any static host. Set `person.siteUrl` in `content/site.ts` to that host's address before building.
