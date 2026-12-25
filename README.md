# Portfolio

A backend engineer's portfolio styled like API docs, built with [Astro](https://astro.build).

## Quick start

Needs Node 22.22 or newer.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check + static build into dist/
npm run preview   # serve the build locally
```

## Where things live

- `src/data/site.ts`: personal details, work experience and education
- `src/content/projects/`: one file per project page
- `src/content/blog/`: posts (`draft: true` keeps one off the live site)
- `src/styles/tokens.css`: colors, spacing and fonts for the light and dark themes
- `public/resume.pdf`: the résumé linked from the sidebar

## Deploy

The build is plain static files in `dist/`. Settings for each host:

| Host | Build command | Output directory |
|---|---|---|
| Cloudflare Pages | `npm run build` | `dist` |
| Netlify | `npm run build` | `dist` |
| Vercel | `npm run build` | `dist` (detected automatically as Astro) |

Push the repo to GitHub, import it in the host's dashboard, and enter the settings above.
Set the Node version to 22 if the host asks (env var `NODE_VERSION=22`).
