# Open Federation Network — Website

Official project website for [Open Federation Network (OFN)](https://github.com/Trytonottry/ofn).

Built with **React + TypeScript + Vite**. Designed for deployment on **GitHub Pages**.

## Pages

- **Home** — overview, layers, project status
- **Vision** — purpose, problem statement, success criteria
- **Architecture** — system model, logical layers, trust boundaries
- **Principles** — 14 design principles
- **Roadmap** — phases 0–6
- **Docs** — links to all repository documentation

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output goes to `dist/`. The `base` path is set to `/ofn/` for GitHub Pages (repo name).

## Deploy to GitHub Pages

### Option 1: gh-pages package

```bash
npm install -D gh-pages
npm run deploy
```

### Option 2: GitHub Actions

Add `.github/workflows/deploy.yml` (see below) and enable Pages in repository settings → Pages → Source: GitHub Actions.

### Option 3: Manual

1. `npm run build`
2. Push the contents of `dist/` to the `gh-pages` branch, or
3. Configure the repo to serve from `/docs` and copy `dist` there.

## Base path

If the site will be published at `https://USERNAME.github.io/ofn/`, keep:

```ts
// vite.config.ts
base: '/ofn/'
```

and

```tsx
// App.tsx
<BrowserRouter basename="/ofn">
```

If you use a custom domain or publish at the root (`USERNAME.github.io`), change both to `'/'`.

## SPA routing on GitHub Pages

`public/404.html` and a small script in `index.html` implement the [spa-github-pages](https://github.com/rafgraph/spa-github-pages) redirect so client-side routes work.

## License

MIT (same as the OFN project).
