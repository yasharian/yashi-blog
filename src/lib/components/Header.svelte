<script lang="ts">
        import { page } from '$app/state';
        import { nav, site } from '$lib/config';
        import { u } from '$lib/utils/urls';
        import { ui } from '$lib/stores/ui.svelte';
        import Logo from '$lib/components/Logo.svelte';
        import ThemeToggle from '$lib/components/ThemeToggle.svelte';

        // Route-pattern identity — base-path independent.
        const path = $derived(page.url.pathname);

        function isActive(href: string): boolean {
                const full = u(href);
                if (href === '/') return path === full || path === full.replace(/\/$/, '');
                return path.startsWith(full);
        }
</script>

<header class="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
        <div class="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 sm:px-6">
                <!-- Mobile menu trigger (drawer below lg) -->
                <button
                        type="button"
                        onclick={() => (ui.drawerOpen = true)}
                        class="corners corners--hover corners--r6 inline-flex h-7 w-7 items-center justify-center rounded-md border border-line text-muted transition-colors duration-200 hover:border-accent hover:text-accent lg:hidden"
                        aria-label="Open menu"
                        title="Open menu"
                >
                        <svg
                                class="h-3.5 w-3.5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                aria-hidden="true"
                        >
                                <path d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                </button>

                <!-- Brand -->
                <a href={u('/')} class="flex items-center gap-2.5 text-sm font-semibold tracking-tight">
                        <Logo class="h-7 w-auto shrink-0" />
                        <span class="hidden sm:inline">{site.name}</span>
                        <span class="cursor-blink ml-0.5 text-accent" aria-hidden="true">_</span>
                </a>

                <div class="ml-auto flex items-center gap-3 sm:gap-4">
                        <!-- Search trigger -->
                        <button
                                type="button"
                                onclick={() => (ui.searchOpen = true)}
                                class="corners corners--hover corners--r6 hidden h-8 items-center gap-2 rounded-md border border-line px-2.5 text-xs text-muted transition-colors duration-200 hover:border-accent hover:text-accent sm:flex"
                                aria-label="Search (Ctrl+K)"
                                title="Search (Ctrl+K)"
                        >
                                <svg
                                        class="h-3.5 w-3.5"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="2"
                                        stroke-linecap="round"
                                        aria-hidden="true"
                                >
                                        <circle cx="11" cy="11" r="7" />
                                        <path d="m20 20-3.5-3.5" />
                                </svg>
                                <span>search</span>
                                <kbd>⌘K</kbd>
                        </button>
                        <button
                                type="button"
                                onclick={() => (ui.searchOpen = true)}
                                class="corners corners--hover corners--r6 inline-flex h-7 w-7 items-center justify-center rounded-md border border-line text-muted transition-colors duration-200 hover:border-accent hover:text-accent sm:hidden"
                                aria-label="Search"
                                title="Search"
                        >
                                <svg
                                        class="h-3.5 w-3.5"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="2"
                                        stroke-linecap="round"
                                        aria-hidden="true"
                                >
                                        <circle cx="11" cy="11" r="7" />
                                        <path d="m20 20-3.5-3.5" />
                                </svg>
                        </button>

                        <!-- Primary nav (drawer covers below md) -->
                        <nav
                                class="hidden items-center gap-4 text-sm md:flex"
                                aria-label="Main navigation"
                        >
                                {#each nav as item (item.href)}
                                        <a
                                                href={u(item.href)}
                                                aria-current={isActive(item.href) ? 'page' : undefined}
                                                class="transition-colors duration-200
                                                        {isActive(item.href) ? 'text-accent' : 'text-muted hover:text-text'}"
                                        >
                                                {item.label}
                                        </a>
                                {/each}
                        </nav>

                        <ThemeToggle />

                        <a
                                href={u('/rss.xml')}
                                class="text-muted transition-colors duration-200 hover:text-accent"
                                aria-label="RSS feed"
                                title="RSS feed"
                        >
                                [rss]
                        </a>
                </div>
        </div>
</header>
