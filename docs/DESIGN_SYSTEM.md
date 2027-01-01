# Yashi Days — Design System & Architecture

The full rulebook for how this blog looks and how its markdown pipeline works.
Short version from the README: write in `src/posts/`, configure in
`src/lib/config.ts`, styles in `src/app.css` and `src/lib/styles/figures.css`,
markdown pipeline is build-time-only in `src/lib/server/`.

The visual language is **warm, paper-and-ink, terminal-inspired** — deliberately
modeled on the Letta research index: mono-first typography, a muted terracotta
accent, hairline structure, cardless layouts, imagery that does narrative work.

## 1. Principles

1. **Terminal, not dashboard.** Fira Code carries everything (headings, body,
   nav). Structure reads through hairlines and typographic hierarchy — never
   through boxes, shadows or fills.
2. **One accent, used sparingly.** Terracotta (`#E8C4B8` dark / `#96543A`
   light) marks dates, active states and a few key moments. Everything else
   is warm text on deep teal-ink (`#1C2626`) or warm paper (`#F2E8E2`).
3. **Hairlines are the only border width.** 1px borders replace elevation:
   no drop shadows, no soft blur rings. In dark mode (`#1C2626` canvas), a
   slightly lighter hairline ring is the sole surface separator.
4. **Cardless by default.** Entries are rows in a single-column index,
   separated by hairline rules. Cards/boxes exist only where the box itself
   is the interaction (pagination, buttons).
5. **Imagery must do narrative work.** A full-bleed, grainy, orange-sky
   landscape sits under the home heading; each essay gets a matching poster
   scene. If an image could be removed without loss, it is too weak.
6. **Dark by default, toggleable.** `:root` holds the dark palette; light
   applies via `[data-theme="light"]` or OS preference when no explicit
   `data-theme="dark"` is set. The header toggle persists to localStorage and
   an inline head script applies the stored theme before first paint.
7. **Zero client bloat.** No analytics, no external fonts (Fontsource,
   self-hosted), no client-side markdown. The heaviest permitted client chunk
   is ≈33 kB.

## 2. Palette

Tokens are defined once in `@theme` (src/app.css) as the dark palette and
overridden for light under `:root[data-theme='light']` and
`@media (prefers-color-scheme: light) { :root:not([data-theme='dark']) }`.
Always style with semantic tokens (`bg-bg`, `bg-surface`, `bg-surface-2`,
`text-text`, `text-muted`, `text-faint`, `border-line`, `border-line-subtle`,
`bg-accent`, `text-accent-hover`, `text-accent-ink`…) — never hardcode hex
values in components.

| Token | Light | Dark | Used for |
| --- | --- | --- | --- |
| `bg` | `#F2E8E2` | `#1C2626` | page background |
| `surface` | `#EADCD4` | `#222E2E` | inset panels |
| `surface-2` | `#E2D2C8` | `#283636` | raised fills, inline + block code |
| `line` | `#C2AEA3` | `#3A4646` | canonical hairline border |
| `line-subtle` | `#D8C8BF` | `#2E3A3A` | dense hairlines (tables, prose rules) |
| `text` | `#1C2626` | `#E8E6E1` | primary text |
| `muted` | `#6B5C54` | `#8A9695` | secondary text |
| `faint` | `#9A887D` | `#5C6868` | tertiary text |
| `accent` | `#96543A` | `#E8C4B8` | links, dates, active states |
| `accent-hover` | `#7C442E` | `#F0D3C8` | accent hover / emphasized |
| `accent-ink` | `#F2E8E2` | `#1C2626` | text on accent backgrounds |
| `success` | `#15803D` | `#4ADE80` | success status |
| `warning` | `#B45309` | `#FBBF24` | warning status |
| `error` | `#B91C1C` | `#F87171` | error status |
| `info` | `#1D4ED8` | `#60A5FA` | informational status |
| `selection` | `#96543A33` | `#E8C4B833` | `::selection` fill |
| `focus` | `#96543A` | `#E8C4B8` | focus ring |

On `accent` backgrounds, always use `text-accent-ink` for text.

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
- Header: `h-14`, `sticky`, `bg-bg/90 backdrop-blur`, `border-b border-line`
- Footer: a full-bleed 16:9 artwork band at the top (`footerArt`,
  `h-[36vh] min-h-56 object-bottom` so the composed subject stays on the band's
  lower edge) closed by a single `border-b border-line`, then a `max-w-4xl`
  four-column grid (`1.6fr 1fr 1fr 1fr` from `lg`) — hairlines only, no shadows
  or cards
- Content column: `max-w-4xl` for the page frame, `max-w-3xl` for prose,
  `max-w-2xl` for descriptions — the narrow, dense research-index width

## 5. Components inventory

| Component | Path | Notes |
| --- | --- | --- |
| `Seo` | `src/lib/components/Seo.svelte` | svelte-meta-tags wrapper; appends `— Yashi Days` to titles on all pages except `/` |
| `Header` | `src/lib/components/Header.svelte` | mono nav from `$lib/config`, active link = accent text; wordmark with blinking cursor; `[rss]` link |
| `Footer` | `src/lib/components/Footer.svelte` | full-bleed 16:9 artwork band (`footerArt`, `object-bottom`, `border-b border-line`) above a 4-column grid — brand (`Logo` + name/author/©) · `page` · `links` · `projects`; destinations from `$lib/config`, empty `href`s hidden, external links open in a new tab |
| `Hero` | `src/lib/components/` | full-bleed hero scene under the home heading (hairline-framed) |
| `PostCard` | `src/lib/components/` | hairline-ruled index row: date (accent) · reading time · `[tags]` · title · description |
| `PostList` | `src/lib/components/` | single-column index with hairline dividers (no grid, no cards) |
| `Pagination` | `src/lib/components/` | path-based: page 1 = `/`, page n = `/page/n`; flat bordered buttons; hidden when `pageCount <= 1` |
| `TagChips` | `src/lib/components/` | bracketed `[tag]` mono text linking to `/tags/<tag>` |
| `TableOfContents` | `src/lib/components/` | h2/h3, sticky in post aside, 1px accent rail for active item |
| `ReadingProgress` | `src/lib/components/` | scroll bar, post pages only |
| `PostPoster` | `src/lib/components/` | resolves `poster` frontmatter (fallback: `cover`) to `static/img/<file>`, rendered as a 16:9 frame above the post title; renders nothing when unset |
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
- `.fig--bleed` — home hero (used by `Hero` with `.full-bleed`)

## 7. Code highlighting

Shiki runs **at build time** inside `svelte.config.js` (mdsvex highlight
option), dual themes `github-light` / `github-dark` with `defaultColor: false`,
so tokens emit both `--shiki-light` / `--shiki-dark` variables and CSS switches
them with the same `data-theme` / OS-preference selectors as the palette.
Code blocks use `surface-2` as their background. Unknown languages fall back
to plain text instead of failing the build.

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
│   ├── config.ts              site/nav/POSTS_PER_PAGE/giscus/footer — the only config surface
│   ├── types.ts               PostMeta / TocItem / TagSummary (shared, server-safe to import)
│   ├── server/                BUILD-TIME ONLY (node:fs). Never import elsewhere.
│   │   ├── posts.ts           scans src/posts/*.md, frontmatter, reading time, tag index
│   │   └── markdown.ts        TOC extraction (github-slugger, fence-aware)
│   ├── components/            see §5
│   ├── styles/figures.css     figure classes (imported by app.css)
│   └── utils/                 u()/absolute() base-path helpers, formatDate, paginate
├── posts/*.md                 the essays (frontmatter: title, date, description, tags, poster? / legacy cover?)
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
└── static/img/                poster/cover + hero + footer SVG scenes (generated by scripts/gen_svg_art.py)
```

## 10. Rules

1. **Server-only boundary.** Anything under `src/lib/server/` must not be
   imported from components, universal loads (`+page.ts`) or client code. It
   reads the filesystem and only runs during prerender.
2. **Base path everywhere.** Internal links go through `u(path)`
   (`$lib/utils/urls`); canonical/absolute URLs go through `absolute(path)`.
   Never write a raw `/posts/…` href. The deploy workflow injects
   `BASE_PATH=/yashi-blog` for this project page (empty only for root
   deployments such as `user.github.io` repos or a future custom domain);
   `urls.ts` resolves internal links from `$app/paths` (`base`) and static
   files with `asset()`. `site.url` is the full public base URL
   (`https://yasharian.github.io/yashi-blog/`); `absolute()` does not
   duplicate the base path when it is already a suffix of `site.url`.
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
