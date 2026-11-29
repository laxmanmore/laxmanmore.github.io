# laxmanmore.github.io

Personal website of Laxman More, built with React 19, Vite, Tailwind CSS v4 and Motion.

## Run locally

Requires Node 26.13.1 (see `.nvmrc`; with nvm just run `nvm use`).

```bash
npm install
npm run dev        # http://localhost:5173 with hot reload
npm run build      # production build into dist/
npm run preview    # serve the production build at http://localhost:4173
```

## Edit content

All text (experience, skills, awards, links) lives in `src/data/profile.ts`.

## Deploy

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds the site and
publishes it to GitHub Pages. One-time setup: in the repository on GitHub go to
**Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
