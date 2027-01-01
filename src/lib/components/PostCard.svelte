<script lang="ts">
        import { lqipStyle } from '$lib/image-lqip';
        import type { PostMeta } from '$lib/types';
        import { formatDate } from '$lib/utils/format';
        import { assetUrl, u } from '$lib/utils/urls';

        let { post }: { post: PostMeta } = $props();
</script>

<!-- Cardless research-index entry: hairline rule, no box, no shadow. -->
<article class="post-entry border-b border-line py-6 sm:py-7">
        <div class="flex items-start gap-4 sm:gap-6">
                {#if post.poster}
                        <a
                                href={u(`/posts/${post.slug}`)}
                                class="post-thumb block w-24 shrink-0 sm:w-40 lg:w-48"
                                tabindex="-1"
                                aria-hidden="true"
                        >
                                <img
                                        src={assetUrl(`/img/${post.poster}`)}
                                        alt=""
                                        width="320"
                                        height="180"
                                        style={lqipStyle(`/img/${post.poster}`)}
                                        loading="lazy"
                                        decoding="async"
                                />
                        </a>
                {/if}

                <div class="min-w-0 flex-1">
                        <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs text-muted">
                                <time datetime={post.date} class="text-accent">{formatDate(post.date)}</time>
                                <span aria-hidden="true">·</span>
                                <span>{post.readingMinutes} min read</span>
                                <span class="ml-auto hidden gap-x-3 sm:flex">
                                        {#each post.tags as tag (tag)}
                                                <a
                                                        href={u(`/tags/${tag}`)}
                                                        class="transition-colors duration-200 hover:text-accent"
                                                        >[{tag}]</a
                                                >
                                        {/each}
                                </span>
                        </div>

                        <h2 class="mt-2.5 text-base leading-snug sm:text-lg">
                                <a href={u(`/posts/${post.slug}`)} class="post-entry-title">
                                        {post.title}
                                </a>
                        </h2>

                        <p class="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                                {post.description}
                        </p>

                        <div
                                class="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted sm:hidden"
                        >
                                {#each post.tags as tag (tag)}
                                        <a
                                                href={u(`/tags/${tag}`)}
                                                class="transition-colors duration-200 hover:text-accent"
                                                >[{tag}]</a
                                        >
                                {/each}
                        </div>
                </div>
        </div>
</article>
