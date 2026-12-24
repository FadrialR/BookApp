import { Elysia } from 'elysia';
import { cors } from '@elysiajs/cors';

const app = new Elysia()
    .use(cors({ origin: 'http://localhost:5173' }))
    .get('/health', () => ({ status: 'ok' })) 
    .listen(3000)

console.log(`API berjalan di http://localhost:${app.server?.port}`);

export type App = typeof app;
