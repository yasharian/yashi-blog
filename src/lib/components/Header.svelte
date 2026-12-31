<script lang="ts">
        import { page } from '$app/state';
        import { nav, site } from '$lib/config';
        import { u } from '$lib/utils/urls';

        const path = $derived(page.url.pathname);

        function isActive(href: string): boolean {
                const full = u(href);
                if (href === '/') return path === full || path === full.replace(/\/$/, '');
                return path.startsWith(full);
        }
</script>

<header class="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
        <div class="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 sm:px-6">
                <a href={u('/')} class="flex items-baseline text-sm font-semibold tracking-tight">
                        <span>{site.name}</span>
                        <span class="cursor-blink ml-0.5 text-accent" aria-hidden="true">_</span>
                </a>

                <nav class="flex items-center gap-4 text-sm sm:gap-5" aria-label="Main navigation">
                        {#each nav as item (item.href)}
                                <a
                                        href={u(item.href)}
                                        aria-current={isActive(item.href) ? 'page' : undefined}
                                        class="transition-colors duration-200
                                                {isActive(item.href) ? 'text-accent' : 'text-muted hover:text-ink'}"
                                >
                                        {item.label}
                                </a>
                        {/each}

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
