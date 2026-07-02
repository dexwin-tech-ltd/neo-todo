import { errAsync, ResultAsync } from 'neverthrow';
import { match } from 'ts-pattern';
import { TodoSchema, CreateTodoInput, type Todo } from '@/todo.contracts';
import { TodoRepoError } from './todo.repository';

export const TodoServiceErrors = {
  VALIDATION: (details: unknown) => ({ type: 'validation', details } as const),
  NOT_FOUND: { type: 'not_found' } as const,
  DUPLICATE: { type: 'duplicate' } as const,
  INTERNAL_ERROR: (message: string) => ({ type: 'internal_error', message } as const),
} as const;

export type TodoServiceError =
  | { type: 'validation'; details: unknown }
  | { type: 'not_found' }
  | { type: 'duplicate' }
  | { type: 'internal_error'; message: string };

type TodoRepository = ReturnType<typeof import('./todo.repository').default>;

export default function createTodoService(repo: TodoRepository) {
  const mapRepoError = (repoErr: TodoRepoError): TodoServiceError =>
    match(repoErr)
      .with({ type: 'db_error' }, (err) =>
        TodoServiceErrors.INTERNAL_ERROR(`Database error: ${err.message}`)
      )
      .with({ type: 'not_found' }, () => TodoServiceErrors.NOT_FOUND)
      .with({ type: 'conflict' }, () => TodoServiceErrors.DUPLICATE)
      .exhaustive();

  return {
    listTodos(): ResultAsync<Todo[], TodoServiceError> {
      return repo.list().mapErr(mapRepoError);
    },

    createTodo(input: unknown): ResultAsync<Todo, TodoServiceError> {
      const parsedInput = CreateTodoInput.safeParse(input);
      if (!parsedInput.success) {
        return errAsync(TodoServiceErrors.VALIDATION(parsedInput.error.format()));
      }

      const newTodo: Todo = {
        id: Date.now().toString(),
        text: parsedInput.data.text,
        hasHighPriority: parsedInput.data.hasHighPriority ?? false,
        completed: false,
      };

      const validatedTodo = TodoSchema.safeParse(newTodo);
      if (!validatedTodo.success) {
        return errAsync(
          TodoServiceErrors.INTERNAL_ERROR(`Invalid todo: ${JSON.stringify(validatedTodo.error)}`)
        );
      }

      return repo.create(validatedTodo.data).mapErr(mapRepoError);
    },

    deleteTodo(id: string): ResultAsync<void, TodoServiceError> {
      return repo.delete(id).mapErr(mapRepoError);
    },

    getTodoById(id: string): ResultAsync<Todo, TodoServiceError> {
      return repo.getById(id).mapErr(mapRepoError);
    },
  };
}