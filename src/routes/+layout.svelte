<script lang="ts">
        import '@fontsource/fira-code/400.css';
        import '@fontsource/fira-code/500.css';
        import '@fontsource/fira-code/600.css';
        import '@fontsource/fira-code/700.css';
        import '../app.css';
        import { page } from '$app/state';
        import Header from '$lib/components/Header.svelte';
        import Footer from '$lib/components/Footer.svelte';
        import ReadingProgress from '$lib/components/ReadingProgress.svelte';
        import Sidebar from '$lib/components/Sidebar.svelte';
        import MobileDrawer from '$lib/components/MobileDrawer.svelte';
        import SearchPalette from '$lib/components/SearchPalette.svelte';
        import { site } from '$lib/config';

        let { data, children } = $props();

        // Remount the page content on navigation so the docs shell stays put
        // while the column rises softly into place.
        const routeKey = $derived(page.url.pathname);
</script>

<svelte:head>
        <title>{site.name}</title>
</svelte:head>

<ReadingProgress />

<div class="flex min-h-screen flex-col">
        <Header />

        <div class="mx-auto flex w-full max-w-6xl flex-1 items-start px-4 sm:px-6">
                <Sidebar essays={data.navEssays} tags={data.navTags} />
                <main class="min-w-0 flex-1 lg:pl-8">
                        {#key routeKey}
                                <div class="page-rise">
                                        {@render children()}
                                </div>
                        {/key}
                </main>
        </div>

        <Footer />
</div>

<MobileDrawer essays={data.navEssays} tags={data.navTags} />
<SearchPalette />
