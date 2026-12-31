<script lang="ts">
        import Seo from '$lib/components/Seo.svelte';
        import { u } from '$lib/utils/urls';
        import type { PageProps } from './$types';

        let { data }: PageProps = $props();
</script>

<Seo title="Tags" description="Browse the essays by theme." path="/tags" />

<section class="py-10 sm:py-14">
        <p class="text-xs text-accent">// index</p>
        <h1 class="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"># tags</h1>
        <p class="mt-4 text-sm text-muted">Every essay, grouped by theme.</p>

        <ul class="mt-8 flex flex-wrap gap-x-4 gap-y-2" role="list">
                {#each data.tags as t (t.tag)}
                        <li>
                                <a
                                        href={u(`/tags/${t.tag}`)}
                                        class="text-sm transition-colors duration-200 hover:text-accent"
                                >
                                        [{t.tag} · {t.count}]
                                </a>
                        </li>
                {/each}
        </ul>
</section>
