const MONTHS = [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December'
];

/**
 * Deterministic date formatting ('2026-12-31' → 'December 31, 2026').
 * Hand-rolled (instead of toLocaleDateString) so the prerendered HTML
 * and the client hydration always produce identical output.
 */
export function formatDate(iso: string): string {
        const [y, m, d] = iso.split('-').map(Number);
        if (!y || !m || !d) return iso;
        return `${MONTHS[m - 1]} ${d}, ${y}`;
}

/** Compact variant for tight UI (sidebar rows): '2026-12-31' → 'Dec 31'. */
export function formatShortDate(iso: string): string {
        const [, m, d] = iso.split('-').map(Number);
        if (!m || !d) return iso;
        return `${MONTHS[m - 1].slice(0, 3)} ${d}`;
}
