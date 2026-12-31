# Yashi Days — Design System & Architecture

The full rulebook for how this blog looks and how its markdown pipeline works.
Short version from the README: write in `src/posts/`, configure in
`src/lib/config.ts`, styles in `src/app.css` and `src/lib/styles/figures.css`,
markdown pipeline is build-time-only in `src/lib/server/`.

The visual language is **neo-brutalist, terminal-inspired** — deliberately
modeled on the Letta research index: mono-first typography, one orange accent,
hairline structure, cardless layouts, imagery that does narrative work.

## 1. Principles

1. **Terminal, not dashboard.** Fira Code carries everything (headings, body,
   nav). Structure reads through hairlines and typographic hierarchy — never
   through boxes, shadows or fills.
2. **One accent, used sparingly.** "Radioactive" orange `#EB5D00` marks dates,
   active states and a few key moments. Everything else is neutral ink on
   cool grey.
3. **Hairlines are the only border width.** 1px borders replace elevation:
   no drop shadows, no soft blur rings. In dark mode (`#202020` canvas), a
   slightly lighter hairline ring is the sole surface separator.
4. **Cardless by default.** Entries are rows in a single-column index,
   separated by hairline rules. Cards/boxes exist only where the box itself
   is the interaction (pagination, buttons).
5. **Imagery must do narrative work.** A full-bleed, grainy, orange-sky
   landscape sits under the home heading; each essay gets a matching cover
   scene. If an image could be removed without loss, it is too weak.
6. **System dark mode, no toggle.** `prefers-color-scheme` flips semantic CSS
   variables; utilities like `bg-paper` / `text-ink` follow automatically.
7. **Zero client bloat.** No analytics, no external fonts (Fontsource,
   self-hosted), no client-side markdown. The heaviest permitted client chunk
   is ≈33 kB.

## 2. Palette

Tokens are defined once in `@theme` (src/app.css) and flipped for dark mode
under `@media (prefers-color-scheme: dark)`. Always style with semantic tokens
(`bg-paper`, `bg-surface`, `text-ink`, `text-muted`, `border-line`,
`bg-accent`…) — never hardcode hex values in components.

| Token | Light | Dark | Used for |
| --- | --- | --- | --- |
| `paper` | `#d3d7db` | `#202020` | page background (cool pale grey / near-black) |
| `surface` | `#c9ced2` | `#282828` | inset panels |
| `raised` | `#dde0e3` | `#303030` | hover fills on grey areas |
| `ink` | `#191c1e` | `#e9ebec` | primary text |
| `muted` | `#565c61` | `#a2a8ad` | secondary text |
| `line` | `#8e8e8e` | `#43474a` | canonical hairline border |
| `line-soft` | `#adb2b6` | `#333739` | dense hairlines (tables, prose rules) |
| `accent` | `#eb5d00` | `#ff6a0a` | links, dates, active states — the only color |
| `accent-strong` | `#c24e00` | `#ff8333` | accent hover / emphasized |
| `accent-soft` | `rgb(235 93 0 / 0.12)` | `rgb(255 106 10 / 0.14)` | subtle accent fills |
| `codebg` | `#c4c9cd` | `#262626` | inline + block code |

On `accent` backgrounds, always use `text-white` for text.

## 3. Typography

Mono-first: Fira Code is the voice of the whole site ("robotic feel") —
headings, body, nav, meta. Ligatures and the uniform grid give the page its
terminal character.

| Role | Font | Notes |
| --- | --- | --- |
| Everything | Fira Code (400/500/600/700) | `--font-sans` = `--font-mono` |

Scale (Tailwind defaults unless noted):

- Page h1: `text-3xl sm:text-4xl font-semibold tracking-tight`, short titles
  carry a literal `#` prefix (`# tags`, `# all essays`) like the research index
- Eyebrow labels: `text-xs text-accent` with a `//` comment prefix
- Post body: `.prose` base `0.9375rem/1.8` — small, tight, narrow column
- Prose h2: `1.3em`, bottom hairline, rendered with an accent `# ` prompt;
  h3: `1.1em` with `## ` — both get `scroll-margin-top: 5.5rem` so
  sticky-header anchors land correctly
- Meta text (dates, reading time): `text-xs text-muted`; entry dates are
  `text-accent` (dates are prominently featured, research-index style)

## 4. Shape & elevation

- **No cards, no shadows, no lift-on-hover.** Post entries are hairline-ruled
  rows (`border-b border-line`); hover is a 200ms color shift only
- Buttons/pagination: `rounded-md border border-line`, flat; hover shifts
  border/text to accent over 200ms
- Motion: 200ms color transitions + one memorable motion — the blinking
  terminal cursor after the wordmark (disabled under `prefers-reduced-motion`)
- Progress bar: `h-0.5 bg-accent`, fixed to viewport top (`z-50`)
- Header: `h-14`, `sticky`, `bg-paper/90 backdrop-blur`, `border-b border-line`
- Content column: `max-w-4xl` for the page frame, `max-w-3xl` for prose,
  `max-w-2xl` for descriptions — the narrow, dense research-index width

## 5. Components inventory

| Component | Path | Notes |
| --- | --- | --- |
| `Seo` | `src/lib/components/Seo.svelte` | svelte-meta-tags wrapper; appends `— Yashi Days` to titles on all pages except `/` |
| `Header` / `Footer` | `src/lib/components/` | mono nav from `$lib/config`, active link = accent text; wordmark with blinking cursor; `[rss]` link |
| `Hero` | `src/lib/components/` | full-bleed hero scene under the home heading (hairline-framed) |
| `PostCard` | `src/lib/components/` | hairline-ruled index row: date (accent) · reading time · `[tags]` · title · description |
| `PostList` | `src/lib/components/` | single-column index with hairline dividers (no grid, no cards) |
| `Pagination` | `src/lib/components/` | path-based: page 1 = `/`, page n = `/page/n`; flat bordered buttons; hidden when `pageCount <= 1` |
| `TagChips` | `src/lib/components/` | bracketed `[tag]` mono text linking to `/tags/<tag>` |
| `TableOfContents` | `src/lib/components/` | h2/h3, sticky in post aside, 1px accent rail for active item |
| `ReadingProgress` | `src/lib/components/` | scroll bar, post pages only |
| `PostCover` | `src/lib/components/` | resolves `cover` frontmatter to `static/img/<file>`; renders nothing when unset |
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

- `.fig` — base: hairline-bordered image, square corners, muted centered caption
- `.fig--wide` — breaks 5rem out of the prose column on ≥768px
- `.aes` — single accent rule under the image
- `.fig--hero` — cover rendering (used by `PostCover`)
- `.fig--bleed` — home hero (used by `Hero` with `.full-bleed`)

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
├── app.css                    Tailwind v4 @theme + .prose + .full-bleed + Shiki CSS
├── app.html                   shell, color-scheme + theme-color metas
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
│   ├── +page.svelte           home = page 1 (heading + full-bleed hero + index)
│   ├── page/[n]/              pagination pages (n ≥ 2)
│   ├── posts/[slug]/          post page: body via import.meta.glob, TOC aside, giscus
│   ├── tags/, tags/[tag]/     tag index and per-tag listing
│   ├── about/                 about page
│   ├── rss.xml/+server.ts     prerendered RSS 2.0
│   └── sitemap.xml/+server.ts prerendered sitemap (posts, tags, pages)
└── static/img/                cover + hero SVG scenes (generated by scripts/gen_svg_art.py)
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
