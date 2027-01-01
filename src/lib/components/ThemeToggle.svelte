<script lang="ts">
        import { onMount } from 'svelte';

        type Theme = 'dark' | 'light';

        let theme = $state<Theme>('dark');

        function currentTheme(): Theme {
                const explicit = document.documentElement.dataset.theme;
                if (explicit === 'light' || explicit === 'dark') return explicit;
                return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
        }

        onMount(() => {
                theme = currentTheme();

                const media = window.matchMedia('(prefers-color-scheme: light)');
                const onSystemChange = () => {
                        if (!document.documentElement.dataset.theme) theme = currentTheme();
                };
                media.addEventListener('change', onSystemChange);

                const onStorage = (event: StorageEvent) => {
                        if (event.key !== 'theme') return;
                        if (event.newValue === 'light' || event.newValue === 'dark') {
                                document.documentElement.dataset.theme = event.newValue;
                                theme = event.newValue;
                        }
                };
                window.addEventListener('storage', onStorage);

                return () => {
                        media.removeEventListener('change', onSystemChange);
                        window.removeEventListener('storage', onStorage);
                };
        });

        function toggle(): void {
                const next: Theme = theme === 'dark' ? 'light' : 'dark';
                theme = next;
                document.documentElement.dataset.theme = next;
                try {
                        localStorage.setItem('theme', next);
                } catch {
                        // Storage may be unavailable (private mode); the theme still applies for this page.
                }
        }
</script>

<button
        type="button"
        onclick={toggle}
        class="corners corners--hover corners--r6 inline-flex h-7 w-7 items-center justify-center rounded-md border border-line text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
        aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
>
        {#if theme === 'dark'}
                <svg
                        class="h-3.5 w-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        aria-hidden="true"
                >
                        <circle cx="12" cy="12" r="4" />
                        <path
                                d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
                        />
                </svg>
        {:else}
                <svg
                        class="h-3.5 w-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                >
                        <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
                </svg>
        {/if}
</button>
