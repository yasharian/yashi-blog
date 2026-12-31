<script lang="ts">
        import '@fontsource/fira-code/400.css';
        import '@fontsource/fira-code/500.css';
        import '@fontsource/fira-code/600.css';
        import '@fontsource/fira-code/700.css';
        import '../app.css';
        import Header from '$lib/components/Header.svelte';
        import Footer from '$lib/components/Footer.svelte';
        import ReadingProgress from '$lib/components/ReadingProgress.svelte';
        import { site } from '$lib/config';

        let { children } = $props();
</script>

<svelte:head>
        <title>{site.name}</title>
</svelte:head>

<ReadingProgress />

<div class="flex min-h-screen flex-col">
        <Header />
        <main class="mx-auto w-full max-w-4xl flex-1 px-4 sm:px-6">
                {@render children()}
        </main>
        <Footer />
</div>
