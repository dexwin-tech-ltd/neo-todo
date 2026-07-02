import { useQuery } from "@tanstack/react-query";
import { fetchTodos } from "../api/todo.api";
import type { Todo } from "#/todo.contracts";

export type TodosResult =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "loaded"; todos: Todo[] };

export const TODOS_QUERY_KEY = ["todos"] as const;

export function useTodos(): TodosResult {
  const query = useQuery({ queryKey: TODOS_QUERY_KEY, queryFn: fetchTodos });

  if (query.isPending) {
    return { status: "loading" };
  }
  if (query.isError) {
    return { status: "error", message: query.error.message };
  }
  return { status: "loaded", todos: query.data };
}
