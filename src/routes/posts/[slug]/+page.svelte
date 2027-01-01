<script lang="ts" module>
        /**
         * Post bodies are compiled by mdsvex (with Shiki highlighting) at build
         * time. This glob turns each src/posts/<slug>.md into a lazily-loaded
         * Svelte component so pages only ship the body they render.
         */
        const bodyModules = import.meta.glob<Component>('/src/posts/*.md', {
                import: 'default',
                eager: true
        });
</script>

<script lang="ts">
        import type { Component } from 'svelte';
        import Seo from '$lib/components/Seo.svelte';
        import TagChips from '$lib/components/TagChips.svelte';
        import TableOfContents from '$lib/components/TableOfContents.svelte';
        import ReadingProgress from '$lib/components/ReadingProgress.svelte';
        import PostPoster from '$lib/components/PostPoster.svelte';
        import Comments from '$lib/components/Comments.svelte';
        import { formatDate } from '$lib/utils/format';
        import { u } from '$lib/utils/urls';
        import type { PageProps } from './$types';

        let { data }: PageProps = $props();

        const post = $derived(data.post);

        /** mdsvex-compiled post body component (available synchronously at SSR). */
        const Body = $derived(bodyModules[`/src/posts/${post.slug}.md`]);
</script>

<Seo
        title={post.title}
        description={post.description}
        path={`/posts/${post.slug}`}
        type="article"
        publishedTime={post.date}
        tags={post.tags}
/>

<ReadingProgress />

<article class="py-10 sm:py-14">
        {#if post.poster}
                <div class="mx-auto max-w-3xl">
                        <PostPoster file={post.poster} alt={post.title} />
                </div>
        {/if}

        <header class="mx-auto max-w-3xl">
                <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs text-muted">
                        <time datetime={post.date} class="text-accent"
                            >{formatDate(post.date)}</time
                        >
                        <span aria-hidden="true">·</span>
                        <span>{post.readingMinutes} min read</span>
                        <span class="ml-auto">
                                {post.toc.length}
                                {post.toc.length === 1 ? 'section' : 'sections'}
                        </span>
                </div>
                <h1 class="mt-3 text-2xl font-semibold leading-snug text-balance sm:text-3xl">
                        {post.title}
                </h1>
                <p class="mt-4 text-sm leading-relaxed text-muted">{post.description}</p>
                <div class="mt-5">
                        <TagChips tags={post.tags} large />
                </div>
        </header>

        <div class="mt-10 flex gap-10">
                <div class="min-w-0 flex-1">
                        <div class="mx-auto max-w-3xl">
                                {#if Body}
                                        <div class="prose">
                                                <Body />
                                        </div>
                                {/if}

                                {#if data.newer || data.older}
                                        <nav
                                                class="mt-14 flex flex-col gap-4 border-t border-line pt-6 text-sm sm:flex-row sm:justify-between"
                                                aria-label="Adjacent posts"
                                        >
                                                {#if data.newer}
                                                        <a href={u(`/posts/${data.newer.slug}`)} class="group">
                                                                <span
                                                                        class="block text-xs text-muted"
                                                                        >// newer</span
                                                                >
                                                                <span
                                                                        class="text-accent transition-colors duration-200 group-hover:text-accent-hover"
                                                                        >← {data.newer.title}</span
                                                                >
                                                        </a>
                                                {/if}
                                                {#if data.older}
                                                        <a
                                                                href={u(`/posts/${data.older.slug}`)}
                                                                class="group sm:text-right"
                                                        >
                                                                <span
                                                                        class="block text-xs text-muted"
                                                                        >// older</span
                                                                >
                                                                <span
                                                                        class="text-accent transition-colors duration-200 group-hover:text-accent-hover"
                                                                        >{data.older.title} →</span
                                                                >
                                                        </a>
                                                {/if}
                                        </nav>
                                {/if}

                                <Comments />
                        </div>
                </div>

                {#if post.toc.length}
                        <aside class="hidden w-60 shrink-0 lg:block">
                                <div class="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pb-4">
                                        <TableOfContents items={post.toc} />
                                </div>
                        </aside>
                {/if}
        </div>
</article>
