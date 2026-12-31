<script lang="ts">
        import { assetUrl } from '$lib/utils/urls';

        /**
         * Covers live in static/img/ as flat, grainy SVG scenes
         * (see scripts/gen_svg_art.py). Reference them via the `cover`
         * frontmatter key, e.g. cover: "cover-days-stick.svg".
         * When no file is set, nothing renders.
         */
        let { file, alt, title }: { file?: string; alt: string; title?: string } = $props();
</script>

{#if file}
        <figure class="fig fig--hero">
                <img src={assetUrl(`/img/${file}`)} {alt} decoding="async" />
                {#if title}
                        <figcaption>{title}</figcaption>
                {/if}
        </figure>
{/if}
