import { listPosts } from '$lib/server/posts';
import { site } from '$lib/config';
import { absolute } from '$lib/utils/urls';

export const prerender = true;

function escapeXml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

export const GET = () => {
	const posts = listPosts();

	const items = posts
		.map((post) => {
			const url = absolute(`/posts/${post.slug}`);
			const pubDate = new Date(`${post.date}T00:00:00Z`).toUTCString();
			const categories = post.tags
				.map((tag) => `\n\t\t\t<category>${escapeXml(tag)}</category>`)
				.join('');

			return `\t\t<item>
\t\t\t<title>${escapeXml(post.title)}</title>
\t\t\t<link>${url}</link>
\t\t\t<guid isPermaLink="true">${url}</guid>
\t\t\t<description>${escapeXml(post.description)}</description>
\t\t\t<pubDate>${pubDate}</pubDate>${categories}
\t\t</item>`;
		})
		.join('\n');

	const lastBuildDate = posts.length
		? new Date(`${posts[0].date}T00:00:00Z`).toUTCString()
		: new Date().toUTCString();

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
\t<channel>
\t\t<title>${escapeXml(site.name)}</title>
\t\t<link>${absolute('/')}</link>
\t\t<description>${escapeXml(site.description)}</description>
\t\t<language>${site.language}</language>
\t\t<lastBuildDate>${lastBuildDate}</lastBuildDate>
\t\t<atom:link href="${absolute('/rss.xml')}" rel="self" type="application/rss+xml"/>
${items}
\t</channel>
</rss>`;

	return new Response(xml, {
		headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' }
	});
};
