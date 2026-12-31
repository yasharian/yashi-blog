<script lang="ts">
        import { page } from '$app/state';
        import { nav, site } from '$lib/config';
        import { u } from '$lib/utils/urls';
        import Logo from '$lib/components/Logo.svelte';
        import ThemeToggle from '$lib/components/ThemeToggle.svelte';

        const path = $derived(page.url.pathname);
        // Route-pattern identity — base-path independent (u('/') is compiled
        // to a relative "./" on the client, so pathname comparison fails).
        const isHome = $derived(page.route.id === '/');

        /**
         * Home opens as a poster: the masthead mark sits top-center and the
         * header bar is off-screen. Once the mark has scrolled up past the
         * header line it "docks" — the bar slides in with a small stroke
         * rendering of the same mark top-left. Every other route shows the
         * header from the start.
         */
        let docked = $state(false);

        function isActive(href: string): boolean {
                const full = u(href);
                if (href === '/') return path === full || path === full.replace(/\/$/, '');
                return path.startsWith(full);
        }

        function measure(): void {
                if (!isHome) {
                        docked = true;
                        return;
                }
                const masthead = document.getElementById('logo-masthead');
                docked = masthead
                        ? masthead.getBoundingClientRect().bottom <= 64
                        : window.scrollY > 240;
        }

        // Re-measure on scroll/resize and after every route change.
        $effect(() => {
                void path;
                measure();
        });
</script>

<svelte:window onscroll={measure} onresize={measure} />

<header
        class="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur transition-all duration-200
                {isHome && !docked ? 'pointer-events-none -translate-y-full opacity-0' : 'translate-y-0 opacity-100'}"
>
        <div class="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-6">
                <a
                        href={u('/')}
                        class="flex items-center gap-2.5 text-sm font-semibold tracking-tight"
                >
                        <Logo class="logo-stroke--icon h-7 w-auto shrink-0" />
                        <span>{site.name}</span>
                        <span class="cursor-blink ml-0.5 text-accent" aria-hidden="true">_</span>
                </a>

                <nav class="flex items-center gap-4 text-sm sm:gap-5" aria-label="Main navigation">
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

                        <ThemeToggle />

                        <a
                                href={u('/rss.xml')}
                                class="text-muted transition-colors duration-200 hover:text-accent"
                                aria-label="RSS feed"
                                title="RSS feed"
                        >
                                [rss]
                        </a>
                </nav>
        </div>
</header>
