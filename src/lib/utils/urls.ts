import { site } from '$lib/config';

/**
 * Base path resolution that works in every context:
 *
 * - SSR / prerender: SvelteKit builds the server bundle with Vite base '/'
 *   regardless of paths.base, so the deploy workflow's BASE_PATH env var is
 *   read at prerender time.
 * - Client: `import.meta.env.BASE_URL` is statically replaced from the Vite
 *   `base` setting (derived from paths.base).
 *
 * Canonical URLs must carry the base path (e.g. /yashi-blog/…) because
 * SvelteKit's prerenderer runs with base='' and only rewrites href/src
 * attributes afterwards — meta-tag URLs would otherwise lose the prefix.
 */
const BASE_PATH = (
        typeof process !== 'undefined' && process.env?.BASE_PATH
                ? process.env.BASE_PATH
                : import.meta.env.BASE_URL
).replace(/\/$/, '');

/**
 * Site-relative URL with the configured base path — use for hrefs.
 * Example: u('/posts/foo') → '/yashi-blog/posts/foo' on project pages.
 */
export function u(path = '/'): string {
        return `${BASE_PATH}${path}`;
}

/**
 * Absolute canonical URL (origin + base + path) — use for SEO tags,
 * the RSS feed and the sitemap. Page paths get a trailing slash to match
 * the trailingSlash: 'always' output; file paths (rss.xml) are kept as-is.
 */
export function absolute(path = '/'): string {
        const clean =
                path === '/' || path.endsWith('/') || /\.[a-z0-9]+$/i.test(path) ? path : `${path}/`;
        return `${site.url}${BASE_PATH}${clean}`;
}
