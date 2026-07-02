import { useReducer } from "react";
import { match } from "ts-pattern";
import TodoView from "../views/TodoView";
import { todoFlowReducer } from "./todo-flow.reducer";
import type { TodoFlowState } from "./todo-flow.reducer";
import { useTodos } from "../hooks/use-todos";
import { useCreateTodo } from "../hooks/use-create-todo";

const todoButtonsData = [
  { label: 'All' },
  { label: 'Active' },
  { label: 'Completed' },
];

const initialState: TodoFlowState = {
  filter: "all",
  newTodoData: { text: '', hasHighPriority: false },
};

export default function TodoFlow() {
  const [{ filter, newTodoData }, dispatch] = useReducer(todoFlowReducer, initialState);
  const todosResult = useTodos();
  const createTodo = useCreateTodo();

  function addTodo() {
    const trimmed = newTodoData.text.trim();
    if (!trimmed) return;

    createTodo.mutate(
      { text: trimmed, hasHighPriority: newTodoData.hasHighPriority },
      { onSuccess: () => dispatch({ type: 'reset_draft' }) },
    );
  }

  return match(todosResult)
    .with({ status: 'loading' }, () => <p className="w-[90%] mx-auto mt-8">Loading todos…</p>)
    .with({ status: 'error' }, ({ message }) => (
      <p role="alert" className="w-[90%] mx-auto mt-8 text-red-600">{message}</p>
    ))
    .with({ status: 'loaded' }, ({ todos }) => (
      <TodoView
        todos={todos}
        filter={filter}
        onFilterChange={(filter) => dispatch({ type: 'set_filter', filter })}
        newTodoData={newTodoData}
        onDraftTextChange={(text) => dispatch({ type: 'set_draft_text', text })}
        addTodo={addTodo}
        todoButtons={todoButtonsData}
      />
    ))
    .exhaustive();
}
