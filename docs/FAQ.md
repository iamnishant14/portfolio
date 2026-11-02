# Frequently Asked Questions

## 1. Why does the contact form open the email client instead of submitting to Formspree?
The Formspree integration requires the `NEXT_PUBLIC_FORMSPREE_URL` environment variable. If it is missing, the form falls back to the browser’s `mailto:` behaviour.

## 2. How do I set the Formspree URL locally?
Create a copy of `.env.example` and set the variable:
```bash
cp .env.example .env.local
# Edit .env.local and add the Formspree URL
```

## 3. Can I use a different hosting provider?
Yes – the site is a static export. You can host the `out/` directory on Netlify, GitHub Pages, S3/CloudFront, or any static web server.

## 4. How do I change the site's language or add translations?
Currently the site is hard‑coded to English. Adding i18n would require a substantial refactor and is not planned at the moment.