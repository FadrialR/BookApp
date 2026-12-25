<script lang="ts">
  import '../app.css';
  import Sidebar from '../lib/components/Sidebar.svelte';
  import ThemeToggle from '../lib/components/ThemeToggle.svelte';
  let { children } = $props();
</script>

<div class="shell">
  <Sidebar />
  <div class="content">
    <ThemeToggle />
    {@render children()}
  </div>
</div>

<style>
  .shell {
    display: grid;
    grid-template-columns: 14rem 1fr;
    min-height: 100vh;
  }

  .content {
    padding: 2rem;
  }

  @media (max-width: 48rem) {
	.shell {
		grid-template-columns: minmax(0, 1fr);
		align-content: start;
	}

	.content {
		padding: 1rem;
	}
  }
</style>