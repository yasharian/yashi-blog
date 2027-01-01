<script lang="ts">
        import SidebarNav from '$lib/components/SidebarNav.svelte';
        import type { NavEssay, TagSummary } from '$lib/types';

        /**
         * Desktop docs sidebar: sticky under the navbar, scrolls independently,
         * separated from the content column by a single hairline. Hidden below
         * `lg` — the mobile drawer takes over.
         */
        let { essays, tags }: { essays: NavEssay[]; tags: TagSummary[] } = $props();
</script>

<aside
        class="sidebar-scroll sticky top-14 hidden h-[calc(100vh-3.5rem)] w-64 shrink-0 overflow-y-auto
                border-line-subtle py-8 pr-4 lg:block lg:border-r"
>
        <SidebarNav {essays} {tags} />
</aside>
