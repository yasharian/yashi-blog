import { json } from '@sveltejs/kit';
import { listPosts } from '$lib/server/posts';
import { u } from '$lib/utils/urls';
import type { RequestHandler } from './$types';

/**
 * Prerendered search index for the ⌘K palette. Tiny: title, description,
 * tags and a base-safe href per essay. The palette fetches this lazily the
 * first time it opens, so no search cost is paid until it is used.
 */
export const prerender = true;

export const GET: RequestHandler = () => {
        const entries = listPosts().map((p) => ({
                title: p.title,
                href: u(`/posts/${p.slug}`),
                description: p.description,
                tags: p.tags,
                date: p.date
        }));
        return json(entries);
};
