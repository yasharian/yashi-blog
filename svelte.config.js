import adapter from '@sveltejs/adapter-static';
import { mdsvex, escapeSvelte } from 'mdsvex';
import rehypeSlug from 'rehype-slug';
import { createHighlighter } from 'shiki';

/**
 * GFM footnotes preprocessor.
 *
 * mdsvex 0.11 parses markdown with its own micromark pipeline and runs user
 * remark plugins only after parsing, so remark-gfm's footnote constructs
 * (which are parse-time) can never apply. To keep `[^1]` footnotes working as
 * promised in the README, this preprocessor rewrites footnote syntax into raw
 * HTML before mdsvex sees the file:
 *
 *   [^1]            →  <sup id="fnref-1"><a href="#fn-1">1</a></sup>
 *   [^1]: note text  →  <section class="footnotes"><ol><li id="fn-1">…</li></ol></section>
 *
 * Code fences are respected; definitions are collected in order of use.
 */
function slugLabel(label) {
        return label.toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '') || 'x';
}

function renderFootnotes(markdown) {
        const lines = markdown.split(/\r?\n/);

        const definitions = new Map(); // slug -> raw text (first line only)
        let fence = null;
        let changed = false;

        // Pass 1 — pull out footnote definitions (fence-aware).
        const bodyLines = [];
        for (const line of lines) {
                const fenceMatch = line.match(/^\s{0,3}(```+|~~~+)/);
                if (fenceMatch) {
                        fence = fence ? (line.trim().startsWith(fence[1][0].repeat(3)) ? null : fence) : fenceMatch[1];
                        bodyLines.push(line);
                        continue;
                }
                if (fence) {
                        bodyLines.push(line);
                        continue;
                }
                const def = line.match(/^\s{0,3}\[\^([^\]]+)\]:\s*(.*)$/);
                if (def) {
                        definitions.set(slugLabel(def[1]), def[2].trim());
                        changed = true;
                        continue;
                }
                bodyLines.push(line);
        }

        if (!definitions.size) return; // no footnotes — leave the file untouched

        // Pass 2 — replace references with linked superscripts.
        const refCounts = new Map();
        const replaced = bodyLines.map((line) => {
                if (!line.includes('[^')) return line;
                const rewritten = line.replace(/\[\^([^\]\s]+)\]/g, (match, label) => {
                        const slug = slugLabel(label);
                        if (!definitions.has(slug)) return match; // not a known definition
                        const index = (refCounts.get(slug) ?? 0) + 1;
                        refCounts.set(slug, index);
                        const id = index === 1 ? `fnref-${slug}` : `fnref-${slug}-${index}`;
                        return `<sup id="${id}"><a class="footnote-ref" href="#fn-${slug}">${slug.toUpperCase()}</a></sup>`;
                });
                if (rewritten !== line) changed = true;
                return rewritten;
        });

        if (!refCounts.size) return changed ? { code: bodyLines.join('\n') } : undefined;

        // Pass 3 — append the NOTES section with definitions in reference order.
        const ordered = [...refCounts.keys()];
        const items = ordered.map((slug) => {
                const text = definitions.get(slug) ?? '';
                const back = `<a class="footnote-backref" href="#fnref-${slug}" aria-label="Back to reference">\u21a9</a>`;
                return `<li id="fn-${slug}">${text} ${back}</li>`;
        });
        const section = ['', '<section class="footnotes">', '<ol>', ...items, '</ol>', '</section>'];

        return { code: [...replaced, ...section].join('\n') };
}

const footnotePreprocess = {
        name: 'gfm-footnotes',
        markup({ content, filename }) {
                if (!filename || !/\.(md|svx)$/.test(filename)) return;
                return renderFootnotes(content);
        }
};

/**
 * Build-time syntax highlighting with Shiki (dual light/dark themes).
 * The highlighter is created once and reused for every fenced code block
 * that mdsvex preprocesses while the static site is built.
 */
const SHIKI_THEMES = ['github-light', 'github-dark'];
const SHIKI_LANGS = [
        'svelte',
        'typescript',
        'javascript',
        'bash',
        'shell',
        'json',
        'css',
        'html',
        'markdown',
        'yaml',
        'python',
        'sql',
        'diff'
];

const LANG_ALIASES = {
        js: 'javascript',
        ts: 'typescript',
        sh: 'bash',
        shell: 'bash',
        zsh: 'bash',
        yml: 'yaml',
        md: 'markdown',
        text: 'text',
        txt: 'text',
        plaintext: 'text',
        plain: 'text'
};

const highlighterPromise = createHighlighter({ themes: SHIKI_THEMES, langs: SHIKI_LANGS });

async function highlightCode(code, lang = 'text') {
        const highlighter = await highlighterPromise;
        const requested = String(lang || 'text')
                .trim()
                .toLowerCase();
        const normalized = requested || 'text';
        const resolved = LANG_ALIASES[normalized] ?? normalized;
        let html;
        let label = resolved;
        try {
                html = highlighter.codeToHtml(code, {
                        lang: resolved,
                        themes: { light: 'github-light', dark: 'github-dark' },
                        defaultColor: false
                });
        } catch {
                // Unknown language: fall back to plain text instead of failing the build.
                label = 'text';
                html = highlighter.codeToHtml(code, {
                        lang: 'text',
                        themes: { light: 'github-light', dark: 'github-dark' },
                        defaultColor: false
                });
        }
        const safeLabel = String(label).replace(/[^a-z0-9+#-]/gi, '') || 'text';
        // escapeSvelte keeps braces/backticks in the highlighted HTML from being
        // parsed as Svelte template expressions inside mdsvex components.
        return `<figure class="code-block"><figcaption class="code-lang">// ${safeLabel}</figcaption>${escapeSvelte(html)}</figure>`;
}

/** Wrap GFM tables in a keyboard-focusable horizontal scroll container (.table-scroll). */
function rehypeTableWrap() {
        const walk = (node) => {
                if (!node.children) return;
                node.children = node.children.map((child) => {
                        if (child.type === 'element' && child.tagName === 'table') {
                                return {
                                        type: 'element',
                                        tagName: 'div',
                                        properties: {
                                                className: ['table-scroll'],
                                                tabIndex: 0,
                                                role: 'region',
                                                ariaLabel: 'Scrollable table'
                                        },
                                        children: [child]
                                };
                        }
                        walk(child);
                        return child;
                });
        };
        return (tree) => walk(tree);
}

/** @type {import('@sveltejs/kit').Config} */
const config = {
        preprocess: [
                footnotePreprocess,
                mdsvex({
                        extensions: ['.svx', '.md'],
                        rehypePlugins: [rehypeSlug, rehypeTableWrap],
                        highlight: { highlighter: highlightCode }
                })
        ],
        extensions: ['.svelte', '.svx', '.md'],
        compilerOptions: {
                // Silence warnings produced by generated code (Shiki output and mdsvex
                // wrappers), not by hand-written sources.
                warningFilter: (warning) =>
                        warning.code === 'a11y_no_noninteractive_tabindex' ||
                        warning.code === 'script_context_deprecated'
        },
        kit: {
                adapter: adapter({
                        pages: 'build',
                        assets: 'build',
                        fallback: undefined,
                        precompress: false,
                        strict: true
                }),
                prerender: {
                        // /page/[n] generates no entries while all posts fit on one page;
                        // pages appear automatically once there are more than POSTS_PER_PAGE.
                        handleUnseenRoutes: 'ignore'
                },
                // Set by the GitHub Actions workflow for project pages
                // (BASE_PATH=/yashi-blog). Empty for user.github.io repos and
                // root-deployed custom domains (see README → optional custom domain).
                paths: {
                        base: (process.env.BASE_PATH || '').replace(/\/+$/, ''),
                        // Always emit root-relative asset/link URLs with the base path
                        // (never page-relative "./" or "../" paths), so server renders,
                        // prerendered HTML and hydration all agree on the same URL.
                        relative: false
                }
        }
};

export default config;
