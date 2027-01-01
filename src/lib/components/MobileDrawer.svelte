<script lang="ts">
        import { fade, fly } from 'svelte/transition';
        import SidebarNav from '$lib/components/SidebarNav.svelte';
        import { motionDuration, ui } from '$lib/stores/ui.svelte';
        import type { NavEssay, TagSummary } from '$lib/types';

        /**
         * Mobile navigation drawer — the sidebar's twin, slid in from the left
         * below `lg`. Backdrop click, Escape and any navigation close it.
         */
        let { essays, tags }: { essays: NavEssay[]; tags: TagSummary[] } = $props();

        function close(): void {
                ui.drawerOpen = false;
        }

        function onKeydown(event: KeyboardEvent): void {
                if (event.key === 'Escape' && ui.drawerOpen) close();
        }

        // Lock page scroll while the drawer is open.
        $effect(() => {
                if (!ui.drawerOpen || typeof document === 'undefined') return;
                const previous = document.body.style.overflow;
                document.body.style.overflow = 'hidden';
                return () => {
                        document.body.style.overflow = previous;
                };
        });
</script>

<svelte:window onkeydown={onKeydown} />

{#if ui.drawerOpen}
        <div class="fixed inset-0 z-50 lg:hidden">
                <button
                        type="button"
                        aria-label="Close menu"
                        onclick={close}
                        class="absolute inset-0 bg-bg/70 backdrop-blur-sm"
                        transition:fade={{ duration: motionDuration(150) }}
                ></button>
                <div
                        class="sidebar-scroll absolute inset-y-0 left-0 w-72 max-w-[85vw] overflow-y-auto border-r border-line bg-bg px-4 py-6"
                        transition:fly={{ x: -24, duration: motionDuration(200) }}
                >
                        <p class="px-2.5 text-xs tracking-wider text-muted uppercase">menu</p>
                        <div class="mt-4">
                                <SidebarNav {essays} {tags} onNavigate={close} />
                        </div>
                </div>
        </div>
{/if}
