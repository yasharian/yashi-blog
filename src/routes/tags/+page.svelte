<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { u } from '$lib/utils/urls';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<Seo title="Tags" description="Browse the essays by theme." path="/tags" />

<section class="py-10 sm:py-14">
	<p class="text-xs font-semibold tracking-widest text-accent uppercase">Index</p>
	<h1 class="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Tags</h1>
	<p class="mt-4 text-muted">Every essay, grouped by theme.</p>

	<ul class="mt-8 flex flex-wrap gap-3" role="list">
		{#each data.tags as t (t.tag)}
			<li>
				<a href={u(`/tags/${t.tag}`)} class="tag-chip text-sm">
					#{t.tag}
					<span class="ml-1 rounded-full bg-accent-soft px-1.5 text-xs font-medium text-accent-strong">
						{t.count}
					</span>
				</a>
			</li>
		{/each}
	</ul>
</section>
