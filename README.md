# Market Almanac

Astro static site with Tailwind CSS v4, TypeScript, Pagefind search, and Vercel deployment.

## Commands

- `npm run dev` — local development
- `npm run check` — Astro/TypeScript diagnostics
- `npm run build` — builds to `dist/`, then indexes it with Pagefind
- `npm run preview` — preview the built site

## Adding content

No resources are pre-populated. Add subjects to `src/data/subjects.json`:

```json
[
  { "id": "example-subject", "title": "Example subject", "description": "Optional.", "order": 1 }
]
```

Add one Markdown file per topic in `src/content/topics/`:

```md
---
title: Example topic
subject: example-subject
order: 1
description: Optional topic summary.
resources:
  - title: Example resource
    url: https://youtu.be/VIDEO_ID
    language: English
    format: Video
    difficulty: Beginner
    price: Free
    description: Optional note.
---
```

`language` is optional (`English` or `Hindi`). `format` is optional (`Video` or `Playlist`), and `group` preserves educator collections or playlists. Individual YouTube videos get automatic thumbnails; playlists use the first video's thumbnail from `src/data/playlist-thumbnails.json`, or a designed fallback. Other links render as normal cards. `order` controls display order; titles break ties.

## Deployment notes

- `site` in `astro.config.mjs` is `https://marketalmanac.in`.
- `@astrojs/sitemap` generates `sitemap-index.xml`; `public/robots.txt` points to it.
- `src/pages/500.astro` builds to a static `500.html` fallback. On static Vercel deployments it is **not** automatically served for platform/server errors: Vercel shows its own error page. A custom on-demand 500 requires the Vercel adapter and server output, which this project intentionally does not use.
- Pagefind runs after `astro build` via the `build` script, so the index is present in `dist/pagefind/`.
