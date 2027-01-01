<script lang="ts">
        import { lqipStyle } from '$lib/image-lqip';
        import { assetUrl } from '$lib/utils/urls';

        /**
         * Full-bleed hero scene under the page heading — the Letta-research
         * move: stark, monospaced UI above, atmospheric landscape below.
         * Imagery must do narrative work; this one frames the blog's theme
         * (scenes that stick) before a single entry is listed.
         */
        let { src = '/img/hero-days.png' }: { src?: string } = $props();
</script>

<figure class="full-bleed fig fig--bleed hero-reveal border-y border-line">
        <img
                src={assetUrl(src)}
                alt="Flat, grainy scene of a low sun sinking behind layered rocky ridges under an orange evening sky"
                class="block h-[42vh] min-h-64 w-full object-cover sm:h-[46vh]"
                style={lqipStyle(src)}
                loading="eager"
                fetchpriority="high"
        />
</figure>
