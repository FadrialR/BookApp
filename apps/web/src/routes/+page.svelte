<script lang="ts">
  import HeroBanner from '../lib/components/HeroBanner.svelte';
  import LevelCard from '../lib/components/LevelCard.svelte';
  import StreakCard from '../lib/components/StreakCard.svelte';
</script>

<HeroBanner />
<LevelCard xp={240} />
<StreakCard week={[true, false, true, true, true, true, true]} />