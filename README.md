# Tveezal Sutra

**Every Smart Tool You Need, in One Place.**  
A 100% client-side, zero-login browser utility suite with 50 color-coded tools across 5 suites (PDF, Image & AI Vision, Smart AI & Text, Finance & Calculators, and Daily Utility & Dev), Light/Dark mode, and 30 global languages.

## Deploy Live on GitHub Pages

This project is pre-configured for **GitHub Pages** (`base: './'`, `HashRouter`, `.nojekyll`, `404.html`, and an automated GitHub Actions workflow in `.github/workflows/deploy.yml`).

1. Push this repository to GitHub (on `main` or `master`).
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions** (do **not** choose "Deploy from a branch" on raw source files, because Vite needs to build `dist/` first).
4. Wait ~1 minute for the **Deploy Tveezal Sutra to GitHub Pages** workflow under the **Actions** tab to finish, then open your live GitHub Pages URL.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
