import { error } from '@sveltejs/kit';
import { getPost, listPosts } from '$lib/server/posts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
	const post = getPost(params.slug ?? '');
	if (!post) error(404, 'Post not found');

	const all = listPosts();
	const index = all.findIndex((p) => p.slug === post.slug);

	return {
		post,
		newer: all[index - 1] ?? null,
		older: all[index + 1] ?? null
	};
};
