/**
 * Shared UI overlay state for the docs shell — the ⌘K search palette and the
 * mobile navigation drawer. A single module-level `$state` object keeps the
 * navbar triggers and the overlay components in sync.
 */
export const ui = $state({
        searchOpen: false,
        drawerOpen: false
});

export function closeOverlays(): void {
        ui.searchOpen = false;
        ui.drawerOpen = false;
}

/** Respect prefers-reduced-motion for JS-driven transition durations. */
export function motionDuration(base: number): number {
        if (typeof window === 'undefined') return 0;
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : base;
}
