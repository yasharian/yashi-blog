<script lang="ts">
        import Seo from '$lib/components/Seo.svelte';
        import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
        import { u } from '$lib/utils/urls';
        import type { PageProps } from './$types';

        let { data }: PageProps = $props();

        function countLabel(count: number): string {
                return `${count} ${count === 1 ? 'essay' : 'essays'}`;
        }
</script>

<Seo title="Tags" description="Browse the essays by theme." path="/tags" />

<section class="py-10 sm:py-12">
        <Breadcrumbs items={[{ label: 'home', href: '/' }, { label: 'tags' }]} />
        <p class="mt-6 text-xs text-accent">// index</p>
        <div class="mt-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
                <h1 class="text-3xl font-semibold tracking-tight sm:text-4xl"># tags</h1>
                <p class="text-xs text-muted">
                        {data.tags.length}
                        {data.tags.length === 1 ? 'theme' : 'themes'}
                </p>
        </div>
        <p class="mt-4 text-sm text-muted">Every essay, grouped by theme.</p>
</section>

<ul class="stagger grid grid-cols-1 border-t border-l border-line sm:grid-cols-2" role="list">
        {#each data.tags as t, i (t.tag)}
                <li class="border-r border-b border-line">
                        <a
                                href={u(`/tags/${t.tag}`)}
                                class="group flex items-baseline gap-3 px-4 py-4 transition-colors duration-200 hover:bg-surface"
                        >
                                <span class="text-xs text-faint">{String(i + 1).padStart(2, '0')}</span>
                                <span
                                        class="text-sm font-medium tracking-tight transition-colors duration-200 group-hover:text-accent"
                                        >#{t.tag}</span
                                >
                                <span class="ml-auto text-xs text-muted">{countLabel(t.count)}</span>
                        </a>
                </li>
        {/each}
</ul>
