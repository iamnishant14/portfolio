# Deployment

The portfolio is a **static Next.js export**.  After building it produces a set of plain HTML/CSS/JS files that can be served from any static hosting provider.

## Vercel

The Vercel project `nishant` is connected to the GitHub repository and builds the site itself:

| Event | Result |
|-------|--------|
| Push to `main` | Builds a production deployment, which should update `iamnishant14.vercel.app` |
| Push to any other branch | Deploys a preview, which requires signing in to Vercel to view |

### Check the live address after each merge

Builds from `ff29296` and `e810c90` were ready but never received `iamnishant14.vercel.app`, which stayed on `045ec05`. It later moved to `a01ee38`, and then to `c82b44d`, which was promoted by hand on 2026-11-04. Those builds showed **Running Checks** in the dashboard, although no Deployment Checks are listed, no rolling release is set up, and the API reported them as `READY`.

The build from merging `ffe5b0d` also hadn't received the address after about 2.5 minutes, and later disappeared from Vercel with no known cause. A new production build of the same commit, started through Vercel's API, received the address in under a second without being promoted. Automatic assignment is on. The cause of the gap isn't confirmed, and builds started by a merge haven't yet been seen to move the address by themselves, so don't promote the next one before checking.

After a merge, open the newest production build under **Deployments**, and confirm `iamnishant14.vercel.app` is listed under its domains. If it isn't, check that production domains are assigned automatically under **Settings → Environments → Production**, and look for a past rollback under **Deployments**. Promoting a deployment to production also moves the address, so that publishes whatever it contains.

### Project settings

* **Framework preset:** Next.js
* **Node.js version:** 24.x
* **Deployment protection:** Vercel Authentication for previews only, so the live site stays public

### Changing the address

If you change the site's address or add a custom domain, update `siteUrl` in `app/data/config.ts`. Sharing images, `robots.txt`, and `sitemap.xml` all use it.

### Tests and deployment

Vercel's build doesn't run the tests, and it deploys even if CI fails. Merge to `main` through pull requests, after CI passes.

### Plan terms

The project is on Vercel's free Hobby plan, which is limited to non-commercial use. Check [Vercel's terms](https://vercel.com/legal/terms) before promoting paid freelance work on the site.

## Other hosts

Build with `npm run build`, then serve the `out/` directory from any static host, and set `NEXT_PUBLIC_SITE_URL` to that host's address.
