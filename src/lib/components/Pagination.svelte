<script lang="ts">
        import { u } from '$lib/utils/urls';

        let { page, pageCount }: { page: number; pageCount: number } = $props();

        const pages = $derived(Array.from({ length: pageCount }, (_, i) => i + 1));

        function link(n: number): string {
                return n <= 1 ? u('/') : u(`/page/${n}`);
        }
</script>

{#if pageCount > 1}
        <nav
                class="stagger mt-10 flex flex-wrap items-center justify-center gap-2 text-sm"
                aria-label="Pagination"
        >
                {#if page > 1}
                        <a
                                href={link(page - 1)}
                                class="corners corners--hover corners--r6 rounded-md border border-line px-3 py-1.5 transition-colors duration-200 hover:border-accent hover:text-accent"
                        >
                                ← prev
                        </a>
                {/if}

                {#each pages as n (n)}
                        {#if n === page}
                                <span
                                        class="corners corners--r6 corners--ink rounded-md border border-accent bg-accent px-3 py-1.5 font-medium text-accent-ink"
                                        aria-current="page">{n}</span
                                >
                        {:else}
                                <a
                                        href={link(n)}
                                        class="corners corners--hover corners--r6 rounded-md border border-line px-3 py-1.5 transition-colors duration-200 hover:border-accent hover:text-accent"
                                >
                                        {n}
                                </a>
                        {/if}
                {/each}

                {#if page < pageCount}
                        <a
                                href={link(page + 1)}
                                class="corners corners--hover corners--r6 rounded-md border border-line px-3 py-1.5 transition-colors duration-200 hover:border-accent hover:text-accent"
                        >
                                next →
                        </a>
                {/if}
        </nav>
{/if}
