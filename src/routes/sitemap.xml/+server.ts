import { listPosts, listTags } from '$lib/server/posts';
import { POSTS_PER_PAGE } from '$lib/config';
import { absolute } from '$lib/utils/urls';

export const prerender = true;

export const GET = () => {
	const posts = listPosts();
	const tags = listTags();
	const pageCount = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));

	const lastmod = posts.length ? posts[0].date : new Date().toISOString().slice(0, 10);

	const staticPaths = ['/', '/about', '/tags'];

	const entries: { path: string; lastmod?: string }[] = [
		...staticPaths.map((path) => ({ path, lastmod })),
		...posts.map((post) => ({ path: `/posts/${post.slug}`, lastmod: post.date })),
		...tags.map((t) => ({ path: `/tags/${t.tag}` })),
		...Array.from({ length: pageCount - 1 }, (_, i) => ({ path: `/page/${i + 2}`, lastmod }))
	];

	const urls = entries
		.map(
			(entry) => `\t<url>
\t\t<loc>${absolute(entry.path)}</loc>${entry.lastmod ? `\n\t\t<lastmod>${entry.lastmod}</lastmod>` : ''}
\t</url>`
		)
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' }
	});
};
