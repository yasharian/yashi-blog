<script lang="ts">
	import { MetaTags } from 'svelte-meta-tags';
	import { site } from '$lib/config';
	import { absolute } from '$lib/utils/urls';

	interface Props {
		/** Page title without the site suffix (the suffix is added automatically). */
		title: string;
		description: string;
		/** Site-relative path, e.g. '/posts/my-post' */
		path: string;
		type?: 'website' | 'article';
		publishedTime?: string;
		tags?: string[];
		noindex?: boolean;
	}

	let {
		title,
		description,
		path,
		type = 'website',
		publishedTime,
		tags = [],
		noindex = false
	}: Props = $props();

	const pageTitle = $derived(path === '/' ? title : `${title} — ${site.name}`);
	const canonical = $derived(absolute(path));
	const isArticle = $derived(type === 'article');
</script>

<MetaTags
	title={pageTitle}
	{description}
	{canonical}
	robots={noindex ? 'noindex, nofollow' : undefined}
	openGraph={{
		url: canonical,
		type,
		title: pageTitle,
		description,
		siteName: site.name,
		locale: 'en_US',
		...(isArticle
			? {
					article: {
						publishedTime: publishedTime ?? '',
						authors: [site.author],
						tags
					}
				}
			: {})
	}}
	twitter={{ cardType: 'summary_large_image', title: pageTitle, description }}
/>
