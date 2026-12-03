# Content Guide

This guide explains how to add and edit the content of the portfolio.

## Where the content lives

All user-visible content lives in `content/site.ts`, typed by `content/types.ts`:

| Export | Purpose |
|--------|---------|
| `person` | Name, role, hero lines, summary, email, résumé link, site address, social links |
| `employer` | The current company |
| `roles` | Roles at the current company, each with highlights and skills |
| `earlierRoles` | Work before the current company |
| `projects` | Selected work |
| `skillGroups` | Skill groups |
| `education`, `languages`, `recognition` | Education, languages and awards |

## Editing Roles

Each entry in `roles` needs an `id`, `title`, `period`, `summary`, at least one item in `highlights`, and its `skills`.

* A highlight has `text` and an optional `metric`. Write the `metric` exactly as it appears on the résumé.
* Use only details from the résumé. Don't estimate figures. `__tests__/content.test.ts` reads `public/resume.pdf` and fails when a figure in the content is not in it.

## Adding a New Project

1. Open `content/site.ts`.
2. Add a new object to the `projects` array:
   ```ts
   {
     id: 'awesome-app',
     title: 'Awesome App',
     kind: 'Personal project',
     description: 'An app that does awesome things.',
     outcome: 'Used by 500 people each week.',
     stack: ['React', 'Next.js', 'Tailwind CSS'],
   }
   ```
3. Run `npm run build` and `npm test`.

## Editing the Hero

The hero text comes from `person` in `content/site.ts`: `roleLine`, `lede` and `yearsLine`.

## Formatting Rules

* All fields are plain text. Markdown isn't rendered.
* Don't add a phone number. `npm test` fails if one appears in the content, in `public/resume.pdf` or in the built site.
* Anything in `public/` is published, so don't put private files there. Never add `NishantResume.pdf`.
* `public/resume.pdf` is a 1-page résumé made separately from the site. After changing content, update it by hand so the content test still matches.
