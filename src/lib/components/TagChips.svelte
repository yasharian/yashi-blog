<script lang="ts">
	import { u } from '$lib/utils/urls';

	let { tags, large = false }: { tags: string[]; large?: boolean } = $props();
</script>

{#if tags.length}
	<ul class="flex flex-wrap gap-1.5" role="list">
		{#each tags as tag (tag)}
			<li>
				<a class="tag-chip {large ? 'text-sm' : ''}" href={u(`/tags/${tag}`)}>#{tag}</a>
			</li>
		{/each}
	</ul>
{/if}
