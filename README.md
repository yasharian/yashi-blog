# Yashi Days

> **⚠️ Required GitHub Pages setting — Source must be "GitHub Actions".**
> Repo **Settings → Pages → Build and deployment → Source = GitHub Actions**
> (**not** "Deploy from a branch"). With "Deploy from a branch" (main, `/` root),
> GitHub runs Jekyll on the repo root and serves the rendered `README.md` as the
> site index instead of the built `index.html`. After switching the Source,
> re-run the workflow (**Actions → Deploy to GitHub Pages → Re-run all jobs**, or
> push a commit) so the `build/` artifact is redeployed.

A personal blog about **how we can make a good memory** — SvelteKit (Svelte 5) + Tailwind CSS
v4 + mdsvex, fully prerendered to static HTML and deployed free on GitHub Pages.

The visual language is warm, paper-and-ink, terminal-inspired, in the spirit of
the Letta research index: mono-first typography (Fira Code), a single muted
terracotta accent (`#96543A` light / `#E8C4B8` dark), hairline structure
(1px borders only, no shadows), cardless list layouts, square corners, a
full-bleed hero scene, and a few restrained motions (blinking cursor, 200ms
color transitions). The authoritative rulebook is
[docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) — read it before changing styles
or adding components.

```text
src/posts/*.md  →  mdsvex + Shiki (build time)  →  build/posts/<slug>/index.html
```

- Markdown posts with frontmatter (`title`, `date`, `description`, `tags`, optional `poster`; legacy `cover` still accepted)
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
poster: "cover-days-stick.svg"  # optional 16:9 image in static/img/ (above title; `cover` also accepted as fallback)
---

Body markdown. GFM tables work; footnotes (`[^1]`) become the NOTES section;
h2/h3 headings feed the table of contents; code fences get Shiki highlighting;
raw HTML (`<figure class="fig fig--wide aes">…`) is allowed for data figures.
```

## Deploy to GitHub Pages

1. Push this project to GitHub (branch `main`).
2. Repo **Settings → Pages → Source: GitHub Actions**.
3. Push — the included workflow builds and deploys automatically.

### Current deployment URL

This site is served as a GitHub Pages project page at
**https://yasharian.github.io/yashi-blog/**:

- The workflow sets `BASE_PATH=/yashi-blog` and `site.url` in
  `src/lib/config.ts` is `https://yasharian.github.io/yashi-blog/`.
- Canonical/Open Graph/Twitter meta tags, RSS, `sitemap.xml` and
  `static/robots.txt` all use `https://yasharian.github.io/yashi-blog/`.
- There is no `static/CNAME` and no custom domain configured.

### Optional future reference (not currently active): custom domain `yasharian.ir`

`yasharian.ir` is **not configured** for this site right now. Do not add a
CNAME file or point DNS at GitHub Pages unless you decide to migrate; the
notes below are only a reference for that future change.

If you later switch to `https://yasharian.ir`:

1. Add `static/CNAME` containing exactly `yasharian.ir`.
2. Change `site.url` in `src/lib/config.ts` to `https://yasharian.ir/` and
   update the sitemap URL in `static/robots.txt` to
   `https://yasharian.ir/sitemap.xml`.
3. Custom domains are served from the site root, so the base path must be
   empty: remove/empty `BASE_PATH` in `.github/workflows/deploy.yml` (it must
   **not** stay `/yashi-blog` for a custom domain).
4. In GitHub, open **Settings → Pages → Custom domain**, enter
   `yasharian.ir`, and save. Do this before/while configuring DNS.
5. At the registrar/DNS provider, set these records:

   | Type | Name / Host | Value |
   | --- | --- | --- |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | CNAME | `www` | `yasharian.github.io` |

   Optional IPv6 records:

   | Type | Name / Host | Value |
   | --- | --- | --- |
   | AAAA | `@` | `2606:50c0:8000::153` |
   | AAAA | `@` | `2606:50c0:8001::153` |
   | AAAA | `@` | `2606:50c0:8002::153` |
   | AAAA | `@` | `2606:50c0:8003::153` |

   GitHub Pages does **not** host DNS or provide nameservers; keep the
   domain at its registrar/DNS provider and keep the registrar's nameservers.
6. Once DNS resolves and GitHub issues the certificate, enable **Enforce
   HTTPS** in **Settings → Pages**.
7. Verify DNS:

   ```bash
   # Apex A records — expect the four 185.199.10x.153 addresses
   dig +short yasharian.ir A

   # www CNAME — expect yasharian.github.io.
   dig +short www.yasharian.ir CNAME

   # Optional AAAA records
   dig +short yasharian.ir AAAA
   ```

### ⚠️ Change before deploying

| What | Where | To what |
| --- | --- | --- |
| Canonical site URL | `src/lib/config.ts` → `site.url` | `https://yasharian.github.io/yashi-blog/` |
| Base path | `.github/workflows/deploy.yml` → `BASE_PATH` | `/yashi-blog` (project page; only empty for a root deployment such as a custom domain) |
| Custom domain file | `static/CNAME` | none currently; `yasharian.ir` only if the optional custom-domain migration is done |
| Giscus repo/IDs | `src/lib/config.ts` → `giscus` | values from https://giscus.app (enable Discussions first) |
| Author name | `src/lib/config.ts` → `site.author` | your name |
| About page text | `src/routes/about/+page.svelte` | your story |

Test the production build locally:
`BASE_PATH=/yashi-blog npm run build && npm run preview`. Check that
`build/CNAME` does not exist, canonical URLs start with
`https://yasharian.github.io/yashi-blog/`, and asset links include
`/yashi-blog/`.

## Structure

See [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) for the full design rulebook and the
annotated architecture. Short version: write in `src/posts/`, configure in `src/lib/config.ts`,
styles live in `src/app.css` (Tailwind v4 `@theme` + custom layers) and
`src/lib/styles/figures.css`, and the markdown pipeline is build-time-only in
`src/lib/server/` — do not import it from components or non-server loads.

## Fonts

Fira Code (mono-first — it carries headings, body, nav, everything), self-hosted via
Fontsource — no external font requests. Dark is the default theme (`#1C2626` canvas);
light (`#F2E8E2` paper) applies via the header toggle or OS preference when no explicit
theme is stored. Separation comes from 1px hairlines, never shadows.
