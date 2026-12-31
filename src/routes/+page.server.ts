import { listPosts } from '$lib/server/posts';
import { POSTS_PER_PAGE } from '$lib/config';
import { paginate } from '$lib/utils/paginate';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	return paginate(listPosts(), 1, POSTS_PER_PAGE);
};
