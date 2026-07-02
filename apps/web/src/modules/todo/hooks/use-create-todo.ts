import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTodo } from "../api/todo.api";
import { TODOS_QUERY_KEY } from "./use-todos";

export function useCreateTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TODOS_QUERY_KEY });
    },
  });
}
