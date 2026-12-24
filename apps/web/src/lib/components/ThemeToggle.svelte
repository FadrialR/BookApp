<script lang="ts">
    import { onMount } from 'svelte';

    let theme = $state('dark');

    onMount(() => {
        theme = document.documentElement.dataset.theme ?? 'dark';
    });

    function toggleTheme() {
        theme = theme === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = theme;
        localStorage.setItem('theme', theme);
    }
</script>

<button type="button" onclick={toggleTheme}>
    {theme === 'dark' ? '☀️ Mode terang' : '🌙 Mode gelap'}
</button>

<style>
    button {
        margin-bottom: 1rem;
        padding: 0.5rem 1rem;
        background: var(--surface);
        color: var(--text);
        border: 1px solid var(--border);
        border-radius: 999px;
        cursor: pointer;
    }
</style>