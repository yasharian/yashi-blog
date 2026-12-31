<script lang="ts" module>
	/**
	 * Covers are processed at build time by @sveltejs/enhanced-img
	 * (avif/webp srcsets). Drop files into src/lib/assets/posts/ and reference
	 * them via the `cover` frontmatter key. When no file matches, nothing renders.
	 */
	const covers = import.meta.glob<{ src: string; srcset: string }>(
		'/src/lib/assets/posts/*.{avif,jpg,jpeg,png,webp}',
		{ query: '?enhanced', import: 'default', eager: true }
	);
</script>

<script lang="ts">
	let { file, alt, title }: { file?: string; alt: string; title?: string } = $props();

	const cover = $derived(file ? covers[`/src/lib/assets/posts/${file}`] : undefined);
</script>

{#if cover}
	<figure class="fig fig--hero">
		<img
			src={cover.src}
			srcset={cover.srcset}
			sizes="(min-width: 768px) 768px, 100vw"
			{alt}
			decoding="async"
		/>
		{#if title}
			<figcaption>{title}</figcaption>
		{/if}
	</figure>
{/if}
