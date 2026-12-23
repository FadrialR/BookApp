import { Elysia } from 'elysia';

const app = new Elysia()
    .get('health', () => ({ status: 'ok' }))
    .listen(3000);

console.log(`API berjalan di http://localhost:${app.server?.port}`);