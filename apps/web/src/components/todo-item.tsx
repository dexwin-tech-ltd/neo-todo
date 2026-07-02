
import { EllipsisVertical } from "lucide-react";
import { useState, useRef, useEffect } from "react";

import { Todo } from '@/modules/todo/types';

export default function TodoItem({ todo }: { todo: Todo }) {

        const [showTodoMenu, setShowTodoMenu] = useState(false);
        const rootRef = useRef<HTMLElement | null>(null);

        useEffect(() => {
                function handleOutsideClick(e: MouseEvent | TouchEvent) {
                        const target = e.target as Node | null;
                        if (rootRef.current && target && !rootRef.current.contains(target)) {
                                setShowTodoMenu(false);
                        }
                }

                document.addEventListener("mousedown", handleOutsideClick);
                document.addEventListener("touchstart", handleOutsideClick);

                return () => {
                        document.removeEventListener("mousedown", handleOutsideClick);
                        document.removeEventListener("touchstart", handleOutsideClick);
                };
        }, []);

        useEffect(() => {
                if (!showTodoMenu) return;

                function handleKeyDown(e: KeyboardEvent) {
                        if (e.key === "Escape") {
                                setShowTodoMenu(false);
                        }
                }

                document.addEventListener("keydown", handleKeyDown);
                return () => document.removeEventListener("keydown", handleKeyDown);
        }, [showTodoMenu]);

        return (
                <main
                ref={rootRef}
                onClick={() => setShowTodoMenu(true)}
                >
                        <div 
                        className="group flex justify-between gap-2 w-full border border-stone-200 rounded-[12px] p-3 items-center"
                        >
                                <input 
                                type="checkbox" 
                                checked={todo.completed} 
                                className="size-6 cursor-pointer "
                                />
                                <div className="flex gap-1  flex-1" >
                                        <p className="text-lg font-medium">{todo.text}</p>
                                        {todo.hasHighPriority && <span
                                        className='w-fit h-fit text-xs font-semibold px-1 py-0.5 ml-auto my-auto rounded-full capitalize bg-orange-50 text-orange-600 border border-orange-400' 
                                        >Important</span>}
                                </div>
                                <button 
                                onClick={
                                        () => setShowTodoMenu(true)
                                }
                                className="relative cursor-pointer p-3"
                                 >
                                        <EllipsisVertical size={18} color="gray"  />
                                        {showTodoMenu && (
                                                <div className="absolute bottom-0 right-0 z-10 mt-2 w-24 rounded-md bg-white overflow-hidden shadow-lg">
                                                        <div className="flex flex-col text-[14px] text-gray-700">
                                                                <button className="px-4 py-2 hover:bg-gray-100 ">Edit</button>
                                                                <button className="px-4 py-2 hover:bg-gray-100 ">Delete</button>
                                                        </div>
                                                </div>
                                        )}
                                </button>
                        </div>
                </main>
        )
}