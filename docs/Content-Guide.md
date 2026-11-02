# Content Guide

This guide explains how to add and edit content that powers the portfolio.

## Directory Structure

All user-visible content lives in `app/data/`, typed by the shared types in `app/types/index.ts`:

| File | Purpose |
|------|---------|
| `config.ts` | Name, role, headline, summary, email, social links, navigation |
| `experience.ts` | Impact metrics, company, roles, earlier work, education, awards, languages |
| `projects.ts` | Projects and their optional links |
| `skills.ts` | Skill groups |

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
   `outcome`, `liveDemo`, `repo`, and `featured` are optional. A card shows only the links its project has.
3. Run `npm run build` to check for TypeScript errors.

## Editing the Home Page

The hero text comes from `app/data/config.ts`. Change `headline`, `summary`, or `social` to update your profile.

## Formatting Rules

* All fields are plain text. Markdown isn't rendered.
* Don't add a phone number. A test checks that the home page doesn't publish one.
* Anything in `public/` is published, so don't put private files there.
