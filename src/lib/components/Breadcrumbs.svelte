<script lang="ts">
        import { u } from '$lib/utils/urls';

        /**
         * Docs-style breadcrumb trail: `home › essays › <current>`. The last
         * item is the current page (no link); every other item links through
         * base-safe `u()`.
         */
        let { items }: { items: { label: string; href?: string }[] } = $props();

        const last = items.length - 1;
</script>

<nav class="flex flex-wrap items-center gap-2 text-xs text-muted" aria-label="Breadcrumb">
        {#each items as item, i (item.label)}
                {#if i > 0}
                        <span class="text-faint" aria-hidden="true">›</span>
                {/if}
                {#if item.href && i < last}
                        <a
                                href={u(item.href)}
                                class="transition-colors duration-200 hover:text-accent"
                        >
                                {item.label}
                        </a>
                {:else}
                        <span class="truncate text-text" aria-current={i === last ? 'page' : undefined}>
                                {item.label}
                        </span>
                {/if}
        {/each}
</nav>
