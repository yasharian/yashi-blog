import { listPosts, listTags } from '$lib/server/posts';
import type { LayoutServerLoad } from './$types';

/**
 * Data for the docs shell (Langfuse-style): the left sidebar lists every
 * essay and tag, so the navigation tree is fully present in the prerendered
 * HTML. Runs at build time only (prerender = true).
 */
export const load: LayoutServerLoad = () => {
        return {
                navEssays: listPosts().map((p) => ({
                        slug: p.slug,
                        title: p.title,
                        date: p.date
                })),
                navTags: listTags()
        };
};
