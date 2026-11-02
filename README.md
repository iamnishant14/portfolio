# Portfolio – Nishant Sharma
Personal portfolio website showcasing projects, skills, and experience.

## Tech Stack
| Layer | Technology |
|-------|------------|
| Framework | React 18 + Vite + TypeScript |
| Styling | Tailwind CSS |
| Routing | React Router v6 |
| Animations | Framer Motion |
| SEO | react‑helmet‑async |
| Hosting | Cloudflare Pages / Vercel (free) |
| CI/CD | GitHub Actions (free) |

## Prerequisites
- Node.js ≥ 18
- npm ≥ 9

## Get Started
```bash
# 1. Clone
git clone https://github.com/<your-username>/portfolio.git
cd portfolio

# 2. Install
npm install

# 3. Run dev server
npm run dev

# 4. Build for production
npm run build

# 5. Preview production build
npm run preview
```

## Folder Structure
```
portfolio/
├── public/
│   ├── favicon.ico
│   ├── robots.txt
│   ├── NishantResume.pdf
│   └── manifest.json
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Layout.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── SkillTag.tsx
│   │   └── Section.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   └── Contact.tsx
│   ├── data/
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   └── config.ts
│   ├── hooks/
│   │   ├── useTheme.ts
│   │   └── useScrollAnimation.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── routes/
│   │   └── AppRoutes.tsx
│   ├── styles/
│   │   └── global.css
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   └── main.tsx
├── scripts/
│   └── generate-sitemap.ts
├── .gitignore
├── .github/
│   └── workflows/
│       └── deploy.yml
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
└── README.md
```

## Customization
Edit `src/data/config.ts` to update your name, bio, and social links.
Edit `src/data/projects.ts` to add or remove projects.

## Deployment
### Option A: Cloudflare Pages (Recommended)
1. Log in to <https://dash.cloudflare.com>.
2. Go to **Workers & Pages** → **Create Page**.
3. Connect to GitHub and select this repo.
4. Set:
   - **Framework preset**: Vite
   - **Build command**: `npm run build`
   - **Output directory**: `dist`
5. Deploy → add a custom domain if desired.

### Option B: Vercel
1. Push to GitHub.
2. Import repo on <https://vercel.com>.
3. Vercel auto‑detects Vite → Deploy.

### Option C: GitHub Pages
1. Install `gh-pages` dev dependency: `npm install gh-pages -D`.
2. Add to `package.json`:
   ```json
   "homepage": "https://<username>.github.io/portfolio",
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
3. Run: `npm run deploy`.

## License
MIT