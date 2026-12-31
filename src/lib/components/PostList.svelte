<script lang="ts">
	import type { PostMeta } from '$lib/types';
	import PostCard from './PostCard.svelte';

	let { posts }: { posts: PostMeta[] } = $props();
</script>

<div class="grid gap-4 sm:grid-cols-2">
	{#each posts as post (post.slug)}
		<PostCard {post} />
	{/each}
</div>
