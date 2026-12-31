<script lang="ts">
        import type { TocItem } from '$lib/types';

        let { items }: { items: TocItem[] } = $props();

        let activeId = $state('');

        $effect(() => {
                activeId = items[0]?.id ?? '';
                if (!items.length || typeof document === 'undefined') return;

                const observer = new IntersectionObserver(
                        (entries) => {
                                for (const entry of entries) {
                                        if (entry.isIntersecting) activeId = entry.target.id;
                                }
                        },
                        // Consider a heading active while it sits in the top third of the viewport.
                        { rootMargin: '-80px 0px -70% 0px' }
                );

                for (const item of items) {
                        const el = document.getElementById(item.id);
                        if (el) observer.observe(el);
                }

                return () => observer.disconnect();
        });
</script>

{#if items.length}
        <nav class="text-sm" aria-label="Table of contents">
                <p class="mb-3 text-xs tracking-wider text-muted uppercase">// on this page</p>
                <ul class="space-y-1.5" role="list">
                        {#each items as item (item.id)}
                                <li>
                                        <a
                                                href="#{item.id}"
                                                class="block border-l py-0.5 transition-colors duration-200 {item.level === 3
                                                        ? 'pl-5'
                                                        : 'pl-3'}
                                                        {activeId === item.id
                                                        ? 'border-accent text-accent'
                                                        : 'border-line-subtle text-muted hover:text-text'}"
                                        >
                                                {item.text}
                                        </a>
                                </li>
                        {/each}
                </ul>
        </nav>
{/if}
