import { error } from '@sveltejs/kit';
import { listPosts } from '$lib/server/posts';
import { POSTS_PER_PAGE } from '$lib/config';
import { paginate } from '$lib/utils/paginate';
import type { EntryGenerator, PageServerLoad } from './$types';

/**
 * Enumerate pagination pages at build time (page 1 lives at '/'), so
 * /page/2..N are prerendered even when no card links to them yet.
 */
export const entries: EntryGenerator = () => {
        const pageCount = Math.max(1, Math.ceil(listPosts().length / POSTS_PER_PAGE));
        return Array.from({ length: pageCount - 1 }, (_, i) => ({ n: String(i + 2) }));
};

export const load: PageServerLoad = ({ params }) => {
        const n = Number(params.n);

        // Page 1 lives at '/', anything out of range is a 404.
        if (!Number.isInteger(n) || n < 2) error(404, 'Page not found');

        const result = paginate(listPosts(), n, POSTS_PER_PAGE);
        if (n > result.pageCount) error(404, 'Page not found');

        return result;
};
