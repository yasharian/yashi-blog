<script lang="ts">
        import Seo from '$lib/components/Seo.svelte';
        import PostList from '$lib/components/PostList.svelte';
        import { u } from '$lib/utils/urls';
        import type { PageProps } from './$types';

        let { data }: PageProps = $props();
</script>

<Seo
        title={`#${data.tag}`}
        description={`Essays tagged #${data.tag}.`}
        path={`/tags/${data.tag}`}
/>

<section class="py-10 sm:py-14">
        <p class="text-xs text-accent">// tag</p>
        <h1 class="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">#{data.tag}</h1>
        <p class="mt-4 text-sm text-muted">
                {data.posts.length}
                {data.posts.length === 1 ? 'essay' : 'essays'} with this tag ·
                <a
                        href={u('/tags')}
                        class="text-accent transition-colors duration-200 hover:text-accent-strong">all tags</a
                >
        </p>
</section>

<PostList posts={data.posts} />
