# Deployment

The portfolio is a **static Next.js export**.  After building it produces a set of plain HTML/CSS/JS files that can be served from any static hosting provider.

## Cloudflare Pages (recommended)
1. In the Cloudflare dashboard, create a *Pages* project and connect this GitHub repository.
2. Choose the **Next.js (Static HTML Export)** framework preset.
3. Set the build command to `npm run build` and the output directory to `out`.
4. Set `NEXT_PUBLIC_SITE_URL` to the site's address. Without it, the build leaves out the social sharing image.
5. Add the `NEXT_PUBLIC_FORMSPREE_URL` environment variable if you use Formspree.
6. Deploy!

## Vercel
1. Import the repo at <https://vercel.com>.
2. Vercel auto‑detects the Next.js static export. Set the build command to `npm run build` and the output directory to `out`.
3. Set `NEXT_PUBLIC_SITE_URL` to the site's address, and add `NEXT_PUBLIC_FORMSPREE_URL` if required.
4. Deploy.