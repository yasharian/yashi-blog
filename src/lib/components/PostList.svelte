<script lang="ts">
        import type { PostMeta } from '$lib/types';
        import PostCard from './PostCard.svelte';

        let {
                posts,
                variant = 'index'
        }: { posts: PostMeta[]; variant?: 'index' | 'brutal' } = $props();
</script>

<!-- Single-column research index: entries separated by hairline rules. -->
<div class={variant === 'brutal' ? 'nb-stagger grid gap-5' : 'nb-stagger border-t border-line'}>
        {#each posts as post (post.slug)}
                <PostCard {post} {variant} />
        {/each}
</div>
