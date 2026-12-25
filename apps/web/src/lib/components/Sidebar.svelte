<script lang="ts">
  import { page } from '$app/state';

  const menu = [
    { href: '/', label: 'Home' },
    { href: '/books', label: 'My Books' },
    { href: '/journal', label: 'Journal' },
    { href: '/quests', label: 'Quests' },
    { href: '/stats', label: 'Statistics' }
  ];
</script>

<aside>
  <strong>Pagebound</strong>
  <nav>
    {#each menu as item (item.href)}
      <a href={item.href} class={{ active: page.url.pathname === item.href }}>
        {item.label}
      </a>
    {/each}
  </nav>
</aside>

<style>
  aside {
    padding: 1.5rem 1rem;
    background: var(--surface);
    border-right: 1px solid var(--border);
  }

  nav {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin-top: 2rem;
  }

  a {
    padding: 0.75rem 1rem;
    border-radius: 0.75rem;
    color: var(--muted);
    text-decoration: none;
  }

  a.active {
    background: var(--accent);
    color: white;
  }

  @media (max-width: 48rem) {
    aside {
      padding: 1rem;
      border-right: none;
      border-bottom: 1px solid var(--border);
    }

    nav {
      flex-direction: row;
      overflow-x: auto;
      margin-top: 1rem;
    }

    a {
      white-space: nowrap;
    }
  }
</style>