<script lang="ts">
  import { onMount } from "svelte";
  import { api } from "../lib/api";

  const appName: string = "Pagebound";
  let apiStatus = $state("memeriksa...");

  onMount(async () => {
    const { data, error } = await api.health.get();
    apiStatus = error ? "gagal" : data.status;
  });
</script>

<main class="card">
    <h1>{appName}</h1>
    <p>Status API: {apiStatus}</p>
</main>
