<script lang="ts">
        import { tick } from 'svelte';
        import { fade } from 'svelte/transition';
        import { goto } from '$app/navigation';
        import { motionDuration, ui } from '$lib/stores/ui.svelte';
        import { u } from '$lib/utils/urls';

        type Entry = {
                title: string;
                href: string;
                description: string;
                tags: string[];
                date: string;
        };

        /** Lazy-loaded index from /search-index.json (prerendered). */
        let entries = $state<Entry[]>([]);
        let loaded = $state(false);
        let query = $state('');
        let activeIndex = $state(0);
        let input = $state<HTMLInputElement | null>(null);

        const open = $derived(ui.searchOpen);

        const results = $derived.by(() => {
                const q = query.trim().toLowerCase();
                if (!q) return entries.slice(0, 8);
                return entries
                        .filter((e) =>
                                `${e.title} ${e.description} ${e.tags.join(' ')}`.toLowerCase().includes(q)
                        )
                        .slice(0, 10);
        });

        async function load(): Promise<void> {
                if (loaded) return;
                loaded = true;
                try {
                        const res = await fetch(u('/search-index.json'));
                        entries = await res.json();
                } catch {
                        // Index unavailable (offline / private mode); the palette stays usable empty.
                }
        }

        // Reset the query and focus the input each time the palette opens.
        $effect(() => {
                if (!open) return;
                void load();
                query = '';
                activeIndex = 0;
                void tick().then(() => input?.focus());
        });

        function close(): void {
                ui.searchOpen = false;
        }

        function choose(entry: Entry | undefined): void {
                if (!entry) return;
                close();
                void goto(entry.href);
        }

        function onWindowKeydown(event: KeyboardEvent): void {
                // Global open/close shortcuts: ⌘K / Ctrl K, or `/` outside form fields.
                const typing =
                        event.target instanceof HTMLElement &&
                        (event.target.tagName === 'INPUT' ||
                                event.target.tagName === 'TEXTAREA' ||
                                event.target.isContentEditable);
                if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
                        event.preventDefault();
                        ui.searchOpen = !ui.searchOpen;
                        return;
                }
                if (event.key === '/' && !typing) {
                        event.preventDefault();
                        ui.searchOpen = true;
                        return;
                }
                if (!open) return;
                if (event.key === 'Escape') {
                        close();
                } else if (event.key === 'ArrowDown') {
                        event.preventDefault();
                        activeIndex = Math.min(activeIndex + 1, results.length - 1);
                } else if (event.key === 'ArrowUp') {
                        event.preventDefault();
                        activeIndex = Math.max(activeIndex - 1, 0);
                } else if (event.key === 'Enter') {
                        event.preventDefault();
                        choose(results[activeIndex]);
                }
        }

        // Lock page scroll while the palette is open.
        $effect(() => {
                if (!open || typeof document === 'undefined') return;
                const previous = document.body.style.overflow;
                document.body.style.overflow = 'hidden';
                return () => {
                        document.body.style.overflow = previous;
                };
        });
</script>

<svelte:window onkeydown={onWindowKeydown} />

{#if open}
        <div class="fixed inset-0 z-[60]">
                <button
                        type="button"
                        aria-label="Close search"
                        onclick={close}
                        class="absolute inset-0 bg-bg/70 backdrop-blur-sm"
                        transition:fade={{ duration: motionDuration(150) }}
                ></button>

                <div
                        role="dialog"
                        aria-modal="true"
                        aria-label="Search essays"
                        class="corners corners--flush corners--r8 palette-pop absolute inset-x-4 top-[12vh] mx-auto max-w-xl overflow-hidden
                                rounded-lg border border-line bg-bg shadow-overlay"
                >
                        <div class="flex h-12 items-center gap-2.5 border-b border-line-subtle px-4">
                                <span class="text-sm text-accent" aria-hidden="true">›</span>
                                <input
                                        bind:this={input}
                                        bind:value={query}
                                        oninput={() => (activeIndex = 0)}
                                        type="text"
                                        placeholder="search essays…"
                                        class="h-full min-w-0 flex-1 bg-transparent text-sm text-text outline-none placeholder:text-faint"
                                />
                                <kbd class="text-[10px]">esc</kbd>
                        </div>

                        <ul
                                class="sidebar-scroll max-h-[46vh] overflow-y-auto p-2"
                                role="listbox"
                                aria-label="Search results"
                        >
                                {#each results as entry, i (entry.href)}
                                        <li role="option" aria-selected={i === activeIndex}>
                                                <a
                                                        href={entry.href}
                                                        onclick={close}
                                                        onmouseenter={() => (activeIndex = i)}
                                                        class="result-row block rounded-md px-3 py-2 {i === activeIndex
                                                                ? 'bg-surface'
                                                                : ''}"
                                                >
                                                        <span
                                                                class="block truncate text-sm transition-colors duration-200
                                                                        {i === activeIndex ? 'text-accent' : 'text-text'}"
                                                        >
                                                                {entry.title}
                                                        </span>
                                                        <span class="mt-0.5 block truncate text-xs text-muted">
                                                                {entry.description}
                                                        </span>
                                                </a>
                                        </li>
                                {/each}
                                {#if !results.length}
                                        <li
                                                class="px-3 py-8 text-center text-xs text-faint"
                                                aria-live="polite"
                                        >
                                                no matches
                                        </li>
                                {/if}
                        </ul>

                        <div
                                class="flex items-center gap-4 border-t border-line-subtle px-4 py-2 text-[10px] text-faint"
                        >
                                <span class="flex items-center gap-1"><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
                                <span class="flex items-center gap-1"><kbd>↵</kbd> open</span>
                                <span class="ml-auto hidden sm:block">Yashi Days · search</span>
                        </div>
                </div>
        </div>
{/if}
