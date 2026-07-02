import { Plus } from 'lucide-react';
import clsx from 'clsx';
import type { Todo, NewTodoData, TodoFilter } from '../types';
import TodoItem from '@/components/todo-item';

type Button = { label: string };

type Props = {
  todos: Todo[];
  filter: TodoFilter;
  onFilterChange: (filter: TodoFilter) => void;
  newTodoData: NewTodoData;
  onDraftTextChange: (text: string) => void;
  addTodo: () => void;
  todoButtons: Button[];
};

export default function TodoView({ todos, filter, onFilterChange, newTodoData, onDraftTextChange, addTodo, todoButtons }: Props) {
  return (
    <div className='w-[90%] mx-auto mt-8 ' >
      <section className='relative' >
        <textarea
          placeholder='Enter your todo here'
          className='w-full h-24 border border-stone-200 rounded-[12px] p-2'
          value={newTodoData.text}
          onChange={(e) => onDraftTextChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              addTodo();
            }
          }}
        />
        <button
          className='absolute right-4 bottom-4 bg-blue-600 text-white p-2 rounded-full'
          onClick={addTodo}
        >
          <Plus />
        </button>
      </section>
      <section className='mt-8 space-y-4' >
        <div className='flex space-x-1'>
          {
            todoButtons.map((button) => (
              <button
                key={button.label}
                onClick={() => onFilterChange(button.label.toLowerCase() as TodoFilter)}
                className={clsx(
                  "text-sm font-semibold px-4 py-[1px] rounded-full border",
                  { 'bg-blue-50 text-blue-600 border-blue-300': button.label.toLowerCase() === filter },
                  { 'bg-white text-stone-400 border-stone-200': button.label.toLowerCase() !== filter }
                )}>
                {button.label}
              </button>
            ))
          }
        </div>
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </section>
    </div>
  );
}
