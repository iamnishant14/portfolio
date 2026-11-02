# Deployment

The portfolio is a **static Next.js export**.  After building it produces a set of plain HTML/CSS/JS files that can be served from any static hosting provider.

## Cloudflare Pages (recommended)

Cloudflare Pages is connected to the GitHub repository and builds the site itself:

| Event | Result |
|-------|--------|
| Push to `main` | Updates the live site at `nishant.pages.dev` |
| Push to any other branch | Deploys a preview, shown in the project's **Deployments** list |

### One-time setup

1. In the Cloudflare dashboard, go to **Workers & Pages → Create application**, and open the **Pages** tab. The Workers options run `npx wrangler deploy`, which doesn't suit this site.
2. Choose **Import an existing Git repository**, and select this repository.
3. Name the project `nishant` to get `nishant.pages.dev`. If you get a different address, update `siteUrl` in `app/data/config.ts`.
4. Set the production branch to `main`, and use these build settings:
   * **Framework preset:** Next.js (Static HTML Export)
   * **Build command:** `npm run build`
   * **Build output directory:** `out`
5. Add these environment variables:
   * `NODE_VERSION`: `20`
   * `NEXT_PUBLIC_FORMSPREE_URL`: your form URL, if you use Formspree
6. Save and deploy.

### Tests and deployment

Cloudflare's build doesn't run the tests, and it deploys even if CI fails. Merge to `main` through pull requests, after CI passes.

## Vercel
1. Import the repo at <https://vercel.com>.
2. Vercel auto‑detects the Next.js static export. Set the build command to `npm run build` and the output directory to `out`.
3. Set `NEXT_PUBLIC_SITE_URL` to the Vercel address, and add `NEXT_PUBLIC_FORMSPREE_URL` if required.
4. Deploy.
