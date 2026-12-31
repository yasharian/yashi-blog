<script lang="ts">
	let scrollY = $state(0);
	let innerHeight = $state(0);
	let docHeight = $state(1);

	$effect(() => {
		// Re-measure the document whenever scroll position or viewport changes.
		void scrollY;
		void innerHeight;
		docHeight = document.documentElement.scrollHeight;
	});

	const progress = $derived(
		innerHeight > 0 ? Math.min(1, Math.max(0, scrollY / Math.max(1, docHeight - innerHeight))) : 0
	);
</script>

<svelte:window bind:scrollY bind:innerHeight />

<div class="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5" aria-hidden="true">
	<div
		class="h-full bg-accent transition-[width] duration-150 ease-out"
		style="width: {progress * 100}%"
	></div>
</div>
