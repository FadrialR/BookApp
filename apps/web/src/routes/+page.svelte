<script lang="ts">
  import HeroBanner from '../lib/components/HeroBanner.svelte';
  import LevelCard from '../lib/components/LevelCard.svelte';
  import StreakCard from '../lib/components/StreakCard.svelte';
</script>

<main class="dashboard">
    <HeroBanner />
    <div class="stats">
        <LevelCard xp={240} />
        <StreakCard week={[true, false, true, true, true, true, true]} />
    </div>
</main>

<style>
    .dashboard {
        max-width: 68rem;
    }

    .stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));
        column-gap: 1.5rem;
    }

    .stats :global(.card) {
        max-width: none;
    }
</style>
