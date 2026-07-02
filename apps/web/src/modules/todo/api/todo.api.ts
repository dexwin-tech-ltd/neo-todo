import { z } from "zod";

import { config } from "@/lib/config";
import { CreateTodoInputType, Todo, TodoSchema } from "#/todo.contracts";

const API_URL = config.VITE_API_URL;

export async function fetchTodos(): Promise<Todo[]> {
  const res = await fetch(`${API_URL}/todos`);
  if (!res.ok) {
    throw new Error("Failed to load todos");
  }
  return z.array(TodoSchema).parse(await res.json());
}

export async function createTodo(input: CreateTodoInputType): Promise<Todo> {
  const res = await fetch(`${API_URL}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) {
    throw new Error("Failed to create todo");
  }
  return TodoSchema.parse(await res.json());
}
