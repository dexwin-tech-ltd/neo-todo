import Fastify from 'fastify';
import cors from '@fastify/cors';
import { connectPostgres } from './db/client';
import { config } from './config';
import { createTodoModule } from './modules/todo/todo.bootstrap';
export async function buildServer() {
    const app = Fastify({ logger: true });
    await app.register(cors, { origin: config.CORS_ORIGIN });
    const { client } = connectPostgres(config.DATABASE_URL);
    const todoModule = createTodoModule({
        dbClient: client,
    });
    await app.register(todoModule.routes, {
        todoService: todoModule.todoService,
    });
    return app;
}
