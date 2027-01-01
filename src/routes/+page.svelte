<script lang="ts">
        import Seo from '$lib/components/Seo.svelte';
        import PostList from '$lib/components/PostList.svelte';
        import Pagination from '$lib/components/Pagination.svelte';
        import Hero from '$lib/components/Hero.svelte';
        import Logo from '$lib/components/Logo.svelte';
        import { site } from '$lib/config';
        import type { PageProps } from './$types';

        let { data }: PageProps = $props();
</script>

<Seo title={site.name} description={site.description} path="/" />

<!--
        Home opening: the brand mark, centered, inside the docs shell — the
        navbar above it is always visible.
-->
<section id="logo-masthead" class="logo-masthead flex justify-center pb-2 pt-12 sm:pt-14" aria-hidden="true">
        <Logo class="logo-fill--accent h-[clamp(180px,26vh,240px)] w-auto" />
</section>

<section class="stagger pb-8 pt-8 sm:pb-10 sm:pt-10">
        <p class="text-xs text-accent">// a blog about good memories</p>
        <h1 class="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"># {site.name}</h1>
        <p class="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{site.description}</p>
</section>

<Hero />

<PostList posts={data.items} />
<Pagination page={data.page} pageCount={data.pageCount} />

<p class="reveal reveal--late mt-10 text-center text-xs text-muted/80">
        {data.total}
        {data.total === 1 ? 'essay' : 'essays'} · page {data.page} of {data.pageCount}
</p>
