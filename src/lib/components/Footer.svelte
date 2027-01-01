<script lang="ts">
        import { footerArt, footerLinks, footerProjects, site } from '$lib/config';
        import { lqipStyle } from '$lib/image-lqip';
        import { assetUrl, u } from '$lib/utils/urls';
        import Logo from '$lib/components/Logo.svelte';

        /**
         * Copyright year in the author's timezone. Using the build machine's
         * local/UTC year would print the previous year for a few hours after
         * midnight on Jan 1 (CI runs in UTC), so the zone is pinned.
         */
        const year = new Intl.DateTimeFormat('en-US', {
                year: 'numeric',
                timeZone: 'Asia/Tehran'
        }).format(new Date());

        /** Column 2 — page index. RSS is a file endpoint, so it goes through `u()`. */
        const pageLinks = [
                { label: 'Essays', href: '/' },
                { label: 'Tags', href: '/tags' },
                { label: 'About', href: '/about' },
                { label: 'RSS', href: '/rss.xml' }
        ];

        /** Phone/email are config values; keep `tel:` / `mailto:` intact if present. */
        function hrefFor(link: { label: string; href: string }): string {
                if (link.label === 'phone' && !link.href.startsWith('tel:')) return `tel:${link.href}`;
                if (link.label === 'email' && !link.href.startsWith('mailto:')) return `mailto:${link.href}`;
                return link.href;
        }

        function isExternal(href: string): boolean {
                return href.startsWith('http');
        }
</script>

<footer class="mt-20 {footerArt ? '' : 'border-t border-line'}">
        {#if footerArt}
                <div class="border-b border-line">
                        <img
                                src={assetUrl(footerArt)}
                                alt="Flat, grainy landscape closing the page, its subject resting along the bottom of the frame"
                                class="block h-[36vh] min-h-56 w-full object-cover object-bottom"
                                style={lqipStyle(footerArt, 'bottom')}
                                loading="lazy"
                        />
                </div>
        {/if}

        <div class="mx-auto max-w-4xl px-4 py-10 sm:px-6">
                <div class="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
                        <div>
                                <Logo class="logo-fill--accent h-9 w-auto" />
                                <p class="mt-4 text-sm font-semibold text-text">{site.name}</p>
                                <p class="text-xs text-muted">{site.author}</p>
                                <p class="mt-2 text-xs text-muted">© {year}</p>
                        </div>

                        <div>
                                <h2 class="text-xs tracking-wider text-muted uppercase">page</h2>
                                <ul class="mt-3 space-y-1.5">
                                        {#each pageLinks as item (item.href)}
                                                <li>
                                                        <a
                                                                href={u(item.href)}
                                                                class="text-sm text-muted transition-colors duration-200 hover:text-accent"
                                                                >{item.label}</a
                                                        >
                                                </li>
                                        {/each}
                                </ul>
                        </div>

                        <div>
                                <h2 class="text-xs tracking-wider text-muted uppercase">links</h2>
                                <ul class="mt-3 space-y-1.5">
                                        {#each footerLinks as link (link.label)}
                                                {#if link.href}
                                                        <li>
                                                                <a
                                                                        href={hrefFor(link)}
                                                                        target={isExternal(link.href) ? '_blank' : undefined}
                                                                        rel={isExternal(link.href) ? 'noopener noreferrer' : undefined}
                                                                        class="text-sm text-muted transition-colors duration-200 hover:text-accent"
                                                                        >{link.label}</a
                                                                >
                                                        </li>
                                                {/if}
                                        {/each}
                                </ul>
                        </div>

                        <div>
                                <h2 class="text-xs tracking-wider text-muted uppercase">projects</h2>
                                <ul class="mt-3 space-y-2">
                                        {#each footerProjects as project (project.href)}
                                                <li>
                                                        <a
                                                                href={project.href}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                class="group flex items-center gap-2"
                                                        >
                                                                <img
                                                                        src={assetUrl(project.icon)}
                                                                        alt=""
                                                                        width="24"
                                                                        height="24"
                                                                        loading="lazy"
                                                                        class="h-6 w-6 shrink-0 rounded-sm border border-line object-cover"
                                                                        style={lqipStyle(project.icon)}
                                                                />
                                                                <span
                                                                        class="text-sm text-muted transition-colors duration-200 group-hover:text-accent"
                                                                        >{project.name}</span
                                                                >
                                                        </a>
                                                </li>
                                        {/each}
                                </ul>
                        </div>
                </div>
        </div>
</footer>
