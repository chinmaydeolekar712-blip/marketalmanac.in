# Market Almanac

A static, aesthetic study directory for curated stock-market videos and playlists. Built with Astro, Tailwind CSS v4, TypeScript, Pagefind search, and Vercel static hosting.

The site currently contains **6 subjects**, **27 topics**, and **122 resources** (108 videos and 14 playlists), imported from the curated source without changing the original headings, order, language sections, or YouTube URLs.

## Commands

- `npm run dev` — local development
- `npm run check` — Astro/TypeScript diagnostics
- `npm run build` — builds to `dist/`, then indexes it with Pagefind
- `npm run preview` — preview the built site

## Pages

- `/` — landing page with a concise summary, what to expect, study map, 883-word SEO article, and FAQ
- `/market-study/` — preparation-style dashboard with sidebar navigation and every curated subject
- `/subjects/[subject]/` — subject overview with topic list
- `/subjects/[subject]/[topic]/` — original-order resource list with language headings and topic navigation
- `/search/` — lightweight Pagefind search with shareable `?q=` queries
- `/privacy/` — privacy policy
- `/terms/` — terms and conditions
- `/contact/` — phone and email contact details
- `/404` — custom not-found page
- `/500` — static error page

Contact details used in the footer and contact page: **+91 9892491758** and **dripp.co.in@gmail.com**.

## Design

- Helvetica is the site-wide font stack (`"Helvetica Neue", Helvetica, Arial, sans-serif`).
- Shared `PageHeader`, `Breadcrumbs`, `SubjectCard`, `TopicRow`, `ResourceCard`, and `FaqSection` components keep every page visually consistent.
- Light and dark preferences are respected automatically.
- The layout is responsive, with sticky navigation and sidebar study navigation on larger screens.

## Adding content

Add subjects to `src/data/subjects.json`:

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
    group: Optional educator collection
    difficulty: Beginner
    price: Free
    description: Optional note.
---
```

`language` is optional (`English` or `Hindi`). `format` is optional (`Video` or `Playlist`), and `group` preserves educator collections or playlists. Individual YouTube videos get automatic thumbnails; playlists use the first video's thumbnail from `src/data/playlist-thumbnails.json`, or a designed fallback. Playlist IDs are never treated as video IDs. `order` controls display order; titles break ties.

Untitled source links use neutral labels such as `Video 01` or `Playlist 01`. No title, language, or category is invented.

## SEO and deployment notes

- `site` in `astro.config.mjs` is `https://marketalmanac.in`.
- Every page emits canonical, Open Graph, and JSON-LD metadata. The home page includes `WebSite`, `Organization`, and `FAQPage` structured data plus a long-form SEO article.
- `@astrojs/sitemap` generates `sitemap-index.xml` and `sitemap-0.xml`; `public/sitemap.xml` is a stable sitemap index pointing to them.
- `public/robots.txt` allows all crawlers and points to both sitemap entry points.
- Pagefind runs after `astro build` via the `build` script, so the index is present in `dist/pagefind/`.
- `src/pages/500.astro` builds to a static `500.html` fallback. On static Vercel deployments it is **not** automatically served for platform/server errors: Vercel shows its own error page. A custom on-demand 500 requires the Vercel adapter and server output, which this project intentionally does not use.
