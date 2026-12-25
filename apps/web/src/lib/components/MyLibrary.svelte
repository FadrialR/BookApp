<script lang="ts">
    type status = 'want' | 'reading' | 'read';

    const books: { title: string; author: string; status: Status; color: string }[] = [
        { title: 'The Bell Jar', author: 'Sylvia Plath', status: 'read', color: '#5f7391' },
        { title: 'Metamorphosis', author: 'Franz Kafka', status: 'reading', color: '#4d4a78' },
        { title: 'Crime and Punishment', author: 'Fyodor Dostoevsky', status: 'want', color: '#8a7065' },
        { title: '1984', author: 'George Orwell', status: 'read', color: '#a9392f' }
    ];

    const filters: { value: Status | 'all'; label: string }[] = [
        { value: 'all', label: 'Semua' },
        { value: 'want', label: 'Ingin Dibaca' },
        { value: 'reading', label: 'Sedang Dibaca' },
        { value: 'read', label: 'Selesai' }
    ];

    let active = $state<Status | 'all'>('all');
    let shown = $derived(books.filter((b) => active === 'all' || b.status === active));
</script>

<section>
    <h2>📚 My Library</h2>

    <div class="filters">
        {#each filters as f (f.value)}
        <button type="button" class={{ on: active === f.value }} onclick={() => (active = f.value)}>
            {f.label}
        </button>
        {/each}
    </div>

    <div class="books">
        {#each shown as book (book.title)}
        <article>
            <div class="cover" style:background={book.color}>{book.title}</div>
            <strong>{book.title}</strong>
            <small>{book.author}</small>
        </article>
        {/each}
    </div>
</section>

<style>
    section {
        margin-top: 2rem;
    }

    .filters {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-bottom: 1rem;
    }

    button {
        padding: 0.5rem 1rem;
        border: 1px solid var(--border);
        border-radius: 999px;
        background: var(--surface);
        color: var(--text);
        cursor: pointer;
    }

    button.on {
        background: var(--accent);
        color: white;
    }

    .books {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
        gap: 1rem;
    }

    article {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        padding: 0.75rem;
        border: 1px solid var(--border);
        border-radius: 1rem;
        background: var(--surface);
    }

    .cover {
        display: grid;
        place-items: center;
        aspect-ratio: 2 / 3;
        padding: 0.5rem;
        border-radius: 0.5rem;
        color: white;
        font-family: Georgia, serif;
        text-align: center;
    }

    small {
        color: var(--muted);
    }
</style>