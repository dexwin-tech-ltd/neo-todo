import type { Todo, SubTodo } from "#/todo.contracts";

export type { Todo, SubTodo };

export type NewTodoData = {
  text: string;
  hasHighPriority: boolean;
};

export type TodoFilter = "all" | "active" | "completed";
