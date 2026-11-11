# Content Guide

This guide explains how to add and edit content that powers the portfolio.

## Directory Structure

All user-visible content lives in `app/data/`, typed by the shared types in `app/types/index.ts`:

| File | Purpose |
|------|---------|
| `config.ts` | Name, role, headline, summary, email, social links, navigation |
| `experience.ts` | Measured results, company, roles, earlier work, education, awards, languages |
| `projects.ts` | Projects and their optional links |
| `skills.ts` | Skill groups |

## Editing Roles and Results

Each entry in `roles` in `app/data/experience.ts` needs a `title`, `period`, `summary`, at least one item in `highlights`, and at least one item in `skills`. A test fails if a role is left empty.

* `impact` fills the **Measured results** panels near the top of the page with animated metric counters and scales.
* Use only details from the résumé. Don't estimate figures. The `before` and `after` fields in `impact` are visual scale endpoints only, never rendered as raw numbers.
* Technology Intern, Software Engineer, and Software Engineer II share one entry, because the résumé lists all of that work under one role from 2018 to 2021. The entry's `summary` gives each title and its dates.

## Adding a New Project

1. Open `app/data/projects.ts`.
2. Add a new object to the `projects` array:
   ```ts
   {
     id: 'awesome-app',
     title: 'Awesome App',
     kind: 'Personal project',
     description: 'An app that does awesome things.',
     outcome: 'Used by 500 people each week.',
     techStack: ['React', 'Next.js', 'Tailwind CSS'],
     liveDemo: 'https://example.com',
     repo: 'https://github.com/username/awesome-app',
     featured: true,
   }
   ```
   `outcome`, `liveDemo`, `repo`, and `featured` are optional. A project shows only the links it has.
3. Run `npm run build` to check for TypeScript errors.

## Editing the Home Page

The hero text comes from `app/data/config.ts`. Change `headline`, `summary`, or `social` to update your profile.

## Formatting Rules

* All fields are plain text. Markdown isn't rendered.
* Don't add a phone number. A test checks that the home page doesn't publish one.
* Anything in `public/` is published, so don't put private files there. `npm run check:site` reads the text and links of every published PDF for a phone number.
* `public/resume.pdf` is a 1-page résumé made separately from the site. After changing content, update it by hand, along with the role list in `scripts/check-site.mjs`. `npm run make:resume` overwrites it with the 3-page print layout.
