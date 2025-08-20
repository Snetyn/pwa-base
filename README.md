PWA Base — Vercel-ready scaffold

This folder is a minimal Progressive Web App scaffold using Vite + React and `vite-plugin-pwa`.
It's configured to build a static site (`dist`) which can be deployed to Vercel and previewed.

Quick start (local):

1. cd into the folder

   cd pwa-base

2. Install dependencies

   npm install

3. Run dev server

   npm run dev

4. Build and preview locally

   npm run build
   npm run preview

Vercel deployment (preview):

- Create a new project in Vercel and import this repository.
- Set the Framework Preset to "Other" (or let Vercel auto-detect).
- Build command: `npm run build`
- Output directory: `dist`
- Deploy; Vercel will give you a preview URL for pull requests and branches.

Notes:
- Replace `public/icon.svg` with your app icons (PNG preferred for broader support).
- The service worker and web manifest are handled by `vite-plugin-pwa` (auto-registered).
