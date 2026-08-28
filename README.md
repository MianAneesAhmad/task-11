# Mian Anees Ahmad — Portfolio

Task 11 · Final internship capstone project. A personal portfolio built with React, bringing together the last 10 weeks of tasks into one deployed site.

## Design concept

The site is framed as a **build log**: each project is shown as a versioned release entry (`TASK-09`, `v1.0.0`, a "Deployed" status pill) against a technical blueprint visual language — grid lines, corner registration marks, monospace tags — rather than a generic template layout.

## Sections

- **Hero** — name, title, short intro, profile photo, CTA buttons
- **About** — background, interests, quick facts
- **Skills** — grouped chips with proficiency indicators (Languages / Frontend / Tools)
- **Projects** — filterable build log (All / Internship / Personal), each with tech tags and GitHub + live links
- **Education & Experience** — timeline of university + FentixTech internship
- **Contact** — direct contact info + a validated form (opens your email client with the message pre-filled — no backend needed)

## React features used

- Functional components only, organized by responsibility (`src/components/`)
- `useState` for theme, mobile menu, project filter, and the contact form
- `useEffect` for scroll-spy (`IntersectionObserver`), scroll-position tracking, and syncing theme to `localStorage`
- `useMemo` for filtered project list
- Props passed down through `Projects → ProjectCard`, `Skills → ProficiencyDots`, `Navbar → ThemeToggle`
- Content kept out of components entirely — `src/data/projects.js`, `skills.js`, `timeline.js` — so updating content never means touching JSX

## ⚠️ Before you deploy — placeholders to replace

Search the project for `your-github-username` and replace it everywhere it appears:

- `src/data/projects.js` — GitHub repo links for each project
- `src/components/Contact.jsx` — GitHub contact link

Also update the placeholder **live demo links** in `src/data/projects.js` (`your-portfolio-site.netlify.app`, etc.) once each of those projects is actually deployed. If a project isn't deployed yet, either point `live` at its GitHub repo instead, or change that project's `status` to `'pending'` (shows an "In progress" pill instead of "Deployed").

Confirm the **FentixTech internship dates** in `src/data/timeline.js` — currently set to `2026 — Present` as a placeholder.

## Project structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # sticky nav, scroll-spy, mobile menu
│   │   ├── ThemeToggle.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx     # filter state
│   │   ├── ProjectCard.jsx
│   │   ├── Timeline.jsx
│   │   ├── Contact.jsx      # form state + validation
│   │   ├── Footer.jsx
│   │   └── SectionHeading.jsx
│   ├── data/
│   │   ├── projects.js
│   │   ├── skills.js
│   │   └── timeline.js
│   ├── App.jsx               # theme state, section composition
│   ├── App.css
│   ├── index.css             # design tokens (light + dark)
│   └── main.jsx
├── public/
│   └── profile.jpg
├── index.html
├── package.json
├── vite.config.js
└── netlify.toml
```

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

Outputs a static site to `dist/`.

## Deploy to Netlify

1. Push this folder to a GitHub repository.
2. On [netlify.com](https://netlify.com) → **Add new site → Import an existing project** → pick the repo.
3. Netlify reads `netlify.toml` automatically (build command `npm run build`, publish directory `dist`).
4. Click **Deploy site**.

## Deploy to Vercel (alternative)

1. Push to GitHub, then import the repo at [vercel.com](https://vercel.com).
2. Framework preset: **Vite** (usually auto-detected). Build command `npm run build`, output directory `dist`.
3. Deploy.
