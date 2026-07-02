import { z } from 'zod';

export const SubTodoSchema = z.object({
  id: z.string(),
  text: z.string(),
  completed: z.boolean(),
});

export const TodoSchema = z.object({
  id: z.string(),
  text: z.string(),
  hasHighPriority: z.boolean().default(false),
  completed: z.boolean(),
  sub_todos: z.array(SubTodoSchema).optional(),
});

export const CreateTodoInput = z.object({
  text: z.string().min(1, 'Text must not be empty'),
  hasHighPriority: z.boolean().optional(),
});


export type Todo = z.infer<typeof TodoSchema>;
export type SubTodo = z.infer<typeof SubTodoSchema>;
export type CreateTodoInputType = z.infer<typeof CreateTodoInput>;