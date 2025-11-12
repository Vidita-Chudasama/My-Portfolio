# My-Portfolio

This is a minimal Vite + React + Tailwind portfolio for Vidita Chudasama, configured for GitHub Pages deployment (repository name: My-Portfolio).

## Run locally
1. Install dependencies:
```
npm install
```
2. Start dev server:
```
npm run dev
```
Open the URL shown in terminal (e.g., http://localhost:5173).

## Build & Preview
```
npm run build
npm run preview
```

## Deploy to GitHub Pages (manual)
1. Create a GitHub repo named `My-Portfolio`.
2. Push the project to GitHub.
3. Run:
```
npm install --save-dev gh-pages
npm run build
npm run deploy
```
Or use the included GitHub Actions workflow that builds on push to `main` and deploys the `dist` folder to GitHub Pages via `peaceiris/actions-gh-pages`.

## Notes
- The Vite config is `vite.config.mjs` to support ESM-only plugins.
- If you use Vercel or Netlify, you can connect the repo directly for CI/CD.
