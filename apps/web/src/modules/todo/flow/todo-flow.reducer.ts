import { match } from "ts-pattern";
import type { NewTodoData, TodoFilter } from "../types";

export type TodoFlowState = {
  filter: TodoFilter;
  newTodoData: NewTodoData;
};

export type TodoFlowAction =
  | { type: "set_filter"; filter: TodoFilter }
  | { type: "set_draft_text"; text: string }
  | { type: "reset_draft" };

export function todoFlowReducer(state: TodoFlowState, action: TodoFlowAction): TodoFlowState {
  return match(action)
    .with({ type: "set_filter" }, ({ filter }) => ({ ...state, filter }))
    .with({ type: "set_draft_text" }, ({ text }) => ({
      ...state,
      newTodoData: { ...state.newTodoData, text },
    }))
    .with({ type: "reset_draft" }, () => ({
      ...state,
      newTodoData: { text: "", hasHighPriority: false },
    }))
    .exhaustive();
}
