import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { match, P } from 'ts-pattern';
import { z } from 'zod';
import type { TodoServiceError } from './todo.service';
import { validateResponse } from '../../lib/validate-response';
import { TodoSchema } from '@/todo.contracts';

type ServiceDeps = {
  todoService: ReturnType<typeof import('./todo.service').default>;
};

const ListQuerySchema = z.object({
  completed: z.enum(['true', 'false']).or(z.undefined()),
  search: z.string().or(z.undefined()),
});

function mapServiceErrorToResponse(error: TodoServiceError) {
  return match(error)
    .with({ type: 'validation' }, (err) => ({
      statusCode: 400,
      body: {
        error: 'validation_failed',
        details: err.details,
      },
    }))
    .with({ type: 'not_found' }, () => ({
      statusCode: 404,
      body: {
        error: 'not_found',
        message: 'Todo not found',
      },
    }))
    .with({ type: 'duplicate' }, () => ({
      statusCode: 409,
      body: {
        error: 'conflict',
        message: 'Todo with this ID already exists',
      },
    }))
    .with({ type: 'internal_error' }, () => ({
      statusCode: 500,
      body: {
        error: 'internal_error',
        message: 'An internal error occurred',
      },
    }))
    .exhaustive();
}

function sendError(reply: FastifyReply, statusCode: number, body: unknown) {
  return reply.code(statusCode).send(body);
}

function filterTodos(
  todos: (typeof TodoSchema)['_output'][],
  filters: { completed: 'true' | 'false' | undefined; search: string | undefined },
) {
  return match(filters)
    .with({ completed: 'true', search: P.string }, (f) =>
      todos.filter(
        (t) => t.completed && t.text.toLowerCase().includes(f.search.toLowerCase()),
      ),
    )
    .with({ completed: 'false', search: P.string }, (f) =>
      todos.filter(
        (t) => !t.completed && t.text.toLowerCase().includes(f.search.toLowerCase()),
      ),
    )
    .with({ completed: 'true', search: undefined }, () =>
      todos.filter((t) => t.completed),
    )
    .with({ completed: 'false', search: undefined }, () =>
      todos.filter((t) => !t.completed),
    )
    .with({ completed: undefined, search: P.string }, (f) =>
      todos.filter((t) => t.text.toLowerCase().includes(f.search.toLowerCase())),
    )
    .with({ completed: undefined, search: undefined }, () => todos)
    .exhaustive();
}

export default async function todoRoutes(app: FastifyInstance, deps: ServiceDeps) {
  const { todoService } = deps;

  app.get('/todos', async (req: FastifyRequest, reply: FastifyReply) => {
    const queryParse = ListQuerySchema.safeParse(req.query);

    if (!queryParse.success) {
      return sendError(reply, 400, {
        error: 'invalid_query',
        details: queryParse.error.format(),
      });
    }

    const result = await todoService.listTodos();

    if (!result.isOk()) {
      const { statusCode, body } = mapServiceErrorToResponse(result.error);
      return sendError(reply, statusCode, body);
    }

    const filtered = filterTodos(result.value, {
      completed: queryParse.data.completed,
      search: queryParse.data.search,
    });
    const validated = validateResponse(filtered, z.array(TodoSchema));
    return reply.send(validated);
  });

  app.post('/todos', async (req: FastifyRequest, reply: FastifyReply) => {
    const result = await todoService.createTodo(req.body);

    if (!result.isOk()) {
      const { statusCode, body } = mapServiceErrorToResponse(result.error);
      return sendError(reply, statusCode, body);
    }

    const validated = validateResponse(result.value, TodoSchema);
    return reply.code(201).send(validated);
  });

  app.delete('/todos/:id', async (req: FastifyRequest, reply: FastifyReply) => {
    
    const IdParamSchema = z.object({id: z.string().min(1, 'ID must be a non-empty string')});
    const idParse = IdParamSchema.safeParse(req.params);

    if (!idParse.success) {
      return sendError(reply, 400, {
        error: 'invalid_request',
        details: idParse.error.format(),
      });
    }

    const result = await todoService.deleteTodo(idParse.data.id);

    if (!result.isOk()) {
      const { statusCode, body } = mapServiceErrorToResponse(result.error);
      return sendError(reply, statusCode, body);
    }

    return reply.code(204).send();
  });
}