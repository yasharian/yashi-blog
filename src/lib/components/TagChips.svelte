<script lang="ts">
        import { u } from '$lib/utils/urls';

        let { tags, large = false }: { tags: string[]; large?: boolean } = $props();
</script>

{#if tags.length}
        <ul class="flex flex-wrap gap-x-3 gap-y-1" role="list">
                {#each tags as tag (tag)}
                        <li>
                                <a
                                        class="text-muted transition-colors duration-200 hover:text-accent
                                                {large ? 'text-sm' : 'text-xs'}"
                                        href={u(`/tags/${tag}`)}>[{tag}]</a
                                >
                        </li>
                {/each}
        </ul>
{/if}
