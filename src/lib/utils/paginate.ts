export interface Page<T> {
	items: T[];
	page: number;
	pageCount: number;
	total: number;
}

/** Slice a list into a 1-indexed page. Out-of-range pages clamp to the edges. */
export function paginate<T>(items: T[], page: number, perPage: number): Page<T> {
	const pageCount = Math.max(1, Math.ceil(items.length / perPage));
	const current = Math.min(Math.max(1, page), pageCount);
	return {
		items: items.slice((current - 1) * perPage, current * perPage),
		page: current,
		pageCount,
		total: items.length
	};
}
