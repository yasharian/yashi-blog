<script lang="ts">
        import { lqipStyle } from '$lib/image-lqip';
        import { assetUrl } from '$lib/utils/urls';

        /**
         * Optional 16:9 poster shown above the post title.
         * Lives in static/img/ as a flat, grainy SVG scene
         * (see scripts/gen_svg_art.py). Reference it via the `poster`
         * frontmatter key, e.g. poster: "cover-days-stick.svg"
         * (`cover` is accepted as a legacy fallback).
         * When no file is set, nothing renders.
         */
        let { file, alt }: { file?: string; alt: string } = $props();
</script>

{#if file}
        <div class="post-poster">
                <img
                        src={assetUrl(`/img/${file}`)}
                        {alt}
                        width="1200"
                        height="675"
                        style={lqipStyle(`/img/${file}`)}
                        loading="eager"
                        fetchpriority="high"
                        decoding="async"
                />
        </div>
{/if}
