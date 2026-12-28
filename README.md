# Portfolio

My portfolio: work, projects and studies. Built with [Astro](https://astro.build).

## Quick start

Needs Node 22.22 or newer.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check + static build into dist/
npm run preview   # serve the build locally
```

## Where things live

- `src/data/site.ts`: personal details, work, studies, awards and tools
- `src/content/projects/`: one file per project page
- `src/content/blog/`: posts (`draft: true` keeps one off the live site)
- `src/styles/tokens.css`: colors, spacing and fonts for the dark and light themes
- `public/resume.pdf`: the résumé linked from the home page

## Deploy

Live at [panhavoan-kymeas.github.io](https://panhavoan-kymeas.github.io). Every push to `main` builds the site and
puts it on GitHub Pages (`.github/workflows/deploy.yml`).
