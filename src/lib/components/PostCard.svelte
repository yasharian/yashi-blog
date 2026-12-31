<script lang="ts">
	import type { PostMeta } from '$lib/types';
	import { formatDate } from '$lib/utils/format';
	import { u } from '$lib/utils/urls';
	import TagChips from './TagChips.svelte';

	let { post }: { post: PostMeta } = $props();
</script>

<article
	class="group rounded-2xl border border-line bg-surface p-5 shadow-card transition-transform duration-200 hover:-translate-y-0.5"
>
	<div class="flex items-center gap-2 text-xs text-muted">
		<time datetime={post.date}>{formatDate(post.date)}</time>
		<span aria-hidden="true">·</span>
		<span>{post.readingMinutes} min read</span>
	</div>

	<h2 class="mt-2 text-lg font-semibold leading-snug tracking-tight">
		<a
			href={u(`/posts/${post.slug}`)}
			class="transition-colors hover:text-accent"
		>
			{post.title}
		</a>
	</h2>

	<p class="mt-2 text-sm leading-relaxed text-muted">{post.description}</p>

	<div class="mt-3.5">
		<TagChips tags={post.tags} />
	</div>
</article>
