# User management dashboard (standalone)

A plain Vite + React app that renders the User management dashboard page on its own, outside Storybook. It uses the same page components as the Storybook story in `docs/stories/pages/dashboard`, and the Moon components from `packages/src`.

From the repo root:

```sh
npm install
npm run dev --workspace apps/dashboard     # local dev server
npm run build --workspace apps/dashboard   # production build in apps/dashboard/dist
```

Pushing to `main` publishes it to GitHub Pages through `.github/workflows/dashboard-pages.yml`.
