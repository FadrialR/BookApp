<script lang="ts">
    import { onMount } from 'svelte';

    let greeting = $state('Halo');

    onMount(() => {
        const hour = new Date().getHours();
        if (hour < 11) greeting = 'Selamat pagi';
        else if (hour < 15) greeting = 'Selamat siang';
        else if (hour < 18) greeting = 'Selamat sore';
        else greeting = 'Selamat malam';
    });
</script>

<section>
  <h1>{greeting},<br />Pembaca.</h1>
  <p>Bab berikutnya sedang menunggumu.</p>
  <a href="/stats">Lihat Statistik</a>

  <svg viewBox="0 0 400 260" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
    <path d="M300 34a26 26 0 1 0 26 34 22 22 0 0 1-26-34z" fill="#f4f0ff" />
    <circle cx="120" cy="50" r="2" fill="white" />
    <circle cx="210" cy="90" r="1.5" fill="white" />
    <circle cx="370" cy="40" r="2" fill="white" />
    <path d="M0 260V205h40v-30h35v45h30v-60h40v50h35v-25h45v40h40v-70h45v55h35v-35h55v85z" fill="#17162f" />
    <path d="M118 175h6v8h-6zM196 200h6v8h-6zM362 190h6v8h-6z" fill="#f2c879" />
    <circle cx="292" cy="112" r="11" fill="#17162f" />
    <path d="M284 124q16-5 19 12l-3 20h-36l7-13 12-3z" fill="#17162f" />
    <path d="M261 127l10 4 10-4v11l-10 4-10-4z" fill="#b9aef5" />
  </svg>
</section>

<style>
  section {
    position: relative;
    overflow: hidden;
    max-width: 64rem;
    min-height: 16rem;
    padding: 2rem;
    border-radius: 1rem;
    color: white;
    background: linear-gradient(135deg, #1b1a3a, #60589c);
  }

  h1, p, a {
    position: relative;
    z-index: 1;
  }

  h1 {
    margin-top: 0;
    font-family: Georgia, serif;
    font-size: 2.5rem;
  }

  a {
    display: inline-block;
    padding: 0.75rem 1.25rem;
    border-radius: 999px;
    background: var(--accent);
    color: white;
    text-decoration: none;
  }

  svg {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 55%;
    height: 100%;
  }

  @media (max-width: 48rem) {
    h1 {
      font-size: 2rem;
    }

    svg {
      opacity: 0.35;
    }
  }
</style>