# Yashi Days

A personal blog about **how we can make a good memory** — SvelteKit (Svelte 5) + Tailwind CSS
v4 + mdsvex, fully prerendered to static HTML and deployed free on GitHub Pages.

The visual language is neo-brutalist and terminal-inspired, in the spirit of the
Letta research index: mono-first typography (Fira Code), a single "radioactive"
orange accent (`#EB5D00`), hairline structure (1px borders only, no shadows),
cardless list layouts, a full-bleed hero scene, and a few memorable motions
(blinking cursor, 200ms color transitions).

```text
src/posts/*.md  →  mdsvex + Shiki (build time)  →  build/posts/<slug>/index.html
```

- Markdown posts with frontmatter (`title`, `date`, `description`, `tags`, optional `cover`)
- Home with pagination (6 per page), full-bleed hero, post pages with sticky TOC + reading progress
- Tag index + per-tag pages, About, 404, RSS (`/rss.xml`), sitemap (`/sitemap.xml`)
- SEO via svelte-meta-tags on every page; giscus comments (fill in your IDs)
- Cover/hero artwork as hand-generated grainy SVG scenes in `static/img/`
  (regenerate with `python3 ../scripts/gen_svg_art.py`)
- No server, no database, no API keys. Client JS ≈ 33 kB max chunk.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs to build/
npm run preview    # serve the production build (restart after every rebuild!)
```

## Writing a post

Create `src/posts/my-post.md`:

```markdown
---
title: "My post"
date: "2027-01-02"
description: "One-line summary for cards, SEO and RSS."
tags: ["learning", "memory"]
cover: "cover-days-stick.svg"  # optional — file in static/img/
---

Body markdown. GFM tables work; footnotes (`[^1]`) become the NOTES section;
h2/h3 headings feed the table of contents; code fences get Shiki highlighting;
raw HTML (`<figure class="fig fig--wide aes">…`) is allowed for data figures.
```

## Deploy to GitHub Pages

1. Push this project to GitHub (branch `main`).
2. Repo **Settings → Pages → Source: GitHub Actions**.
3. Push — the included workflow builds and deploys automatically.

### ⚠️ Change before deploying

| What | Where | To what |
| --- | --- | --- |
| Canonical site URL | `src/lib/config.ts` → `site.url` | `https://<user>.github.io` (or your domain) |
| Base path | automatic | the workflow sets `BASE_PATH=/<repo-name>` for project pages; `user.github.io` repos get none |
| Giscus repo/IDs | `src/lib/config.ts` → `giscus` | values from https://giscus.app (enable Discussions first) |
| Author name | `src/lib/config.ts` → `site.author` | your name |
| About page text | `src/routes/about/+page.svelte` | your story |

Test a subpath build locally: `BASE_PATH=/my-repo npm run build && npm run preview`.

## Structure

See [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) for the full design rulebook and the
annotated architecture. Short version: write in `src/posts/`, configure in `src/lib/config.ts`,
styles live in `src/app.css` (Tailwind v4 `@theme` + custom layers) and
`src/lib/styles/figures.css`, and the markdown pipeline is build-time-only in
`src/lib/server/` — do not import it from components or non-server loads.

## Fonts

Fira Code (mono-first — it carries headings, body, nav, everything), self-hosted via
Fontsource — no external font requests. Light/dark theming follows `prefers-color-scheme`;
dark mode is a `#202020` canvas with hairline rings instead of shadows.
