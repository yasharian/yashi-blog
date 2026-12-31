import { error } from '@sveltejs/kit';
import { listPosts } from '$lib/server/posts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
	const tag = params.tag ?? '';
	const posts = listPosts().filter((p) => p.tags.includes(tag));

	if (!posts.length) error(404, 'Tag not found');

	return { tag, posts };
};
