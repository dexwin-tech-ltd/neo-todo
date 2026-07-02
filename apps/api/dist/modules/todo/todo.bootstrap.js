import createTodoRepository from './todo.repository';
import createTodoService from './todo.service';
import todoRoutes from './todo.route';
export function createTodoModule(deps) {
    const todoRepository = createTodoRepository(deps.dbClient);
    const todoService = createTodoService(todoRepository);
    return {
        todoService,
        routes: todoRoutes,
        repository: todoRepository,
    };
}
