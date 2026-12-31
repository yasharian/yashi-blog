<script lang="ts">
        import Giscus from '@giscus/svelte';
        import { giscus } from '$lib/config';

        /**
         * giscus renders only once the repo identifiers from https://giscus.app
         * are filled in src/lib/config.ts (Discussions must be enabled first).
         */
        const configured = Boolean(giscus.repo && giscus.repoId && giscus.categoryId);

        const props = $derived(
                configured
                        ? {
                                        id: 'comments',
                                        repo: giscus.repo as `${string}/${string}`,
                                        repoId: giscus.repoId,
                                        category: giscus.category,
                                        categoryId: giscus.categoryId,
                                        mapping: giscus.mapping,
                                        term: '',
                                        strict: '0' as const,
                                        reactionsEnabled: giscus.reactionsEnabled,
                                        emitMetadata: '0' as const,
                                        inputPosition: giscus.inputPosition,
                                        theme: 'preferred_color_scheme' as const,
                                        lang: giscus.lang,
                                        loading: 'lazy' as const
                                }
                        : null
        );
</script>

{#if props}
        <section class="mt-14 border-t border-line pt-8" aria-label="Comments">
                <Giscus {...props} />
        </section>
{/if}
