# Deployment

The portfolio is a **static Next.js export**.  After building it produces a set of plain HTML/CSS/JS files that can be served from any static hosting provider.

## Vercel

The Vercel project `nishant` is connected to the GitHub repository and builds the site itself:

| Event | Result |
|-------|--------|
| Push to `main` | Updates the live site at `nishant-sooty.vercel.app` |
| Push to any other branch | Deploys a preview, which requires signing in to Vercel to view |

### Project settings

* **Framework preset:** Next.js
* **Node.js version:** 20.x
* **Deployment protection:** Vercel Authentication for previews only, so the live site stays public

If you use Formspree, add `NEXT_PUBLIC_FORMSPREE_URL` under **Settings → Environment Variables**, then redeploy.

### Changing the address

If you change the site's address or add a custom domain, update `siteUrl` in `app/data/config.ts`. Sharing images, `robots.txt`, and `sitemap.xml` all use it.

### Tests and deployment

Vercel's build doesn't run the tests, and it deploys even if CI fails. Merge to `main` through pull requests, after CI passes.

### Plan terms

The project is on Vercel's free Hobby plan, which is limited to non-commercial use. Check [Vercel's terms](https://vercel.com/legal/terms) before promoting paid freelance work on the site.

## Other hosts

Build with `npm run build`, then serve the `out/` directory from any static host, and set `NEXT_PUBLIC_SITE_URL` to that host's address.
