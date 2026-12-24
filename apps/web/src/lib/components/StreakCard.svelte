<script lang="ts">
    let { week }: { week: boolean[] } = $props();

    let streak = $derived.by(() => {
    let count = 0;
    let i = week.length - 1;
    if (!week[i]) i--;
    for (; i >= 0 && week[i]; i--) {
        count++;
    }
    return count;
    });
</script>

<section class="card">
    <h2>🔥 {streak} hari beruntun</h2>
    <p>7 hari terakhir</p>
    <div class="days">
        {#each week as hasRead, i (i)}
        <span class={{ done: hasRead }}>{hasRead ? '✓' : ''}</span>
        {/each}
    </div>
</section>

<style>
    section {
        margin-top: 1.5rem;
    }

    h2 {
        margin-top: 0;
    }

    .days {
        display: flex;
        gap: 0.5rem;
    }

    span {
        display: grid;
        place-items: center;
        width: 2rem;
        height: 2rem;
        border: 1px solid var(--border);
        border-radius: 50%;
    }

    span.done {
        background: var(--accent);
        color: white;
    }
</style>