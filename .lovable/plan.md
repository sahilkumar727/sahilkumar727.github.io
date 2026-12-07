# Static GitHub Pages deployment

## Goal
Generate static HTML for the portfolio and project gallery, with `dist/index.html` ready for GitHub Pages.

## Work
- Keep the existing supported React, TypeScript, Vite, and TanStack Start setup; the repository contains no Laravel or PHP files to remove.
- Prerender `/` and `/projects`, configure the repository-aware base path, and ensure the static build lands in `dist` with the home page at its root.
- Replace the current Pages workflow, which uploads `public/`, so it builds and deploys `dist`; update the README with the relevant npm commands and deployment notes.
- Verify the output includes the homepage and gallery and that the Pages workflow points at the generated static files.

## Technical details
Use TanStack Start's static prerendering through the existing Vite configuration. GitHub Pages project URLs are determined by the GitHub owner and repository name; the workflow will derive the repository path rather than hardcode `https://github.io`.