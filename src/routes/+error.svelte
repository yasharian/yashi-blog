<script lang="ts">
        import { page } from '$app/state';
        import Seo from '$lib/components/Seo.svelte';
        import { u } from '$lib/utils/urls';
</script>

<Seo
        title={page.status === 404 ? 'Page not found' : `Error ${page.status}`}
        description="This page does not exist."
        path="/404"
        noindex
/>

<section class="flex min-h-[50vh] flex-col items-center justify-center py-16 text-center">
        <p class="text-6xl font-semibold tracking-tight text-accent">{page.status}</p>
        <h1 class="mt-4 max-w-md text-xl font-semibold leading-snug text-balance sm:text-2xl">
                {page.status === 404
                        ? 'This memory was never written down'
                        : 'Something went wrong on the way here'}
        </h1>
        <p class="mt-3 max-w-md text-sm text-muted">
                {page.status === 404
                        ? 'The page you are looking for does not exist — maybe the link was mistyped, or the essay moved.'
                        : page.error?.message}
        </p>
        <a
                href={u('/')}
                class="corners corners--hover corners--r6 mt-8 rounded-md border border-accent px-4 py-2 text-sm font-medium text-accent transition-colors duration-200 hover:bg-accent hover:text-accent-ink"
        >
                ← back to the essays
        </a>
</section>
