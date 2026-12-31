# Yashi Block — Design System & Architecture

The full rulebook for how this blog looks and how its markdown pipeline works.
Short version from the README: write in `src/posts/`, configure in
`src/lib/config.ts`, styles in `src/app.css` and `src/lib/styles/figures.css`,
markdown pipeline is build-time-only in `src/lib/server/`.

## 1. Principles

1. **Warm paper, not dashboard white.** The palette is a warm off-white paper
   with terracotta accents. It should feel like a well-kept notebook.
2. **One column of prose, everything else is furniture.** The reading column is
   `max-w-3xl` (48rem). Navigation, TOC and cards are subordinate.
3. **System dark mode, no toggle.** `prefers-color-scheme` flips semantic CSS
   variables; utilities like `bg-paper` / `text-ink` follow automatically.
4. **Zero client bloat.** No analytics, no external fonts (Fontsource,
   self-hosted), no client-side markdown. The heaviest permitted client chunk
   is ≈33 kB.

## 2. Palette

Tokens are defined once in `@theme` (src/app.css) and flipped for dark mode
under `@media (prefers-color-scheme: dark)`. Always style with semantic tokens
(`bg-paper`, `bg-surface`, `text-ink`, `text-muted`, `border-line`,
`bg-accent`…) — never hardcode hex values in components.

| Token | Light | Dark | Used for |
| --- | --- | --- | --- |
| `paper` | `#faf6ef` | `#161311` | page background |
| `surface` | `#fffdf8` | `#1e1a17` | cards, raised elements |
| `ink` | `#29241d` | `#eae3d6` | primary text |
| `muted` | `#756b5e` | `#a89e8f` | secondary text |
| `line` | `#e7dfd1` | `#2e2823` | borders, dividers |
| `accent` | `#b4531f` | `#e69258` | links, highlights, active states |
| `accent-strong` | `#8f3f13` | `#f2b184` | accent hover / emphasized |
| `accent-soft` | `#f5e6d8` | `#2b211a` | chips, soft backgrounds |
| `codebg` | `#f3eee4` | `#211c18` | inline + block code |

On `accent` backgrounds, always use `text-[#fffdf8]` for text.

## 3. Typography

| Role | Font | Notes |
| --- | --- | --- |
| Body & UI | Inter (400/500/600/700) | `--font-sans` |
| Code | Fira Code (400/600) | `--font-mono` |

Scale (Tailwind defaults unless noted):

- Page h1: `text-3xl sm:text-4xl font-semibold tracking-tight`
- Post body: `.prose` base `1.0625rem/1.75`
- Prose h2: `1.5em`, bottom hairline; h3: `1.2em` — both get
  `scroll-margin-top: 5.5rem` so sticky-header anchors land correctly
- Small caps labels: `text-xs uppercase tracking-widest text-accent`
- Meta text (dates, reading time): `text-sm text-muted`

## 4. Shape & elevation

- Cards: `rounded-2xl border border-line bg-surface shadow-card`, hover
  `hover:-translate-y-0.5`
- Chips/buttons: `rounded-lg`; tag chips use `.tag-chip` (app.css)
- Progress bar: `h-0.5 bg-accent`, fixed to viewport top (`z-50`)
- Header: `h-14`, `sticky`, `bg-paper/85 backdrop-blur`, `border-b border-line`

## 5. Components inventory

| Component | Path | Notes |
| --- | --- | --- |
| `Seo` | `src/lib/components/Seo.svelte` | svelte-meta-tags wrapper; appends `— Yashi Block` to titles on all pages except `/` |
| `Header` / `Footer` | `src/lib/components/` | nav from `$lib/config`; RSS icon links to `/rss.xml` |
| `PostCard` | `src/lib/components/` | date · reading time · title · description · tags |
| `PostList` | `src/lib/components/` | 1-col mobile, 2-col `sm:` |
| `Pagination` | `src/lib/components/` | path-based: page 1 = `/`, page n = `/page/n`; hidden when `pageCount <= 1` |
| `TagChips` | `src/lib/components/` | `#tag` chips linking to `/tags/<tag>` |
| `TableOfContents` | `src/lib/components/` | h2/h3, sticky in post aside, IntersectionObserver active state |
| `ReadingProgress` | `src/lib/components/` | scroll bar, post pages only |
| `PostCover` | `src/lib/components/` | enhanced-img `?enhanced` glob over `src/lib/assets/posts/`; renders nothing when no cover |
| `Comments` | `src/lib/components/` | giscus; renders nothing until IDs are set in config |

## 6. Figures in posts

Raw HTML is allowed inside markdown bodies for data figures. Classes live in
`src/lib/styles/figures.css`:

```html
<figure class="fig fig--wide aes">
  <img src="…" alt="…" />
  <figcaption>Caption under the image</figcaption>
</figure>
```

- `.fig` — base: rounded, bordered image, muted centered caption
- `.fig--wide` — breaks 5rem out of the prose column on ≥768px
- `.aes` — warm accent bar under the image
- `.fig--hero` — cover rendering (used by `PostCover`)

## 7. Code highlighting

Shiki runs **at build time** inside `svelte.config.js` (mdsvex highlight
option), dual themes `github-light` / `github-dark` with `defaultColor: false`,
so tokens emit both `--shiki-light` / `--shiki-dark` variables and CSS switches
them under the same media query as the palette. Unknown languages fall back to
plain text instead of failing the build.

## 8. Anchors, footnotes & the TOC contract

`rehype-slug` generates heading ids; `src/lib/server/markdown.ts` extracts the
h2/h3 outline with **the same slugger library (github-slugger)**, skipping
fenced code blocks and stripping inline markdown. Because both sides walk
headings in document order, `toc[].id` always matches the rendered `id`.

GFM footnotes (`[^1]` … `[^1]: text`) are rewritten into raw HTML by the
`gfm-footnotes` preprocessor in `svelte.config.js` — mdsvex 0.11 runs user
remark plugins after parsing, so parse-time remark-gfm constructs (footnotes)
cannot apply there. The preprocessor is fence-aware and renders:

- references as `<sup id="fnref-x"><a class="footnote-ref" href="#fn-x">X</a></sup>`
- the NOTES section as `<section class="footnotes"><ol><li id="fn-x">…</li></ol></section>`,
  styled by `.prose .footnotes` (uppercase "Notes" heading, backrefs included).

GFM tables, strikethrough and tasklists work natively via mdsvex's micromark
pipeline.

## 9. Architecture map

```text
src/
├── app.css                    Tailwind v4 @theme + .prose + .tag-chip + Shiki CSS
├── app.html                   shell, color-scheme meta
├── lib/
│   ├── config.ts              site/nav/POSTS_PER_PAGE/giscus — the only config surface
│   ├── types.ts               PostMeta / TocItem / TagSummary (shared, server-safe to import)
│   ├── server/                BUILD-TIME ONLY (node:fs). Never import elsewhere.
│   │   ├── posts.ts           scans src/posts/*.md, frontmatter, reading time, tag index
│   │   └── markdown.ts        TOC extraction (github-slugger, fence-aware)
│   ├── components/            see §5
│   ├── styles/figures.css     figure classes (imported by app.css)
│   └── utils/                 u()/absolute() base-path helpers, formatDate, paginate
├── posts/*.md                 the essays (frontmatter: title, date, description, tags, cover?)
├── routes/
│   ├── +layout.ts             prerender = true (whole site is static)
│   ├── +layout.svelte         fonts, Header/Footer, ReadingProgress
│   ├── +page.svelte           home = page 1
│   ├── page/[n]/              pagination pages (n ≥ 2)
│   ├── posts/[slug]/          post page: body via import.meta.glob, TOC aside, giscus
│   ├── tags/, tags/[tag]/     tag index and per-tag listing
│   ├── about/                 about page
│   ├── rss.xml/+server.ts     prerendered RSS 2.0
│   └── sitemap.xml/+server.ts prerendered sitemap (posts, tags, pages)
└── lib/assets/posts/          cover images (avif/jpg/png/webp), referenced by `cover`
```

## 10. Rules

1. **Server-only boundary.** Anything under `src/lib/server/` must not be
   imported from components, universal loads (`+page.ts`) or client code. It
   reads the filesystem and only runs during prerender.
2. **Base path everywhere.** Internal links go through `u(path)`
   (`$lib/utils/urls`); canonical/absolute URLs go through `absolute(path)`.
   Never write a raw `/posts/…` href. The deploy workflow injects
   `BASE_PATH=/<repo-name>` for project pages; `urls.ts` reads it via
   `process.env` on the server and `import.meta.env.BASE_URL` on the client.
3. **Pagination is path-based.** Query-string pagination cannot be prerendered.
   `/page/[n]` enumerates its entries at build time; pages appear
   automatically once there are more posts than `POSTS_PER_PAGE`.
4. **Titles through `Seo`.** No manual `<title>` in pages except the layout
   fallback; `Seo` owns canonical, OpenGraph and Twitter tags.
5. **Dates are strings.** Frontmatter dates stay `YYYY-MM-DD` strings end-to-end
   and are formatted with the deterministic `formatDate` (no
   `toLocaleDateString` — it breaks hydration parity).
6. **Design tokens only.** New colors become `@theme` variables (both modes) or
   they don't ship.
7. **Trailing slashes.** Pages use `trailingSlash: 'always'`
   (directory/`index.html` output — most robust on GitHub Pages); the `rss.xml`
   and `sitemap.xml` endpoints stay extensionless.
