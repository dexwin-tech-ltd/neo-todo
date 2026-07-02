import { z } from 'zod';
export declare const SubTodoSchema: z.ZodObject<{
    id: z.ZodString;
    text: z.ZodString;
    completed: z.ZodBoolean;
}, "strip", z.ZodTypeAny, {
    id: string;
    text: string;
    completed: boolean;
}, {
    id: string;
    text: string;
    completed: boolean;
}>;
export declare const TodoSchema: z.ZodObject<{
    id: z.ZodString;
    text: z.ZodString;
    hasHighPriority: z.ZodDefault<z.ZodBoolean>;
    completed: z.ZodBoolean;
    sub_todos: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        text: z.ZodString;
        completed: z.ZodBoolean;
    }, "strip", z.ZodTypeAny, {
        id: string;
        text: string;
        completed: boolean;
    }, {
        id: string;
        text: string;
        completed: boolean;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    id: string;
    text: string;
    completed: boolean;
    hasHighPriority: boolean;
    sub_todos?: {
        id: string;
        text: string;
        completed: boolean;
    }[] | undefined;
}, {
    id: string;
    text: string;
    completed: boolean;
    hasHighPriority?: boolean | undefined;
    sub_todos?: {
        id: string;
        text: string;
        completed: boolean;
    }[] | undefined;
}>;
export declare const CreateTodoInput: z.ZodObject<{
    text: z.ZodString;
    hasHighPriority: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    text: string;
    hasHighPriority?: boolean | undefined;
}, {
    text: string;
    hasHighPriority?: boolean | undefined;
}>;
export type Todo = z.infer<typeof TodoSchema>;
export type SubTodo = z.infer<typeof SubTodoSchema>;
export type CreateTodoInputType = z.infer<typeof CreateTodoInput>;
