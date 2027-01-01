<script lang="ts">
        import { page } from '$app/state';
        import { formatShortDate } from '$lib/utils/format';
        import { u } from '$lib/utils/urls';
        import type { NavEssay, TagSummary } from '$lib/types';

        /**
         * The docs-shell navigation tree (Langfuse-style): collapsible groups
         * — guide, essays, tags — rendered inside the desktop sidebar and the
         * mobile drawer alike. Active entries are resolved from the current
         * route against base-safe `u()` hrefs.
         */
        let {
                essays,
                tags,
                onNavigate
        }: {
                essays: NavEssay[];
                tags: TagSummary[];
                onNavigate?: () => void;
        } = $props();

        const path = $derived(page.url.pathname);

        let open = $state({ essays: true, tags: false });

        function isActive(href: string): boolean {
                return path === href;
        }

        function essayHref(slug: string): string {
                return u(`/posts/${slug}`);
        }

        function tagHref(tag: string): string {
                return u(`/tags/${tag}`);
        }

        const guide = [
                { label: 'welcome', href: u('/') },
                { label: 'about', href: u('/about') }
        ];
</script>

<nav class="sidebar-nav flex flex-col gap-6 text-sm" aria-label="Docs navigation">
        <!-- guide -->
        <div>
                <p class="px-2.5 text-xs tracking-wider text-muted uppercase">// guide</p>
                <ul class="mt-2 space-y-0.5" role="list">
                        {#each guide as item (item.href)}
                                <li>
                                        <a
                                                href={item.href}
                                                onclick={onNavigate}
                                                aria-current={isActive(item.href) ? 'page' : undefined}
                                                class="block rounded-md px-2.5 py-1.5 transition-colors duration-200
                                                        {isActive(item.href)
                                                                ? 'bg-surface font-medium text-accent'
                                                                : 'text-muted hover:bg-surface/60 hover:text-text'}"
                                        >
                                                {item.label}
                                        </a>
                                </li>
                        {/each}
                </ul>
        </div>

        <!-- essays (collapsible) -->
        <div>
                <button
                        type="button"
                        onclick={() => (open.essays = !open.essays)}
                        aria-expanded={open.essays}
                        class="flex w-full items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs tracking-wider text-muted uppercase transition-colors duration-200 hover:text-text"
                >
                        <svg
                                class="h-3 w-3 text-faint transition-transform duration-200 {open.essays
                                        ? 'rotate-90'
                                        : ''}"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                        >
                                <path d="m9 18 6-6-6-6" />
                        </svg>
                        <span>// essays</span>
                        <span class="ml-auto text-[10px] normal-case tracking-normal text-faint"
                                >{essays.length}</span
                        >
                </button>
                <div class="nav-collapse {open.essays ? 'nav-collapse--open' : ''}">
                        <div class="nav-collapse-inner">
                                <ul class="mt-1 space-y-0.5" role="list">
                                        {#each essays as essay (essay.slug)}
                                                {@const href = essayHref(essay.slug)}
                                                <li>
                                                        <a
                                                                {href}
                                                                onclick={onNavigate}
                                                                aria-current={isActive(href) ? 'page' : undefined}
                                                                class="flex items-baseline justify-between gap-2 rounded-md px-2.5 py-1.5 transition-colors duration-200
                                                                        {isActive(href)
                                                                                ? 'bg-surface font-medium text-accent'
                                                                                : 'text-muted hover:bg-surface/60 hover:text-text'}"
                                                        >
                                                                <span class="min-w-0 truncate">{essay.title}</span>
                                                                <span class="shrink-0 text-[10px] text-faint"
                                                                        >{formatShortDate(essay.date)}</span
                                                                >
                                                        </a>
                                                </li>
                                        {/each}
                                </ul>
                        </div>
                </div>
        </div>

        <!-- tags (collapsible) -->
        <div>
                <button
                        type="button"
                        onclick={() => (open.tags = !open.tags)}
                        aria-expanded={open.tags}
                        class="flex w-full items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs tracking-wider text-muted uppercase transition-colors duration-200 hover:text-text"
                >
                        <svg
                                class="h-3 w-3 text-faint transition-transform duration-200 {open.tags ? 'rotate-90' : ''}"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                        >
                                <path d="m9 18 6-6-6-6" />
                        </svg>
                        <span>// tags</span>
                        <span class="ml-auto text-[10px] normal-case tracking-normal text-faint"
                                >{tags.length}</span
                        >
                </button>
                <div class="nav-collapse {open.tags ? 'nav-collapse--open' : ''}">
                        <div class="nav-collapse-inner">
                                <ul class="mt-1 space-y-0.5" role="list">
                                        {#each tags as t (t.tag)}
                                                {@const href = tagHref(t.tag)}
                                                <li>
                                                        <a
                                                                {href}
                                                                onclick={onNavigate}
                                                                aria-current={isActive(href) ? 'page' : undefined}
                                                                class="flex items-baseline justify-between gap-2 rounded-md px-2.5 py-1.5 transition-colors duration-200
                                                                        {isActive(href)
                                                                                ? 'bg-surface font-medium text-accent'
                                                                                : 'text-muted hover:bg-surface/60 hover:text-text'}"
                                                        >
                                                                <span class="min-w-0 truncate">#{t.tag}</span>
                                                                <span class="shrink-0 text-[10px] text-faint"
                                                                        >{t.count}</span
                                                                >
                                                        </a>
                                                </li>
                                        {/each}
                                </ul>
                        </div>
                </div>
        </div>
</nav>
