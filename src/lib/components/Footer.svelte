<script lang="ts">
	import { site } from '$lib/config';
	import { u } from '$lib/utils/urls';

	const year = new Date().getFullYear();
</script>

<footer class="mt-16 border-t border-line">
	<div
		class="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6"
	>
		<p>© {year} {site.author} · {site.name}</p>
		<p class="flex flex-wrap items-center gap-x-4 gap-y-1">
			<a href={u('/rss.xml')} class="transition-colors hover:text-accent">RSS</a>
			<a
				href="https://github.com/yasharian/yashi-blog"
				target="_blank"
				rel="noopener noreferrer"
				class="transition-colors hover:text-accent">Source</a
			>
			<span class="text-muted/70">Built with SvelteKit · GitHub Pages</span>
		</p>
	</div>
</footer>
