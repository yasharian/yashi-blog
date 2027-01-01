<script lang="ts">
        import type { TocItem } from '$lib/types';

        let { items }: { items: TocItem[] } = $props();

        let activeId = $state('');

        function linkClass(item: TocItem, active: boolean): string {
                return [
                        'block border-l py-0.5 transition-colors duration-200',
                        item.level === 3 ? 'pl-5' : 'pl-3',
                        active
                                ? 'border-accent text-accent'
                                : 'border-line-subtle text-muted hover:text-text'
                ].join(' ');
        }

        $effect(() => {
                activeId = items[0]?.id ?? '';
                if (!items.length || typeof document === 'undefined') return;

                // Track headings currently in the top band so the topmost one
                // stays active regardless of observer callback order.
                const visible = new Map<string, Element>();

                const observer = new IntersectionObserver(
                        (entries) => {
                                for (const entry of entries) {
                                        if (entry.isIntersecting) {
                                                visible.set(entry.target.id, entry.target);
                                        } else {
                                                visible.delete(entry.target.id);
                                        }
                                }

                                let topmost: Element | undefined;
                                for (const el of visible.values()) {
                                        const top = el.getBoundingClientRect().top;
                                        if (!topmost || top < topmost.getBoundingClientRect().top) {
                                                topmost = el;
                                        }
                                }
                                if (topmost) activeId = topmost.id;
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
                <p class="mb-3 text-xs text-accent">// on this page</p>
                <ul class="space-y-1.5" role="list">
                        {#each items as item (item.id)}
                                {@const active = activeId === item.id}
                                <li>
                                        <a
                                                href="#{item.id}"
                                                aria-current={active ? 'location' : undefined}
                                                class={linkClass(item, active)}
                                        >
                                                {item.text}
                                        </a>
                                </li>
                        {/each}
                </ul>
        </nav>
{/if}
