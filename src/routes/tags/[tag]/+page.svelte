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
        <div class="nb-panel nb-reveal p-5 sm:p-8">
                <p class="text-xs text-accent">// tag</p>
                <div class="mt-3 flex flex-wrap items-end justify-between gap-4">
                        <h1 class="text-3xl font-semibold tracking-tight sm:text-4xl">#{data.tag}</h1>
                        <span class="nb-badge">
                                {data.posts.length}
                                {data.posts.length === 1 ? 'essay' : 'essays'}
                        </span>
                </div>
                <a href={u('/tags')} class="nb-button mt-5">← all tags</a>
        </div>
</section>

<PostList posts={data.posts} variant="brutal" />
