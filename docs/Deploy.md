# Deployment

The portfolio is a **static Next.js export**.  After building it produces a set of plain HTML/CSS/JS files that can be served from any static hosting provider.

## Cloudflare Pages with GitHub Actions (recommended)

The `Deploy` workflow (`.github/workflows/deploy.yml`) runs the tests, builds the site, and uploads `out/` to Cloudflare Pages:

| Event | Result |
|-------|--------|
| Push to `main` | Updates the live site at `nishant.pages.dev` |
| Pull request to `main` | Deploys a preview at `pr-<number>.nishant.pages.dev` |

### One-time setup

1. In the Cloudflare dashboard, create a *Pages* project named `nishant` using **direct upload**. If you get a different address, update `siteUrl` in `app/data/config.ts`. Don't connect the GitHub repository in Cloudflare, or the site will deploy twice.
2. Create a Cloudflare API token with the **Cloudflare Pages: Edit** permission.
3. In the GitHub repository, go to **Settings → Secrets and variables → Actions** and add two repository secrets:
   * `CLOUDFLARE_API_TOKEN`: the token from step 2
   * `CLOUDFLARE_ACCOUNT_ID`: your Cloudflare account ID
4. If you use Formspree, add `NEXT_PUBLIC_FORMSPREE_URL` on the **Variables** tab of the same page.

The workflow fails until the project and both secrets exist.

## Vercel
1. Import the repo at <https://vercel.com>.
2. Vercel auto‑detects the Next.js static export. Set the build command to `npm run build` and the output directory to `out`.
3. Set `NEXT_PUBLIC_SITE_URL` to the Vercel address, and add `NEXT_PUBLIC_FORMSPREE_URL` if required.
4. Deploy.

If you use Vercel, delete `.github/workflows/deploy.yml`.
