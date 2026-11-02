# Next Steps for Publishing and Maintenance

These are the remaining actions before the site is ready for production. The [launch plan](../doc/launch_plan.md) has the full details and decisions.

## 1. Add the Remaining Features
* Add `app/robots.ts` and `app/sitemap.ts`.
* Add links and images for AI Desk and Feed K.
* Connect Formspree.

## 2. Push Changes and Create a PR
Commit all edits, push to GitHub, and open a PR to `main`.

## 3. Verify the CI Pipeline
Check that the GitHub Actions workflow (`ci.yml`) passes on the PR. It runs on pull requests to `main` and pushes to `main`, not on other branch pushes.

## 4. Deploy a Preview
Follow the [deployment guide](Deploy.md), and set `NEXT_PUBLIC_SITE_URL` to the site's address.

## 5. Run the Browser Checks
Run Lighthouse and axe on the preview in both themes, and test on a real phone. See the [accessibility guide](Accessibility.md).

## 6. Merge and Tag the Release
Merge the PR, then tag the merged commit:
```bash
git tag -a v0.1.0 -m "Initial public release"
```

## 7. Add a Status Badge
Add a CI status badge to `README.md`.
