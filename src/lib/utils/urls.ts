import { asset, base } from '$app/paths';
import { site } from '$lib/config';

/**
 * URL helpers built on SvelteKit's `$app/paths` (`base` / `asset`).
 *
 * SvelteKit injects the configured `paths.base` (set from BASE_PATH in
 * svelte.config.js) into `$app/paths` for both prerendering and the client
 * bundle, so these helpers resolve identically in HTML, hydration and
 * client-side navigation:
 *
 * - Project pages on GitHub Pages (BASE_PATH=/yashi-blog): `/yashi-blog/...`
 * - Root deployments (BASE_PATH empty, e.g. a future custom domain): `/...`
 */

/**
 * Site-relative URL with the configured base path — use for internal hrefs.
 * Example: u('/posts/foo') → '/yashi-blog/posts/foo' on project pages.
 */
export function u(path = '/'): string {
        const clean =
                path === '/' || path.endsWith('/') || /\.[a-z0-9]+$/i.test(path) ? path : `${path}/`;
        return `${base}${clean}`;
}

/**
 * URL for a file in `static/` (images, etc.) via SvelteKit's asset helper.
 * Example: assetUrl('/img/hero-days.svg') on project pages.
 */
export function assetUrl(file: string): string {
        return asset(file as `/${string}`);
}

/**
 * Absolute canonical URL (`site.url` + base + path) — use for SEO tags,
 * the RSS feed and the sitemap. Page paths get a trailing slash to match
 * the trailingSlash: 'always' output; file paths (rss.xml) are kept as-is.
 *
 * `site.url` is the full public base URL (it already includes `/yashi-blog`),
 * so only append `base` when it is not already a suffix of `site.url` —
 * otherwise the base path would be duplicated.
 */
export function absolute(path = '/'): string {
        const clean =
                path === '/' || path.endsWith('/') || /\.[a-z0-9]+$/i.test(path) ? path : `${path}/`;
        const siteUrl = site.url.replace(/\/+$/, '');
        const baseSuffix = base && !siteUrl.endsWith(base) ? base : '';
        return `${siteUrl}${baseSuffix}${clean}`;
}
