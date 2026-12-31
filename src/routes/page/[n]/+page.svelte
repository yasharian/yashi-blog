<script lang="ts">
        import Seo from '$lib/components/Seo.svelte';
        import PostList from '$lib/components/PostList.svelte';
        import Pagination from '$lib/components/Pagination.svelte';
        import type { PageProps } from './$types';

        let { data }: PageProps = $props();
</script>

<Seo
        title="All essays"
        description="Every essay, page by page."
        path={`/page/${data.page}`}
        noindex={data.page > 1}
/>

<section class="py-10 sm:py-14">
        <p class="text-xs text-accent">// archive</p>
        <h1 class="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"># all essays</h1>
        <p class="mt-4 text-sm text-muted">
                Page {data.page} of {data.pageCount} · {data.total}
                {data.total === 1 ? 'essay' : 'essays'}
        </p>
</section>

<PostList posts={data.items} />
<Pagination page={data.page} pageCount={data.pageCount} />
