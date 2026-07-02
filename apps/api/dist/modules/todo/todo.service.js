import { errAsync } from 'neverthrow';
import { match } from 'ts-pattern';
import { TodoSchema, CreateTodoInput } from '@/todo.contracts';
export const TodoServiceErrors = {
    VALIDATION: (details) => ({ type: 'validation', details }),
    NOT_FOUND: { type: 'not_found' },
    DUPLICATE: { type: 'duplicate' },
    INTERNAL_ERROR: (message) => ({ type: 'internal_error', message }),
};
export default function createTodoService(repo) {
    const mapRepoError = (repoErr) => match(repoErr)
        .with({ type: 'db_error' }, (err) => TodoServiceErrors.INTERNAL_ERROR(`Database error: ${err.message}`))
        .with({ type: 'not_found' }, () => TodoServiceErrors.NOT_FOUND)
        .with({ type: 'conflict' }, () => TodoServiceErrors.DUPLICATE)
        .exhaustive();
    return {
        listTodos() {
            return repo.list().mapErr(mapRepoError);
        },
        createTodo(input) {
            const parsedInput = CreateTodoInput.safeParse(input);
            if (!parsedInput.success) {
                return errAsync(TodoServiceErrors.VALIDATION(parsedInput.error.format()));
            }
            const newTodo = {
                id: Date.now().toString(),
                text: parsedInput.data.text,
                hasHighPriority: parsedInput.data.hasHighPriority ?? false,
                completed: false,
            };
            const validatedTodo = TodoSchema.safeParse(newTodo);
            if (!validatedTodo.success) {
                return errAsync(TodoServiceErrors.INTERNAL_ERROR(`Invalid todo: ${JSON.stringify(validatedTodo.error)}`));
            }
            return repo.create(validatedTodo.data).mapErr(mapRepoError);
        },
        deleteTodo(id) {
            return repo.delete(id).mapErr(mapRepoError);
        },
        getTodoById(id) {
            return repo.getById(id).mapErr(mapRepoError);
        },
    };
}
