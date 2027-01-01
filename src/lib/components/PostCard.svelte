<script lang="ts">
        import type { PostMeta } from '$lib/types';
        import { formatDate } from '$lib/utils/format';
        import { u } from '$lib/utils/urls';

        let {
                post,
                variant = 'index'
        }: { post: PostMeta; variant?: 'index' | 'brutal' } = $props();
</script>

<!-- Cardless research-index entry; tag pages can opt into the brutal card variant. -->
<article
        class={[
                'group',
                variant === 'brutal'
                        ? 'nb-post'
                        : 'nb-row border-b border-line py-6 sm:py-7'
        ]}
>
        <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs text-muted">
                <time datetime={post.date} class="text-accent">{formatDate(post.date)}</time>
                <span aria-hidden="true">·</span>
                <span>{post.readingMinutes} min read</span>
                <span class="ml-auto hidden gap-x-3 sm:flex">
                        {#each post.tags as tag (tag)}
                                <a
                                        href={u(`/tags/${tag}`)}
                                        class="transition-colors duration-200 hover:text-accent">[{tag}]</a
                                >
                        {/each}
                </span>
        </div>

        <h2 class="mt-2.5 text-base leading-snug sm:text-lg">
                <a
                        href={u(`/posts/${post.slug}`)}
                        class="transition-colors duration-200 group-hover:text-accent"
                >
                        {post.title}
                </a>
        </h2>

        <p class="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{post.description}</p>

        <div class="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted sm:hidden">
                {#each post.tags as tag (tag)}
                        <a href={u(`/tags/${tag}`)} class="transition-colors duration-200 hover:text-accent"
                            >[{tag}]</a
                        >
                {/each}
        </div>
</article>
