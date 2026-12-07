# Sahil Kumar — Portfolio

A personal portfolio built with React, TypeScript, Vite, and TanStack Start. The production build prerenders the portfolio and project gallery into static files; no application server is needed to serve the generated site.

## Run locally

```sh
npm install
npm run dev
```

## Build the static site

```sh
npm run build
```

The build writes the deployable site to `dist/`, with `dist/index.html` at the root and the project gallery under `dist/projects/`.

## Deploy to GitHub Pages

The GitHub Actions workflow deploys `dist/` when changes are pushed to `main` or when started manually. It automatically applies the repository path for GitHub Pages project sites.

GitHub Pages supplies the final address based on the account and repository. Project sites generally use `https://OWNER.github.io/REPOSITORY/`; account or organization sites use the repository named `OWNER.github.io`.