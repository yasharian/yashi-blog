<script lang="ts">
        import Seo from '$lib/components/Seo.svelte';
        import { u } from '$lib/utils/urls';
        import type { PageProps } from './$types';

        let { data }: PageProps = $props();
</script>

<Seo title="Tags" description="Browse the essays by theme." path="/tags" />

<section class="py-10 sm:py-14">
        <div class="nb-panel nb-reveal p-5 sm:p-8">
                <p class="text-xs text-accent">// index</p>
                <div class="mt-3 flex flex-wrap items-end justify-between gap-4">
                        <h1 class="text-3xl font-semibold tracking-tight sm:text-4xl"># tags</h1>
                        <span class="nb-badge">{data.tags.length} tags</span>
                </div>
                <p class="mt-4 text-sm text-muted">Every essay, grouped by theme.</p>
        </div>

        <ul class="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3" role="list">
                {#each data.tags as t (t.tag)}
                        <li>
                                <a href={u(`/tags/${t.tag}`)} class="nb-tag-card group">
                                        <span
                                                class="text-base font-semibold tracking-tight transition-colors duration-150 group-hover:text-accent"
                                                >#{t.tag}</span
                                        >
                                        <span class="nb-badge">{t.count}</span>
                                </a>
                        </li>
                {/each}
        </ul>
</section>
