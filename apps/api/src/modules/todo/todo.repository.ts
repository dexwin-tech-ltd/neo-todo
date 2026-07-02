import { ResultAsync } from 'neverthrow';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { eq } from 'drizzle-orm';
import { todos } from '../../db/schema';
import { TodoSchema, Todo } from '@/todo.contracts';


const DbTodoSchema = TodoSchema

export const TodoRepoErrors = {
  NOT_FOUND: { type: 'not_found' } as const,
  CONFLICT: { type: 'conflict' } as const,
  DB_ERROR: (message: string) => ({ type: 'db_error', message } as const),
} as const;

export type TodoRepoError =
  | { type: 'not_found' }
  | { type: 'conflict' }
  | { type: 'db_error'; message: string };

export default function createTodoRepository(dbClient: NodePgDatabase) {
  return {
    list(): ResultAsync<Todo[], TodoRepoError> {
      return ResultAsync.fromPromise(
        (async () => {
          const rows = await dbClient.select().from(todos);
          return rows.map((row) => DbTodoSchema.parse(row));
        })(),
        (err): TodoRepoError => ({
          type: 'db_error',
          message: err instanceof Error ? err.message : String(err),
        })
      );
    },

    getById(id: string): ResultAsync<Todo, TodoRepoError> {
      return ResultAsync.fromPromise(
        (async () => {
          const rows = await dbClient.select().from(todos).where(eq(todos.id, id));
          const row = rows[0];

          if (!row) {
            throw new Error('NOT_FOUND'); 
          }

          return DbTodoSchema.parse(row);
        })(),
        (err): TodoRepoError => {
          if (err instanceof Error && err.message === 'NOT_FOUND') {
            return TodoRepoErrors.NOT_FOUND;
          }
          return TodoRepoErrors.DB_ERROR(err instanceof Error ? err.message : String(err));
        }
      );
    },

    create(todo: Todo): ResultAsync<Todo, TodoRepoError> {
      return ResultAsync.fromPromise(
        (async () => {
          await dbClient.insert(todos).values(todo);
          return DbTodoSchema.parse(todo);
        })(),
        (err): TodoRepoError => {
          const message = err instanceof Error ? err.message : String(err);

          if (message.toLowerCase().includes('unique') || message.toLowerCase().includes('constraint')) {
            return TodoRepoErrors.CONFLICT;
          }

          return TodoRepoErrors.DB_ERROR(message);
        }
      );
    },

    delete(id: string): ResultAsync<void, TodoRepoError> {
      return ResultAsync.fromPromise(
        (async () => {
          const result = await dbClient.delete(todos).where(eq(todos.id, id));
        })(),
        (err): TodoRepoError =>
          TodoRepoErrors.DB_ERROR(err instanceof Error ? err.message : String(err))
      );
    },
  };
}