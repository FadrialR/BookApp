<script lang="ts">
    let { xp }: { xp: number } = $props();

    const XP_PER_LEVEL = 100;
    let level = $derived(Math.floor(xp / XP_PER_LEVEL) + 1);
    let currentXp = $derived(xp % XP_PER_LEVEL);
    let percent = $derived((currentXp / XP_PER_LEVEL) * 100);
</script>

<section class="card">
    <h2>⚔️ Level {level}</h2>
    <p>{currentXp} / {XP_PER_LEVEL} XP menuju level {level + 1}</p>
    <div class="track">
        <div class="fill" style:width="{percent}%"></div>
    </div>
</section>

<style>
    section {
        margin-top: 1.5rem;
    }

    h2 {
        margin-top: 0;
    }

    .track {
        height: 0.75rem;
        overflow: hidden;
        border-radius: 999px;
        background: var(--border);
    }

    .fill {
        height: 100%;
        background: var(--accent);
    }
</style>