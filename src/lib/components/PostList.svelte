<script lang="ts">
        import type { PostMeta } from '$lib/types';
        import PostCard from './PostCard.svelte';

        let { posts }: { posts: PostMeta[] } = $props();
</script>

<!-- Single-column research index: entries separated by hairline rules. -->
<div class="stagger border-t border-line">
        {#each posts as post (post.slug)}
                <PostCard {post} />
        {/each}
</div>
