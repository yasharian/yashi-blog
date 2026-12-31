<script lang="ts">
	import { page } from '$app/state';
	import { nav, site } from '$lib/config';
	import { u } from '$lib/utils/urls';

	const path = $derived(page.url.pathname);

	function isActive(href: string): boolean {
		const full = u(href);
		if (href === '/') return path === full || path === full.replace(/\/$/, '');
		return path.startsWith(full);
	}
</script>

<header class="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur">
	<div class="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
		<a href={u('/')} class="flex items-center gap-2.5 font-semibold tracking-tight">
			<span
				class="grid h-7 w-7 place-items-center rounded-lg bg-accent text-sm font-bold text-[#fffdf8]"
				aria-hidden="true">Y</span
			>
			<span>{site.name}</span>
		</a>

		<nav class="flex items-center gap-0.5 text-sm sm:gap-1" aria-label="Main navigation">
			{#each nav as item (item.href)}
				<a
					href={u(item.href)}
					aria-current={isActive(item.href) ? 'page' : undefined}
					class="rounded-lg px-2.5 py-1.5 transition-colors sm:px-3
						{isActive(item.href) ? 'bg-accent-soft font-medium text-accent-strong' : 'text-muted hover:text-ink'}"
				>
					{item.label}
				</a>
			{/each}

			<a
				href={u('/rss.xml')}
				class="ml-1 rounded-lg p-2 text-muted transition-colors hover:text-accent"
				aria-label="RSS feed"
				title="RSS feed"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="16"
					height="16"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="M4 11a9 9 0 0 1 9 9" />
					<path d="M4 4a16 16 0 0 1 16 16" />
					<circle cx="5" cy="19" r="1" />
				</svg>
			</a>
		</nav>
	</div>
</header>
