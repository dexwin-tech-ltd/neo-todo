import { ResultAsync } from 'neverthrow';
import { eq } from 'drizzle-orm';
import { todos } from '../../db/schema';
import { TodoSchema } from '@/todo.contracts';
const DbTodoSchema = TodoSchema;
export const TodoRepoErrors = {
    NOT_FOUND: { type: 'not_found' },
    CONFLICT: { type: 'conflict' },
    DB_ERROR: (message) => ({ type: 'db_error', message }),
};
export default function createTodoRepository(dbClient) {
    return {
        list() {
            return ResultAsync.fromPromise((async () => {
                const rows = await dbClient.select().from(todos);
                return rows.map((row) => DbTodoSchema.parse(row));
            })(), (err) => ({
                type: 'db_error',
                message: err instanceof Error ? err.message : String(err),
            }));
        },
        getById(id) {
            return ResultAsync.fromPromise((async () => {
                const rows = await dbClient.select().from(todos).where(eq(todos.id, id));
                const row = rows[0];
                if (!row) {
                    throw new Error('NOT_FOUND');
                }
                return DbTodoSchema.parse(row);
            })(), (err) => {
                if (err instanceof Error && err.message === 'NOT_FOUND') {
                    return TodoRepoErrors.NOT_FOUND;
                }
                return TodoRepoErrors.DB_ERROR(err instanceof Error ? err.message : String(err));
            });
        },
        create(todo) {
            return ResultAsync.fromPromise((async () => {
                await dbClient.insert(todos).values(todo);
                return DbTodoSchema.parse(todo);
            })(), (err) => {
                const message = err instanceof Error ? err.message : String(err);
                if (message.toLowerCase().includes('unique') || message.toLowerCase().includes('constraint')) {
                    return TodoRepoErrors.CONFLICT;
                }
                return TodoRepoErrors.DB_ERROR(message);
            });
        },
        delete(id) {
            return ResultAsync.fromPromise((async () => {
                const result = await dbClient.delete(todos).where(eq(todos.id, id));
            })(), (err) => TodoRepoErrors.DB_ERROR(err instanceof Error ? err.message : String(err)));
        },
    };
}
