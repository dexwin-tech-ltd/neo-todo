import { pgTable, text, boolean } from 'drizzle-orm/pg-core';
export const todos = pgTable('todos', {
    id: text('id').primaryKey(),
    text: text('text').notNull(),
    hasHighPriority: boolean('has_high_priority').notNull().default(false),
    completed: boolean('completed').notNull().default(false),
});
