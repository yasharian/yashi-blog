# Yashi Days — Design System & Rules

**This file is the single authoritative design rulebook for this repository.**
It documents the real, current visual system and the boundaries future changes
must not cross. `README.md` and inline code comments are summaries; when they
disagree with this file, this file wins (and the disagreement is a bug to fix).

> **Rule of change:** if a visual change is deliberate, update this document in
> the same commit. If a change to code, CSS, or content would violate a rule
> below, stop and either don't make it, or make the case in this file first.

The visual language is **warm, paper-and-ink, terminal / research-index** —
modeled on the Letta research index: mono-first typography (Fira Code), a muted
terracotta accent, hairline structure (1px borders only), cardless layouts,
square corners, flat surfaces, restrained terminal-paced motion, and imagery
that does narrative work.

---

## 0. Non-negotiables (TL;DR)

| # | Rule |
| --- | --- |
| 1 | **Fira Code everywhere.** One typeface family, self-hosted via Fontsource. `--font-sans = --font-mono`. MUST NOT add another font. |
| 2 | **Hairlines only.** Structural borders are **1px** (`border-line` / `border-line-subtle`). MUST NOT add 2px+ borders, double borders, or "chunky" frames. |
| 3 | **Flat and cardless by default.** No `box-shadow`, no drop shadows, no hard offset shadows, no glow rings, no lift/pop hovers. Elevation does not exist; separation is hairlines + spacing + typography. |
| 4 | **Square corners**, except interactive controls (`rounded-md` on buttons, pagination, theme toggle), inline code (`4px`), code blocks (`6px`), and 24px project icons (`rounded-sm`). |
| 5 | **Tokens only.** Colors come from the Tailwind v4 `@theme` tokens in `src/app.css`. MUST NOT hardcode hex/rgb/hsl in components, routes, or new CSS. |
| 6 | **One accent, used sparingly** (terracotta `#96543A` light / `#E8C4B8` dark) for dates, eyebrows, active nav, links, hover states, list markers, progress bar. Text on accent fills uses `text-accent-ink`. |
| 7 | **Dark is the default;** light applies via `:root[data-theme='light']` or OS preference when `data-theme='dark'` is not set. The pre-paint script in `app.html` prevents theme flash. |
| 8 | **"Neo-brutalist" is an attitude, not a skin.** Allowed accents: literal `#` / `//` prompt glyphs, `[tag]` brackets, index numbering, the hairline directory grid, flat bordered controls. MUST NOT become boxed cards, thick borders, hard offset shadows, or bouncy motion. |
| 9 | **Restrained motion only.** 200ms color transitions, small fade/rise entrances, blinking cursor, subtle hero zoom. No bounce, overshoot, spring, scale press, translate pop, or shadow pop. Always respect `prefers-reduced-motion`. |
| 10 | **Docs shell `max-w-6xl`** (`px-4 sm:px-6`): fixed left sidebar (`w-64`, `lg+`) + content column + right TOC (`w-60`, posts). Prose `max-w-3xl`, descriptions `max-w-2xl`. |
| 11 | **Header is sticky `h-14`** with a hairline bottom rule, always visible on every route. Search trigger (`⌘K` palette) + hamburger (mobile drawer, `<lg`) + nav + ThemeToggle + `[rss]`. |
| 12 | **Footer keeps its artwork band and a grid that is ≥ 2 columns on mobile** (2 cols; 4-col `1.6fr 1fr 1fr 1fr` from `lg`). MUST NOT stack to a single column. |
| 13 | **Post posters are separate from prose figures.** 16:9 poster above the title via frontmatter `poster` (`cover` fallback), styled with `.post-poster`, never `.fig`. |
| 14 | **Every internal URL goes through `u()`**, every `static/` asset through `assetUrl()`, every canonical URL through `absolute()`. Deployment base path is `/yashi-blog`. |

---

## 1. Visual language & drift guardrails

The site reads as a **printed research index rendered by a terminal**: warm
paper (light) or deep teal-ink (dark), monospaced text in a tight column,
hairline rules instead of boxes, and one accent color that punctuates.

### 1.1 What the system is

- **Terminal, not dashboard.** Headings, body, nav, metadata, buttons — all
  Fira Code. Hierarchy comes from size, weight, tracking, color (`text`,
  `muted`, `faint`, `accent`), and 1px rules.
- **Editorial, not app.** Entries are rows in a single-column index. Nothing
  floats above the page; nothing pretends to be a separate physical object.
- **Quiet chrome, strong imagery.** UI stays flat and monospaced; the
  atmospheric generated artwork (hero, footer band, post posters) carries the
  emotion.
- **Warm, not neon.** Palette is paper/ink/terracotta. No pure white, no pure
  black, no neon, no gradients as decoration.

### 1.2 What "neo-brutalist" means here (and what it must never mean)

The repo's commit history and README sometimes use the phrase
"neo-brutalist". In this codebase it refers **only** to structural honesty and
raw, flat typographic gestures inside the hairline system:

- literal prompt glyphs: `#` page headings, `//` eyebrows, `##` prose headings;
- bracketed metadata: `[tag]`, `[rss]`;
- index numbering (`01`, `02`, …) in the tag directory;
- the hairline **directory grid** on `/tags` (1px grid lines, hover fill
  `bg-surface`, no card shells);
- flat `rounded-md` bordered controls (pagination, theme toggle, 404 CTA).

It MUST NOT drift into the usual neo-brutalist skin. The following are
**explicitly rejected** (do not reintroduce them):

- 2px / 3px / 4px structural borders (`border-2`, `border-4`, "thick" frames);
- hard offset shadows (`shadow-[4px_4px_0_…]`), drop shadows, glow rings;
- boxed "brutal cards" or panels with a visible background shell + border +
  shadow (post rows, tag list, archives must stay hairline rows/grid cells);
- chunky rectangular buttons with press-down/pressy translate animations;
- bouncy, springy, wobbling, or exaggerated hover/press motion;
- alt "brutal" card variants (e.g. a `variant="brutal"` on `PostCard` /
  `PostList` — must not exist);
- bright "radioactive" orange (`#EB5D00` is retired) or any second accent.

### 1.3 Drift red flags (reject a change if you see these)

- A new hex value, rgb(), or named color in a `.svelte` file or new CSS block.
- `shadow-*`, `drop-shadow-*`, `ring-*` used as decoration, `border-2` /
  `border-4`, `rounded-lg` / `rounded-xl` / `rounded-full` on page surfaces.
- A post list item wrapped in a border + padding + background "card".
- A hover that translates, scales (other than the hero image's 1.015), rotates,
  or changes shadow.
- A new font import or external font request.
- Motion with `cubic-bezier` overshoot, `bounce`, `elastic`, `spring`, or
  durations > 700ms that are not the hero image push-in.
- A second accent color, a gradient fill, or a colored page section.
- Footer collapsing to one column on narrow screens.
- A poster/cover image rendered through `.fig` classes, or an inline prose
  figure rendered as `.post-poster`.
- Raw `/posts/...` hrefs or hardcoded `/yashi-blog` strings in components.

---

## 2. Color & theming

### 2.1 Tokens

Tokens are declared once in `@theme` in `src/app.css` as the **dark palette on
`:root`**, overridden for light in `:root[data-theme='light']` and in
`@media (prefers-color-scheme: light) { :root:not([data-theme='dark']) }`.
Always style with semantic utilities (`bg-bg`, `bg-surface`, `bg-surface-2`,
`text-text`, `text-muted`, `text-faint`, `text-accent`, `text-accent-hover`,
`text-accent-ink`, `border-line`, `border-line-subtle`, `bg-accent`, `bg-focus`,
`bg-selection`) or `var(--color-*)` in custom CSS.

| Token | Light | Dark (default) | Used for |
| --- | --- | --- | --- |
| `bg` | `#F2E8E2` | `#1C2626` | page background |
| `surface` | `#EADCD4` | `#222E2E` | inset panels, tag-row hover fill |
| `surface-2` | `#E2D2C8` | `#283636` | raised fills, inline code, code blocks, poster placeholder |
| `line` | `#C2AEA3` | `#3A4646` | canonical 1px hairline border |
| `line-subtle` | `#D8C8BF` | `#2E3A3A` | dense hairlines (tables, prose rules, code borders, TOC rail) |
| `text` | `#1C2626` | `#E8E6E1` | primary text |
| `muted` | `#6B5C54` | `#8A9695` | secondary text, nav inactive, descriptions |
| `faint` | `#9A887D` | `#5C6868` | tertiary text (directory index numbers) |
| `accent` | `#96543A` | `#E8C4B8` | links, dates, eyebrows, active states, hover |
| `accent-hover` | `#7C442E` | `#F0D3C8` | accent hover / emphasized link |
| `accent-ink` | `#F2E8E2` | `#1C2626` | text on accent fills (current pagination page) |
| `success` | `#15803D` | `#4ADE80` | status |
| `warning` | `#B45309` | `#FBBF24` | status |
| `error` | `#B91C1C` | `#F87171` | status |
| `info` | `#1D4ED8` | `#60A5FA` | status |
| `selection` | `#96543A33` | `#E8C4B833` | `::selection` |
| `focus` | `#96543A` | `#E8C4B8` | `:focus-visible` outline |

**Rules**

- MUST use `text-accent-ink` on any `bg-accent` surface.
- MUST NOT put body copy on `bg-accent`; accent fills are reserved for the
  current pagination page and hover states of bordered CTAs.
- MUST add new colors as tokens in `@theme` **and** in both light overrides
  before shipping; a color that exists in only one mode is a bug.
- MUST NOT hardcode hex in `.svelte` files or new CSS rules. The only allowed
  places outside token definitions are:
  - `app.html` `<meta name="theme-color">` values (`#F2E8E2` light,
    `#1C2626` dark) — keep them in sync with `bg` if `bg` ever changes;
  - the light-mode logo override `#1c2626` in `app.css` (see §2.3);
  - Shiki syntax token variables (`--shiki-light` / `--shiki-dark`) emitted at
    build time.
- Accent is punctuation, not paint: no accent banners, no accent cards, no
  large accent-filled areas.

### 2.2 Dark default, light opt-in, zero flash

- `:root` is the dark palette; `color-scheme: dark`.
- Light applies when (a) the user explicitly toggled to light
  (`data-theme="light"`), or (b) the OS prefers light and the user has **not**
  explicitly chosen dark (`:root:not([data-theme='dark'])`).
- `src/app.html` contains an inline pre-paint script that reads
  `localStorage.getItem('theme')` (`'light'` or `'dark'`) and sets
  `document.documentElement.dataset.theme` before first paint. MUST NOT remove
  or defer this script; without it the page flashes the wrong theme.
- `ThemeToggle.svelte` toggles `dataset.theme`, persists to `localStorage`
  under the key `theme` (wrapped in try/catch for private mode), and syncs
  live OS changes only when no explicit theme is set. It also listens to
  `storage` events to stay in sync across tabs.
- `app.html` declares `<meta name="color-scheme" content="dark light">` and two
  `theme-color` metas keyed to `prefers-color-scheme`.
- Selection uses `bg-selection` + `text-text`. Focus uses a 2px `--color-focus`
  outline with 2px offset (`:focus-visible`) — this outline is an accessibility
  affordance, not a border, and is exempt from the 1px rule.

### 2.3 Brand mark (Logo) color

The logo (`src/lib/components/Logo.svelte`) is a single inline SVG silhouette
painted flat via `.logo-fill` (`fill: var(--logo-fill, currentColor)`,
`stroke: none`).

- **Dark mode:** accent fill = `--color-accent` (`#E8C4B8`, warm rose-terracotta)
  via `.logo-fill--accent`.
- **Light mode:** `.logo-fill--accent` overrides `--logo-fill` to the deep
  green ink `#1c2626` (the dark-mode canvas color) — in `:root[data-theme='light']`
  and inside the `prefers-color-scheme: light` block with
  `:root:not([data-theme='dark'])`.
- Header and footer brand marks use `currentColor` or the accent class as
  authored; masthead and footer use `logo-fill--accent` (so light mode shows
  deep green, dark mode shows `#E8C4B8`). MUST NOT hardcode the mark's fill in
  markup.
- The mark may animate only with the masthead `logo-rise` (500ms, 12px rise).

---

## 3. Typography

- **Fira Code** carries everything, weights 400 / 500 / 600 / 700, self-hosted
  via `@fontsource/fira-code` (imported in `src/routes/+layout.svelte`). No
  external font requests, no secondary typeface.
- `--font-sans` and `--font-mono` are both Fira Code with a monospace fallback
  stack.

### 3.1 Scale & roles

| Role | Classes / rules | Notes |
| --- | --- | --- |
| Brand masthead | `Logo` at `h-[clamp(180px,26vh,240px)]` | Home only, top-center, inside `#logo-masthead` (`aria-hidden="true"`), `pt-12 sm:pt-14 pb-2`; the navbar stays visible above it. |
| Page h1 | `text-3xl sm:text-4xl font-semibold tracking-tight` | Short/structural titles carry a literal `# ` prefix: `# Yashi Days`, `# all essays`, `# tags`, `#{tag}`. |
| Long editorial h1 (About) | same size classes, no `#` prefix | A question headline reads better without a prompt. |
| Post h1 | `text-2xl sm:text-3xl font-semibold leading-snug text-balance` | No `#` prefix; the title is the subject, not an index entry. |
| Eyebrow | `text-xs text-accent` | Always starts with `// `: `// a blog about good memories`, `// index`, `// tag`, `// archive`, `// about`, `// on this page`, `// newer`, `// older`. |
| Lead / description | `text-sm leading-relaxed text-muted`, `max-w-2xl` | Home description, post description, page intros. |
| Meta | `text-xs text-muted` | Dates/reading time row; dates are `text-accent`; separators are `·` (`aria-hidden`); tags are `text-xs` and bracketed `[tag]`. Counts and labels on the right use `ml-auto`. |
| Section h2 (cards/nav) | `text-base sm:text-lg leading-snug` | Post list title; hover/focus turns accent with a 1px accent underline. |
| Footer column heading | `text-xs tracking-wider text-muted uppercase` | `page`, `links`, `projects`. |
| 404 number | `text-6xl font-semibold tracking-tight text-accent` | |
| 404 h1 | `text-xl sm:text-2xl font-semibold leading-snug text-balance` | |

### 3.2 Prose (`.prose`, in `src/app.css`)

- Base: `0.9375rem` / `1.8`, `text-text`, `overflow-wrap: break-word`;
  vertical rhythm `> * + *` = `1.25em`, first child margin-top reset to 0.
- Rendered inside `max-w-3xl` on post and about pages.
- **h2** (`1.3em`, `margin-top: 2.2em`, `padding-bottom: 0.3em`, bottom
  `1px solid line-subtle`) gets an accent `# ` prompt via `::before`.
- **h3** (`1.1em`, `margin-top: 1.9em`, `## ` prompt) and **h4**
  (`1em`, `margin-top: 1.7em`, `### ` prompt) follow the same pattern.
- Prompts are absolutely positioned with `white-space: pre` and
  `user-select: none`; headings reserve matching `padding-left` (`2ch`,
  `3ch`, `4ch`) so wrapped lines hang-align under the heading text instead of
  sliding beneath the prompt. Headings use `line-height: 1.4`,
  `text-wrap: balance`, and `scroll-margin-top: 5.5rem` so anchors clear the
  sticky header. MUST NOT write the `#`/`##`/`###` prompts into markdown
  headings — CSS owns them.
- Links: accent, 1px underline with 40% accent underline color,
  `text-underline-offset: 3px`, hover `accent-hover` + solid underline, 200ms
  color transition (disabled under reduced motion).
- Lists: `ul` square markers, `ol` decimal, markers accent, `padding-left:
  1.4em`, `li + li` 0.4em; loose list blocks (`li > * + *`) 0.6em; nested
  lists 0.4em top margin.
- Blockquote: docs-style **callout** — `surface` fill, `line-subtle` hairline box, 2px accent left rail (the sanctioned exception), `6px` radius, `0.9em 1.1em` padding, `text-text` body; the first paragraph gets an accent `// ` glyph via `::before`. Zero inline/bottom margin (rhythm comes from `> * + *`), child spacing 0.75em.
- `hr`: `height: 0`, 1px `line-subtle` top border, `2.6em` vertical margin.
- Inline `code`: `surface-2` fill, 1px `line-subtle` border, `4px` radius,
  `0.85em`, `overflow-wrap: anywhere` + `box-decoration-break: clone` so long
  inline paths wrap cleanly.
- Fenced code: the build wraps every highlighted block in a
  `figure.code-block` with an accent `// <language>` `figcaption` eyebrow.
  `pre` uses `surface-2` fill, 1px `line-subtle` border, `6px` radius,
  `1rem 1.15rem` padding, `0.8125rem/1.65`, `tab-size: 2`, horizontal scroll
  with a thin token scrollbar (`scrollbar-color: line transparent`), and
  `overflow-y: hidden`; `pre code` is block-level and never wraps. Shiki dual
  themes (`github-light` / `github-dark`, `defaultColor: false`) emit
  `--shiki-light` / `--shiki-dark` with `--color-text` fallback; CSS switches
  by `data-theme` / OS preference. `.shiki` background is forced to
  `surface-2`. Language aliases (`ts`, `js`, `sh`, `text`, `plaintext`, …) are
  normalized; unknown languages fall back to plain text `// text`.
- Tables: the build wraps every GFM table in a
  `.table-scroll` region (`role="region"`, `aria-label="Scrollable table"`,
  `tabindex="0"`) so wide tables scroll horizontally inside the prose column
  on mobile without clipping. Cards/outer boxes are forbidden: hairline row
  rules only — `line` bottom rule under `th`, `line-subtle` rules between body
  rows, no rule after the last row, row hover fills `surface`. `0.875em`,
  `vertical-align: top`, `0.55em 0.8em` cell padding with the first column's
  left padding and last column's right padding zeroed so content aligns flush
  with the prose column edges. GFM `center` / `right` alignment attributes are
  honored. Header cells MUST NOT be forced `nowrap` (narrow two-column tables
  should wrap naturally; wide ones scroll).
- Footnotes: `.footnotes` gets a top `line-subtle` rule, muted `0.85em/1.7`,
  a `# notes` label via `::before`, list padding `1.4em`, and `scroll-margin-
  top: 5.5rem` on items/superscript anchors; references are superscript accent
  links (`0.75em`, `line-height: 0`), and backrefs are muted links that turn
  accent on hover.
- Task lists / strikethrough: `.contains-task-list` drops its marker
  (`padding-left: 1.4em` when nested); checkboxes are `0.9em`, accent-filled,
  and baseline-aligned. `del` is muted with a 1px strike.
- Images inside markdown **without a figure wrapper** (`.prose img:not(.fig img)`)
  are block-level, responsive (`max-width: 100%; height: auto`), and get a 1px
  `line` border; the selector is scoped so `.fig` rules from `figures.css`
  (including the `.aes` accent underline) are never overridden. Prefer `.fig`
  wrappers (§7.4).

---

## 4. Layout, width & responsive rules

### 4.1 Width scale

| Context | Width |
| --- | --- |
| Shell frame (header inner, docs flex row, footer inner) | `max-w-6xl` (`px-4 sm:px-6`) |
| Docs sidebar (left nav) | `w-64`, `hidden lg:block`, `sticky top-14`, hairline right rule |
| Prose column (post body, About) | `max-w-3xl` |
| Post header (meta, title, description, tags) | `max-w-3xl`, centered |
| Descriptions, home lead, 404 copy | `max-w-2xl` |
| Post TOC aside | `w-60`, `hidden lg:block`, offset by `gap-10` next to the prose column |

MUST NOT widen the shell beyond `max-w-6xl` or let prose run wider than
`max-w-3xl`. MUST NOT introduce multi-column post lists.

### 4.2 Shell & responsive behavior

- `body` has `overflow-x: clip`.
- Layout order: `<ReadingProgress />`, flex column `min-h-screen` → `Header` →
  docs flex row (`mx-auto max-w-6xl items-start px-4 sm:px-6`) = `Sidebar` +
  `<main class="min-w-0 flex-1 lg:pl-8">` (children wrapped in `{#key
  page.url.pathname}` + `.page-rise`) → `Footer`; `MobileDrawer` and
  `SearchPalette` render outside the column as fixed overlays.
- Breakpoints follow Tailwind defaults (`sm` 640px, `md` 768px, `lg` 1024px).
- Standard page header block: `py-10 sm:py-12` (post/tag/about use a
  breadcrumb row first); home intro: `pb-8 pt-8 sm:pb-10 sm:pt-10`.
- Mobile rules that MUST be preserved:
  - **Footer grid stays `grid-cols-2` on mobile** (`sm:` does not change it;
    `lg:` becomes `grid-cols-[1.6fr_1fr_1fr_1fr]`). It MUST NOT become one
    column at any width; at 2 columns the brand cell spans its own cell and the
    three link columns wrap naturally in `gap-x-6 gap-y-8`.
  - Post layout is single column with the TOC hidden below `lg`.
  - `.fig--wide` resets to full prose width below `md`.
  - PostCard tags move to their own row on mobile (`sm:hidden`) instead of
    squeezing the meta row.

### 4.3 Header (docs navbar)

- `<header>`: `sticky top-0 z-40 h-14`, `border-b border-line`, `bg-bg/90
  backdrop-blur`, inner `max-w-6xl` flex row, `px-4 sm:px-6`. **Always visible
  on every route** — the former home masthead-dock is retired.
- Left: hamburger button (`lg:hidden`, bordered 28px square, opens the
  `MobileDrawer`), then the wordmark link → `Logo` (`h-7 w-auto`), `site.name`
  (`hidden sm:inline`), blinking accent `_`.
- Right: search trigger (bordered `h-8 rounded-md` control with magnifier
  icon + `search` label + `⌘K` kbd, `hidden sm:flex`; icon-only variant below
  `sm`), nav from `$lib/config` (`hidden md:flex`, active = `text-accent`),
  `ThemeToggle`, `[rss]` link.
- `ui.searchOpen` / `ui.drawerOpen` live in `$lib/stores/ui.svelte.ts`; the
  navbar only flips them. Active nav state uses route identity (pathname
  prefix via `u()`), not raw `import.meta.env` values.

### 4.3.1 Docs sidebar (Langfuse-style nav tree)

- `Sidebar.svelte` (`lg+`): `sticky top-14 h-[calc(100vh-3.5rem)] w-64
  overflow-y-auto` + `.sidebar-scroll` (thin token scrollbar) + `lg:border-r
  border-line-subtle`.
- `SidebarNav.svelte` renders the tree for both the sidebar and the drawer:
  `// guide` (welcome, about), `// essays` (every post, newest first,
  `formatShortDate` on the right), `// tags` (each tag + count).
- Group headers are toggle buttons with a rotating chevron; bodies collapse
  via the `.nav-collapse` grid-rows trick (`220ms ease`) and are
  `visibility: hidden` when collapsed (no tab/announce). Essays open by
  default; tags start collapsed.
- Items: `rounded-md px-2.5 py-1.5`, active = `bg-surface font-medium
  text-accent` + `aria-current="page"`, inactive = `text-muted hover:bg-surface/60
  hover:text-text`. Active state compares `page.url.pathname` with `u()`
  hrefs (base-safe).
- Sidebar data comes from `+layout.server.ts` (`navEssays`, `navTags`) so the
  tree is fully present in the prerendered HTML.

### 4.3.2 Mobile drawer

- `MobileDrawer.svelte` (`<lg`): fixed inset-0, `z-50`; backdrop
  (`bg-bg/70 backdrop-blur-sm`, fade 150ms) and panel (`w-72 max-w-[85vw]`,
  `border-r border-line bg-bg`, fly -24px → 0, 200ms). Closes on backdrop
  click, Escape, and every navigation (`onNavigate`). Locks body scroll while
  open. Durations go through `motionDuration()` (reduced motion → 0).

### 4.3.3 Search palette (⌘K)

- `SearchPalette.svelte`: fixed inset-0 `z-[60]`; backdrop as above; panel
  `max-w-xl rounded-lg border border-line bg-bg shadow-overlay
  .palette-pop` (180ms ease-out rise + 0.985 scale pop).
- Header row: accent `›` prompt + input (`placeholder: search essays…`) +
  `esc` kbd. Results `ul[role=listbox]` (`max-h-[46vh]`): title + truncated
  description; active row `bg-surface` + accent title, hover/`mouseenter` and
  ↑/↓ both move it; `no matches` empty state; footer kbd legend.
- Global shortcuts (window keydown): `⌘K` / `Ctrl K` toggle, `/` opens (when
  not typing), Escape closes, Enter opens the active result via `goto()`.
- Index is `/search-index.json` (prerendered, title/description/tags/href via
  `u()`), fetched lazily on first open.

### 4.3.4 Breadcrumbs & post pagination

- `Breadcrumbs.svelte`: `home › essays › <current>` trail (`text-xs`, `›`
  separators `text-faint`); links muted → accent hover; the last item is
  plain `text-text` with `aria-current="page"`. Used on post, tags, tag
  detail and about pages, directly above the eyebrow.
- Post prev/next (adjacent essays) render as two bordered boxes
  (`rounded-md border border-line px-4 py-3.5`, `hover:border-accent`,
  `sm:grid-cols-2`): `// newer` / `// older` eyebrow with `←`/`→` glyph,
  accent title below. Missing side renders an empty spacer (`hidden sm:block`).

### 4.4 Footer

- Margin top `mt-20`.
- **Artwork band (top):** if `footerArt` is configured, a full-bleed band
  wrapped in `border-b border-line`, image
  `h-[36vh] min-h-56 w-full object-cover object-bottom` (the scene is composed
  with its subject at the bottom edge), `loading="lazy"`, descriptive alt.
  When no `footerArt` is set, the footer simply gets `border-t border-line`.
- **Columns grid:** `max-w-6xl`, `px-4 py-10 sm:px-6`,
  `grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1.6fr_1fr_1fr_1fr]`:
  1. **brand** — `Logo` (`logo-fill--accent h-9 w-auto`), `site.name`
     (`text-sm font-semibold`), `site.author` (`text-xs muted`), `© {year}`
     (`text-xs muted`; year formatted with timezone pinned to `Asia/Tehran`).
  2. **page** — Essays, Tags, About, RSS (all via `u()`).
  3. **links** — `footerLinks` from config; empty `href`s are hidden; `tel:` /
     `mailto:` normalized if missing; external (`http`) links open in a new
     tab with `rel="noopener noreferrer"`.
  4. **projects** — `footerProjects` from config; each row is a 24px square
     icon (`rounded-sm border border-line object-cover`) + name, external new
     tab.
- Footer links are `text-sm text-muted transition-colors duration-200
  hover:text-accent`. Hairlines only — no card, panel, or shadow.
- Content is driven by `src/lib/config.ts` (`footerArt`, `footerLinks`,
  `footerProjects`); MUST NOT hardcode link lists in the component.

### 4.5 Pagination & paths

- Path-based only: page 1 is `/`, page `n` is `/page/n` (prerenderable).
- `Pagination` is hidden when `pageCount <= 1`; renders prev (`← prev`), page
  numbers, next (`next →`) centered in a `stagger` flex row (`mt-10 gap-2
  text-sm`). Links and current page share `rounded-md border px-3 py-1.5`;
  links are `border-line` with accent border/text hover; current is
  `border-accent bg-accent text-accent-ink font-medium` (`aria-current="page"`).

---

## 5. Shape, surface & interaction

- **Border width:** 1px only (`border`, `border-b`, `border-t`, `border-l`,
  `border-r`, `border-y`, always `border-line` or `border-line-subtle`).
- **Documented exceptions to 1px** (do not multiply them):
  - `:focus-visible` 2px outline (accessibility);
  - `.aes img { border-bottom: 2px solid var(--color-accent) }` — the single
    accent underline allowed under an inline figure;
  - `ReadingProgress` bar `h-0.5` (2px) accent line at viewport top
    (`fixed inset-x-0 top-0 z-50`, width transition 150ms ease-out).
- **Radius:** square by default. Allowed: `rounded-md` on bordered controls
  (pagination, theme toggle, 404 CTA), sidebar items/active pills, search
  trigger, prev/next boxes and drawer/palette rows; `rounded-lg` on the
  search palette panel; `6px` on code blocks, callout blockquotes and
  `.post-thumb`; `8px` on the hero, posters and `.fig` images; `4px` on
  inline code and `kbd`; `rounded-sm` on 24px project icons. MUST NOT round
  sections/table rows/list entries.
- **Elevation:** none on in-flow surfaces. The single sanctioned shadow is
  `--shadow-overlay` (theme token, softer in light mode) on the two floating
  overlays only — the search palette and the mobile drawer.
- **Interactive affordance:** buttons/toggles/pagination are `border border-line`
  flat controls; hover shifts border/text to accent over 200ms. The 404 CTA
  uses `border-accent text-accent` and on hover fills `bg-accent` with
  `text-accent-ink`.
- **Corner brackets (Langfuse signature):** boxed elements may cap their four
  border corners with small L-shaped brackets in the accent color. One
  `::before` overlay is cut by four SVG masks (1px-thick arms, inner curve
  matching the box radius), inset `-1px` so the brackets sit exactly on the
  border corners. Classes in `app.css`:
  - `.corners` — always visible;
  - `.corners--hover` — brackets fade in on hover/focus (opacity, 200ms);
  - `.corners--flush` — brackets inside the border, required when the box has
    `overflow-hidden` (hero figure, search palette) which would clip an
    overhanging overlay;
  - `.corners--r6` / `.corners--r8` — bracket geometry for `rounded-md` /
    `rounded-lg` boxes (default geometry matches a 2px radius);
  - `.corners--ink` — ink-colored brackets on accent-filled elements
    (current-page pagination chip).
  Applied to: header icon buttons and the search trigger, theme toggle,
  pagination links (hover) and the current-page chip (always, ink), the 404
  CTA (hover), the hero figure and search palette (always, flush), and prose
  callout blockquotes (always, via `.prose blockquote`). Buttons keep their
  border-color hover; brackets are an additional layer, never a replacement.
- **Registration ticks:** the active docs-nav row (`.sidebar-nav
  a[aria-current='page']`) carries 3px accent squares at its top corners
  (`::before`/`::after`, `top: 4px`), echoing Langfuse's bg-left/right-corner
  marks. Ticks are reserved for that state — do not scatter them elsewhere.
- **Hover stripes:** essay rows (`.post-entry`) fade in a faint 315° diagonal
  stripe field beneath the row on hover/focus (`::after` at `z-index: -1`,
  `isolation: isolate`, opacity 200ms; stripe line = `color-mix(in oklab,
  var(--color-line) 25%, var(--color-bg))`, 2px base / 2px line period).
  Stripes paint *under* text and thumbnails; the accent rail, title ink and
  underline still apply on top. No other surface may use the stripe pattern.
- **Post index rows:** `article.post-entry border-b border-line py-6 sm:py-7`
  inside a `border-t border-line` list. If frontmatter has a poster, a compact
  left-side 16:9 thumbnail (`.post-thumb`, `w-24 sm:w-40 lg:w-48`, 1px
  `border-line`, `aspect-ratio: 16/9`, `object-fit: cover`, `surface-2`
  placeholder, LQIP preview, `loading="lazy"`, `alt=""`, duplicate link
  marked `aria-hidden`/`tabindex="-1"`) sits before the flex-1 content column
  holding the meta row, title, description, and mobile tags; when no poster is
  set, no thumbnail renders and the content uses the full row width. On fine
  pointer hover or keyboard focus on the title link
  (`:has(.post-entry-title:focus-visible)`), the title turns accent with a 1px
  accent underline, a 1px accent rail fades in at the left gutter, the
  thumbnail border shifts to accent, and the diagonal stripe field fades in
  beneath the row — opacity/color only, 200ms ease. No row lift, shadow, or
  translate.
- **Tag directory grid:** `ul` has `border-t border-l border-line`, `li` has
  `border-r border-b border-line` (so shared internal lines stay 1px), row
  links have `px-4 py-4` and `hover:bg-surface` (fill only, no border change).
- **TOC rail:** links get `border-l` (`line-subtle`, active `accent`), `pl-3`
  (h2) / `pl-5` (h3), active `text-accent`; no background pills.
- **Theme toggle:** `h-7 w-7 inline-flex items-center justify-center rounded-md
  border border-line text-muted`, hover accent; sun icon in dark mode (offers
  "Switch to light theme"), moon in light mode.

---

## 6. Motion

All motion is **terminal-paced: short, flat, color-led, no bounce**. Keyframes
and helpers live in `src/app.css`; there is no animation library.

### 6.1 Allowed motion inventory

| Name | Where | Spec |
| --- | --- | --- |
| `.reveal` | home total/page line | `rise` 500ms ease-out backwards (opacity 0→1, translateY 10px→0) |
| `.reveal--late` | home total/page line | adds 360ms delay |
| `.stagger > *` | home intro, tag grid, post list, pagination | `rise` 460ms ease-out backwards; delays 60 / 110 / 160 / 210 / 260 / 310ms for children 1–6 (default 320ms) |
| `.logo-masthead .logo-fill` | home masthead mark | `logo-rise` 500ms ease-out backwards (translateY 12px→0) |
| `.hero-reveal` | home hero figure | `rise` 560ms ease-out 180ms backwards |
| `.hero-reveal:hover img` | home hero image | `transform: scale(1.015)` over `700ms ease` (the only scale motion) |
| `.cursor-blink` | header wordmark `_` | `cursor-blink` 1.1s `step-end` infinite (opacity 1 → 0 → 1) |
| Header dock | retired — the navbar is always visible (docs shell). |
| Hover colors | links, nav, tags, rows, controls | `transition-colors duration-200` |
| `.nav-collapse` | sidebar/drawer groups | grid-rows `0fr → 1fr` + visibility, `220ms ease`; chevron `rotate-90` `transition-transform 200ms` |
| `.page-rise` | layout `{#key}` wrapper | `rise` 380ms ease-out backwards on route change |
| `.palette-pop` | search panel | 180ms ease-out, opacity + `translateY(8px)` + `scale(0.985)` → none |
| Drawer / palette backdrop | `MobileDrawer`, `SearchPalette` | svelte `fade` 150ms; drawer panel `fly` -24px 200ms (through `motionDuration()`) |
| Post entry hover/focus | `PostCard` essay rows | 1px accent rail `.post-entry::before` opacity 200ms ease; title `.post-entry-title` color + underline `text-decoration-color` 200ms ease; `.post-thumb img` border-color 200ms ease. Pointer hover gated `@media (hover: hover)`; focus via `:has(.post-entry-title:focus-visible)` |
| Reading progress | top bar | `transition-[width] duration-150 ease-out` |
| Prose links | `.prose a` | `transition: color 200ms ease` |

### 6.2 Forbidden motion

- MUST NOT add springs, bounce/elastic/overshoot easing, keyframe wobble,
  shake, rotate, flip, or perspective effects.
- MUST NOT add hover lift (`-translate-y-*`), scale on cards/buttons, shadow
  pop, or background-fill "pop" on post rows.
- MUST NOT add scroll-jacking, parallax, typewriter text, or looping ambient
  decoration beyond the single blinking cursor.
- Entrances MUST NOT exceed ~560ms (except the hero's 700ms hover push-in) and
  MUST use `ease-out` with opacity/10–12px translate only. Overlay pop is
  capped at 180ms with ≤ 8px movement and ≤ 1.5% scale.

### 6.3 Reduced motion (mandatory)

Every animation/transition helper MUST have a
`@media (prefers-reduced-motion: reduce)` escape that disables it:
`.reveal`, `.reveal--late`, `.stagger > *`, `.hero-reveal`, `.hero-reveal img`
transition, `.hero-reveal:hover img` transform, `.logo-masthead .logo-fill`,
`.cursor-blink`, `.post-entry::before`, `.post-entry-title`, `.post-thumb img`,
`.page-rise`, `.palette-pop`, `.nav-collapse`, and `.prose a` are all disabled
today. Any new motion MUST be added to that block (or ship its own
reduced-motion rule). JS-driven overlay durations go through `motionDuration()`
(`src/lib/stores/ui.svelte.ts`), which returns 0 under reduced motion.

---

## 7. Imagery

### 7.1 Source material

- All artwork lives in `static/img/` and is **generated for this site**:
  flat, grainy, retro-futurist collage landscapes — warm orange/peach skies,
  layered ridges, low suns, printed-paper grain. SVG scenes are the editable
  source; raster exports (`hero-days.png`, `footer-scene.png`) are used where
  crisp full-bleed rendering matters, with matching SVG sources kept.
- Hero and footer art are **environment-led**: no logos, no UI, no text baked
  into the scene. Post posters are narrative scenes tied to the essay's theme.
- MUST NOT swap in stock photos, external image URLs, gradients-as-art,
  glossy 3D renders, or a different illustration style. MUST NOT add imagery
  that could be removed without loss — every image must do narrative work.
- `static/img/` currently holds: `hero-days.{svg,png}`, `footer-scene.{svg,png}`,
  `cover-days-stick.svg`, `cover-memory-palace.svg`, `cover-notebook.svg`,
  `hobbab-emblem.png`.
- Large raster art must ship a **tiny low-quality preview** so the placeholder
  paints before the full image arrives: 32px-wide WebP data URIs live in
  `src/lib/image-lqip.ts` and are applied with `lqipStyle()` on Hero, Footer
  artwork, and PostPoster. No extra request, no JS. Regenerate after replacing
  an image with `python3 scripts/gen_lqip.py`.

### 7.2 Home hero (`Hero.svelte`)

- **Content-width inside the docs shell** (not full-bleed): `figure` with
  `rounded-md border border-line overflow-hidden`, below the intro copy and
  above the post list.
- Image: `h-[36vh] min-h-56 w-full object-cover sm:h-[42vh]`,
  `loading="eager"`, `fetchpriority="high"`, default `/img/hero-days.png` via
  `assetUrl()`.
- The old `.full-bleed` / `.fig--bleed` combination is retired.

### 7.3 Post poster (`PostPoster.svelte`)

- Optional **16:9 poster above the post title**, driven by frontmatter
  `poster: "file.svg"` in `static/img/`; legacy `cover:` is accepted as a
  fallback. Renders nothing when unset.
- Rendered inside `max-w-3xl` before the post `<header>`, `<img>` has
  `width="1200" height="675"`, `loading="eager"`, `fetchpriority="high"`,
  `decoding="async"`, alt = post title.
- Styled ONLY by `.post-poster` / `.post-poster img` in `figures.css`:
  `margin: 0 0 2.5rem`, `aspect-ratio: 16/9`, `object-fit: cover`, 1px
  `border-line`, `background-color: surface-2`.
- **Distinct from inline prose figures:** MUST NOT use `.fig`, `.fig--wide`,
  `.aes`, or `.fig--bleed`; MUST NOT be placed inside the `.prose` body. It is
  masthead imagery, not content. Inline prose figures MUST NOT use
  `.post-poster`.
- **Essay list thumbnail:** the same optional poster is reused at the left of
  its `PostCard` as `.post-thumb` (see §5) — 16:9, 1px `border-line`, square
  corners, no shadow, `loading="lazy"`, LQIP preview via `lqipStyle()`. The
  post page still renders the full `.post-poster` above the title when set. If
  no poster is set, the thumbnail is omitted entirely (content spans full
  width); do NOT render a placeholder image or icon.
- When no poster is set, nothing renders (no placeholder box).

### 7.4 Inline prose figures (`src/lib/styles/figures.css`)

Raw HTML inside markdown is allowed for figures:

```html
<figure class="fig fig--wide aes">
  <img src="…" alt="…" />
  <figcaption>Caption under the image</figcaption>
</figure>
```

- `.fig` — `margin: 2.5rem 0`; `img` block, full width, 1px `line` border,
  `8px` radius, square corners otherwise; `figcaption` `0.75rem/1.5`, muted,
  centered, `0.75rem` gap.
- `.fig--wide` — breaks `5rem` out of the prose column on ≥ 768px
  (`width: calc(100% + 5rem); margin-left: -2.5rem`); resets to 100% below
  `md`.
- `.fig--bleed` is retired (the hero is content-width inside the docs shell).
- Figures never get shadows or background shells; images carry the sanctioned
  `8px` radius only.
- Image `src` in markdown should be site-relative to the deployed base or use
  `/yashi-blog/img/...` only when the deployment is fixed; prefer `assetUrl()`
  in components and document raw markdown image paths knowing the base path is
  `/yashi-blog` (see §10).

---

## 8. Components & page patterns

### 8.1 Component contracts

| Component | Path | Contract |
| --- | --- | --- |
| `Seo` | `src/lib/components/Seo.svelte` | Wraps svelte-meta-tags: appends `— {site.name}` to titles except path `/`; canonical via `absolute(path)`; OpenGraph + Twitter card; `type="article"` for posts with published time + tags; `noindex` option. Pages MUST NOT hand-write `<title>` or meta tags (only layout fallback title exists). |
| `Header` | `src/lib/components/Header.svelte` | Sticky `h-14` docs navbar, hairline bottom rule, `bg-bg/90 backdrop-blur`, always visible. Hamburger (`lg:hidden`), wordmark (Logo + name + blinking `_`), search trigger (`⌘K`), config-driven nav with accent active state (`hidden md:flex`), `ThemeToggle`, `[rss]` link. |
| `Sidebar` / `SidebarNav` | `src/lib/components/` | Desktop docs sidebar (`lg+`, `w-64`, sticky, hairline right rule) and the shared nav tree (guide / essays / tags groups, collapsible, active pill). Data via `+layout.server.ts`. See §4.3.1. |
| `MobileDrawer` | `src/lib/components/MobileDrawer.svelte` | `<lg` overlay drawer mirroring the sidebar tree; fade backdrop + fly panel; closes on backdrop/Escape/navigation. See §4.3.2. |
| `SearchPalette` | `src/lib/components/SearchPalette.svelte` | `⌘K` command palette over `/search-index.json`; filtering, ↑↓/Enter keyboard flow, `.palette-pop` entrance. See §4.3.3. |
| `Breadcrumbs` | `src/lib/components/Breadcrumbs.svelte` | `home › … › current` trail used on post/tags/tag/about pages. See §4.3.4. |
| `Logo` | `src/lib/components/Logo.svelte` | Inline SVG yashi-face mark; flat filled via `.logo-fill`; takes a `class` prop; MUST NOT ship a baked fill/stroke overrides. |
| `ThemeToggle` | `src/lib/components/ThemeToggle.svelte` | 28px square bordered control; toggles `data-theme`, persists `localStorage.theme`, syncs OS + storage events; aria-label and title describe the action. |
| `Hero` | `src/lib/components/Hero.svelte` | Full-bleed framed scene below the home heading; defaults to `/img/hero-days.png`; eager + high priority; `.hero-reveal`. |
| `PostList` | `src/lib/components/PostList.svelte` | Single-column index: `stagger border-t border-line` wrapping `PostCard`s. No grid, no cards, no variants. |
| `PostCard` | `src/lib/components/PostCard.svelte` | Hairline-ruled row (`post-entry border-b border-line py-6 sm:py-7`): optional left `.post-thumb` 16:9 poster (`poster` with `cover` fallback; omitted when absent), then flex-1 content with meta row (accent date · reading time · `[tags]` right on `sm+`), title h2 (`text-base sm:text-lg`, `.post-entry-title`), description (`max-w-2xl text-sm muted`), mobile-only tag row. Hover/focus = accent title + 1px underline + left accent rail fade + accent thumb border; no lift/shadow/translate. |
| `Pagination` | `src/lib/components/Pagination.svelte` | Path-based prev/numbers/next; flat `rounded-md border border-line` controls; current page accent fill + `accent-ink`; hidden when `pageCount <= 1`. |
| `TagChips` | `src/lib/components/TagChips.svelte` | Bracketed `[tag]` text links to `/tags/<tag>` via `u()`; muted → accent hover; `large` prop toggles `text-sm` / `text-xs`. |
| `PostPoster` | `src/lib/components/PostPoster.svelte` | Optional poster above the post title (see §7.3); `.post-poster` only, never `.fig`. |
| `TableOfContents` | `src/lib/components/TableOfContents.svelte` | `// on this page` eyebrow (`text-xs text-accent`); h2/h3 items with 1px left rail (`line-subtle` / active `accent`), `pl-3` / `pl-5`, active `text-accent` + `aria-current="location"`; active item tracked via IntersectionObserver (topmost heading in the top band); sticky in `w-60` aside at `lg+`. |
| `ReadingProgress` | `src/lib/components/ReadingProgress.svelte` | Fixed top `h-0.5` accent bar, `z-50`, `pointer-events-none`, aria-hidden; width tracks scroll; mounted from layout and post page. |
| `Footer` | `src/lib/components/Footer.svelte` | Artwork band + config-driven 4-column grid that stays 2 columns on mobile (see §4.4). |
| `Comments` | `src/lib/components/Comments.svelte` | giscus; renders nothing until `giscus` IDs are set in `src/lib/config.ts`. |

There are **no component `<style>` blocks**; all styling is Tailwind utilities
plus the shared classes in `src/app.css` and `src/lib/styles/figures.css`.
Keep it that way unless a rule is genuinely cross-cutting (then add it to
`app.css` / `figures.css` and document it here).

### 8.2 Page recipes

- **Home (`/`)** — `#logo-masthead` (accent logo mark, rise animation,
  `clamp(180px,26vh,240px)`, navbar visible above) → intro `<section
  class="stagger">` with `// a blog about good memories`, `# Yashi Days`,
  `max-w-2xl` description → content-width framed `<Hero />` → `<PostList />` →
  `<Pagination />` → `reveal reveal--late` centered `N essays · page x of y`.
- **Archive (`/page/[n]`)** — `// archive`, `# all essays`, meta
  `Page x of y · N essays`, `PostList`, `Pagination`. Page 1 lives at `/`.
- **Tag index (`/tags`)** — `// index`, `# tags` + `N themes`, description.
  Below: the **hairline directory grid**: `ul.stagger.grid.grid-cols-1
  sm:grid-cols-2` with `border-t border-l border-line`; each `li` has
  `border-r border-b border-line`; each link is `flex items-baseline gap-3
  px-4 py-4 hover:bg-surface` with a 2-digit `0N` index (`text-xs
  text-faint`), `#tag` (`text-sm font-medium tracking-tight
  group-hover:text-accent`), and essay count right-aligned (`text-xs muted`).
  It MUST remain a hairline directory grid — never boxed/shadowed cards.
- **Tag detail (`/tags/[tag]`)** — `// tag`, `#tag` + `N essays`, `← all tags`
  accent link, then the standard cardless `PostList`.
- **Post (`/posts/[slug]`)** — breadcrumb row (`home › essays › title`) →
  optional poster (`max-w-3xl`) → header (`max-w-3xl`: meta date · reading
  time · section count, h1, description, large `TagChips`) → row (`gap-10`):
  body column (`max-w-3xl .prose`, callout blockquotes) + prev/next bordered
  boxes (`// newer` / `// older`) + `Comments`; right aside at `lg+`: sticky
  TOC.
- **About (`/about`)** — `max-w-3xl` column, `// about`, question h1 without
  `#`, `.prose` body, closing line with accent link.
- **404 / error (`+error.svelte`)** — centered `min-h-[50vh]`, accent 6xl
  status number, short h1, muted explanation, bordered accent CTA
  (`rounded-md border border-accent px-4 py-2`).

---

## 9. Content & authoring rules

- Posts are `src/posts/*.md`; filename is the slug.
- Frontmatter fields:

  | Field | Required | Rule |
  | --- | --- | --- |
  | `title` | yes | Quoted string; human title (no `#` prompt). |
  | `date` | yes | `"YYYY-MM-DD"` string; sorted newest first; formatted only via deterministic `formatDate` (NEVER `toLocaleDateString` — breaks hydration parity). |
  | `description` | yes | One line; used on cards (`max-w-2xl`), meta/OG, RSS. |
  | `tags` | yes | Lowercase string array; each tag becomes `/tags/<tag>` and feeds the tag grid. |
  | `poster` | no | 16:9 image filename in `static/img/`; shown above title via `PostPoster`. |
  | `cover` | legacy | Accepted fallback only when `poster` is absent; new posts MUST use `poster`. |

- Headings: use `##` / `###` / `####` in markdown; they get CSS prompts (`# `,
  `## `, `### `) automatically. Only h2/h3 are collected for the TOC.
- Reading time, tag index, TOC extraction, and post sorting are computed at
  build time in `src/lib/server/` (`posts.ts`, `markdown.ts`). Anything under
  `src/lib/server/` MUST NOT be imported from components, routes' client
  code, or universal loads — it reads the filesystem and prerender-only.
- Code fences get Shiki highlighting at build time and are wrapped by the
  build in `figure.code-block` with a `// <language>` label; language aliases
  normalize, and unknown languages degrade to `// text` plain text rather
  than failing the build.
- Footnotes (`[^1]` / `[^1]: …`) are rewritten by the fence-aware
  `gfm-footnotes` preprocessor in `svelte.config.js` into `.footnotes`; GFM
  tables, strikethrough and task lists work natively (tables are wrapped by
  `rehypeTableWrap` in a scrollable `.table-scroll` region).
- Raw HTML in markdown is only for figures (`.fig` etc.) and data markup that
  follows these tokens; do not inline styles or hardcoded colors.
- TOC ids come from `rehype-slug` and `github-slugger` on the same heading
  stream so `toc[].id` always equals the rendered `id`; keep both sides in
  sync.

---

## 10. URLs, base path & deployment

- Deployment is a GitHub Pages **project page** at
  `https://yasharian.github.io/yashi-blog/`:
  - `.github/workflows/deploy.yml` builds with `BASE_PATH=/yashi-blog`;
  - `svelte.config.js` sets `paths.base = (process.env.BASE_PATH || '').replace(/\/+$/, '')`;
  - `site.url` in `src/lib/config.ts` is the full public URL ending in
    `/yashi-blog/`;
  - `trailingSlash: 'always'` + `prerender = true` in `src/routes/+layout.ts`;
  - `rss.xml` and `sitemap.xml` are prerendered endpoints and stay
    extensionless;
  - there is no `static/CNAME` and no custom domain.
- URL helpers (`src/lib/utils/urls.ts`) — **MUST use, never bypass**:
  - `u(path)` — internal links; prefixes `base`; adds a trailing slash to page
    paths (not to file paths like `/rss.xml`). MUST NOT write raw `/posts/...`
    hrefs or hardcode `/yashi-blog` in components.
  - `assetUrl(file)` — files in `static/` (images); uses SvelteKit `asset()`.
  - `absolute(path)` — canonical/OG/RSS/sitemap URLs; `site.url` + trailing
    slash, deduping `base` when it is already a suffix of `site.url`. MUST NOT
    concatenate `site.url` manually.
- If a custom domain is ever adopted, all three of `BASE_PATH` (must become
  empty), `site.url`, and `static/CNAME` change together — see `README.md`
  for that (currently inactive) procedure.
- GitHub Pages **Source must be "GitHub Actions"** (not "Deploy from a
  branch", which would serve the README via Jekyll).

---

## 11. Architecture map

```text
src/
├── app.css                    Tailwind v4 @theme tokens, light/dark overrides,
│                              .prose, .full-bleed, logo, motion, Shiki CSS
├── app.html                   shell; pre-paint theme script; color-scheme + theme-color metas
├── lib/
│   ├── config.ts              site / nav / POSTS_PER_PAGE / giscus / footerArt /
│   │                          footerLinks / footerProjects — the only config surface
│   ├── stores/
│   │   └── ui.svelte.ts       shared overlay state: searchOpen / drawerOpen /
│   │                          motionDuration() reduced-motion helper
│   ├── types.ts               PostMeta / TocItem / TagSummary / NavEssay (server-safe)
│   ├── server/                BUILD-TIME ONLY (node:fs) — never import elsewhere
│   │   ├── posts.ts           scans src/posts/*.md, frontmatter, reading time, tags
│   │   └── markdown.ts        TOC extraction (github-slugger, fence-aware)
│   ├── components/            see §8.1 (Header, Sidebar/SidebarNav, MobileDrawer,
│   │                          SearchPalette, Breadcrumbs, Hero, PostList, …)
│   ├── styles/figures.css     .fig variants + .post-poster (imported by app.css)
│   └── utils/                 u()/assetUrl()/absolute(), formatDate, paginate
├── posts/*.md                 essays (frontmatter: title, date, description, tags, poster? / legacy cover?)
├── routes/
│   ├── +layout.ts             prerender = true, trailingSlash = 'always'
│   ├── +layout.server.ts      sidebar data for the docs shell (navEssays, navTags)
│   ├── +layout.svelte         fonts, docs shell (Header + Sidebar + main + Footer),
│   │                          MobileDrawer + SearchPalette overlays
│   ├── +page.svelte           home = page 1 (masthead, intro, hero, index)
│   ├── page/[n]/              pagination pages (n ≥ 2)
│   ├── posts/[slug]/          post page: breadcrumbs, poster, body via
│   │                          import.meta.glob, TOC aside, prev/next, comments
│   ├── tags/, tags/[tag]/     hairline directory grid; per-tag listing
│   ├── about/                 about page
│   ├── search-index.json/     prerendered ⌘K palette index (+server.ts)
│   ├── rss.xml/+server.ts     prerendered RSS 2.0
│   └── sitemap.xml/+server.ts prerendered sitemap
└── static/img/                poster/cover + hero + footer scenes and brand/footer icons
```

`README.md` owns setup, writing, and deployment instructions; this file owns
the visual and architectural rules. Do not duplicate rule lists in other docs
— link back to this file.

---

## 12. Change checklist (definition of done)

Before shipping any UI/content change, confirm:

- [ ] No hardcoded colors; any new color is a token in `@theme` **and** both
      light-mode override blocks.
- [ ] All borders are 1px hairlines; no shadows, no offset shadows, no chunky
      borders, no new radius on surfaces; no card shells around list entries.
- [ ] Fira Code only; `#` / `//` prompts are CSS or literal label text, not
      duplicated; headings use the scale in §3.1.
- [ ] Layout stays within the `max-w-6xl` docs shell / `max-w-3xl` prose /
      `max-w-2xl` descriptions; sidebar `w-64` at `lg+`; footer grid stays ≥ 2
      columns on mobile; hero is content-width and hairline-framed.
- [ ] Motion is from the §6.1 inventory (or stricter), ≤ 560ms entrances,
      200ms colors, and respects `prefers-reduced-motion` (including
      `motionDuration()` for JS overlays).
- [ ] Any image follows §7 (generated grainy scene; hero/footer
      environment-led; poster via `poster` frontmatter + `.post-poster`, not
      `.fig`; essay list thumbnail via `.post-thumb` and omitted when no
      poster is set; inline prose images via `.fig` variants).
- [ ] Theme toggle, pre-paint script, and both theme-color metas still work;
      light-mode logo is `#1C2626`, dark-mode accent is `#E8C4B8`.
- [ ] Internal links use `u()`, assets use `assetUrl()`, canonical URLs use
      `absolute()`, and nothing hardcodes `/yashi-blog`.
- [ ] `docs/DESIGN_SYSTEM.md` is updated in the same commit if any deliberate
      design rule changed.
