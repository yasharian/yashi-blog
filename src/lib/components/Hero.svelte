<script lang="ts">
        import { lqipStyle } from '$lib/image-lqip';
        import { assetUrl } from '$lib/utils/urls';

        /**
         * Atmospheric scene under the home heading — stark, monospaced UI
         * above, landscape below. Content-width inside the docs shell,
         * framed by a hairline border and soft corners.
         */
        let { src = '/img/hero-days.png' }: { src?: string } = $props();
</script>

<figure class="corners corners--flush corners--r6 hero-reveal overflow-hidden rounded-md border border-line">
        <img
                src={assetUrl(src)}
                alt="Flat, grainy scene of a low sun sinking behind layered rocky ridges under an orange evening sky"
                class="block h-[36vh] min-h-56 w-full object-cover sm:h-[42vh]"
                style={lqipStyle(src)}
                loading="eager"
                fetchpriority="high"
        />
</figure>
