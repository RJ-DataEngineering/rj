# Rajesh Jyothi — Data Engineering Portfolio

A responsive portfolio highlighting Rajesh Jyothi's data engineering experience,
selected projects, technical skills, and education. Built with React, TypeScript,
Vite, and Material UI.

## Getting started

Install dependencies and start the development server:

```sh
npm install
npm run dev
```

## Scripts

- `npm run dev` starts the Vite development server.
- `npm run build` type-checks the project and creates a production build in `dist`.
- `npm run preview` serves the production build locally.
- `npm run lint` runs Oxlint.

Portfolio content is in `src/App.tsx`. The Material UI theme and global styles
are configured in `src/main.tsx` and `src/index.css`.

## Deploying to GitHub Pages

The `Deploy to GitHub Pages` workflow builds the app and deploys it whenever
changes are pushed to `trunk` (or when started manually from the Actions tab).

1. In the GitHub repository, open **Settings → Pages**.
2. Set **Build and deployment → Source** to **GitHub Actions**.
3. Push a commit to `trunk`, then check the workflow under the **Actions** tab.

Once deployed, the site is available at
<https://rj-dataengineering.github.io/rj/>.
