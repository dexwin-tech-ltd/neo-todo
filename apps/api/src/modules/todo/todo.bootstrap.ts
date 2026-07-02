import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import createTodoRepository from './todo.repository';
import createTodoService from './todo.service';
import todoRoutes from './todo.route';

type TodoModuleDeps = {
  dbClient: NodePgDatabase;
};

export function createTodoModule(deps: TodoModuleDeps) {
  const todoRepository = createTodoRepository(deps.dbClient);
  const todoService = createTodoService(todoRepository);

  return {
    todoService,
    routes: todoRoutes,
    repository: todoRepository,
  };
}